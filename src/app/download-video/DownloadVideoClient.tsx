"use client";

import { FormEvent, ReactNode, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import type { DownloadFormat, DownloadJobView, DownloadQuality } from "@/lib/video-downloader/types";
import styles from "./page.module.css";

const STORAGE_KEY = "craftapp-video-downloads";

const formatOptions: { value: DownloadFormat; label: string; hint: string }[] = [
  { value: "MP4", label: "Video", hint: "MP4" },
  { value: "MP3", label: "Audio", hint: "MP3" },
];

const qualityOptions: DownloadQuality[] = ["Best quality", "1080p", "720p", "480p"];

function Icon({ name, size = 20 }: { name: string; size?: number }) {
  const paths: Record<string, ReactNode> = {
    play: <path d="m8 5 11 7-11 7V5Z" />,
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    link: <><path d="M10 13a5 5 0 0 0 7.07.07l2-2a5 5 0 0 0-7.07-7.07l-1.15 1.15" /><path d="M14 11a5 5 0 0 0-7.07-.07l-2 2A5 5 0 0 0 12 20l1.15-1.15" /></>,
    paste: <><rect x="8" y="4" width="12" height="16" rx="2" /><path d="M16 4V2H4v14h4" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    shield: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" /><path d="m9 12 2 2 4-4" /></>,
    spark: <><path d="m12 3-1.4 4.1a2.4 2.4 0 0 1-1.5 1.5L5 10l4.1 1.4a2.4 2.4 0 0 1 1.5 1.5L12 17l1.4-4.1a2.4 2.4 0 0 1 1.5-1.5L19 10l-4.1-1.4a2.4 2.4 0 0 1-1.5-1.5L12 3Z" /><path d="m5 17-.6 1.4L3 19l1.4.6L5 21l.6-1.4L7 19l-1.4-.6L5 17Z" /></>,
    download: <><path d="M12 3v12" /><path d="m7 10 5 5 5-5" /><path d="M5 21h14" /></>,
    infinity: <path d="M18.2 8C15.5 8 13 12 12 14c-1-2-3.5-6-6.2-6a4 4 0 0 0 0 8c2.7 0 5.2-4 6.2-6 1 2 3.5 6 6.2 6a4 4 0 0 0 0-8Z" />,
    menu: <><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h16" /></>,
    close: <><path d="m6 6 12 12" /><path d="m18 6-12 12" /></>,
    globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    retry: <><path d="M20 11a8 8 0 1 0-2.3 5.7" /><path d="M20 4v7h-7" /></>,
    trash: <><path d="M4 7h16" /><path d="M9 7V4h6v3M7 7l1 13h8l1-13" /></>,
  };

  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

function isValidUrl(value: string) {
  try {
    const url = new URL(value);
    return (url.protocol === "http:" || url.protocol === "https:") && Boolean(url.hostname);
  } catch {
    return false;
  }
}

const downloadStatuses = new Set(["queued", "downloading", "complete", "cancelled", "failed"]);

function isDownloadJob(value: unknown): value is DownloadJobView {
  if (!value || typeof value !== "object") return false;
  const job = value as Partial<DownloadJobView>;
  return typeof job.id === "string"
    && typeof job.url === "string"
    && (job.format === "MP4" || job.format === "MP3")
    && typeof job.status === "string"
    && downloadStatuses.has(job.status)
    && typeof job.progress === "number";
}

export function DownloadVideoClient() {
  const [url, setUrl] = useState("");
  const [format, setFormat] = useState<DownloadFormat>("MP4");
  const [quality, setQuality] = useState<DownloadQuality>("Best quality");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [queueOpen, setQueueOpen] = useState(false);
  const [downloads, setDownloads] = useState<DownloadJobView[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let restored: DownloadJobView[] = [];
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed: unknown = JSON.parse(stored);
        restored = Array.isArray(parsed) ? parsed.filter(isDownloadJob).slice(0, 8) : [];
      }
    } catch {
      window.localStorage.removeItem(STORAGE_KEY);
    }
    const restore = window.setTimeout(() => {
      setDownloads(restored);
      setHydrated(true);
    }, 0);
    return () => window.clearTimeout(restore);
  }, []);

  useEffect(() => {
    if (hydrated) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(downloads.slice(0, 8)));
  }, [downloads, hydrated]);

  const activeCount = useMemo(
    () => downloads.filter((item) => item.status === "downloading" || item.status === "queued").length,
    [downloads],
  );

  const activeIds = useMemo(
    () => downloads.filter((item) => item.status === "queued" || item.status === "downloading").map((item) => item.id).join(","),
    [downloads],
  );

  useEffect(() => {
    if (!activeIds) return;
    let stopped = false;
    const syncStatuses = async () => {
      const ids = activeIds.split(",");
      const results = await Promise.all(ids.map(async (id) => {
        try {
          const response = await fetch(`/api/download-video/${id}`, { cache: "no-store" });
          if (response.status === 404) return { id, missing: true } as const;
          const payload: unknown = response.ok ? await response.json() : null;
          return isDownloadJob(payload) ? payload : null;
        } catch {
          return null;
        }
      }));
      if (stopped) return;
      const updates = new Map(results.filter(isDownloadJob).map((item) => [item.id, item]));
      const missing = new Set(results.filter((item) => item && "missing" in item).map((item) => item?.id));
      setDownloads((items) => items.map((item) => {
        if (missing.has(item.id)) return { ...item, status: "failed", error: "This download expired or the server restarted." };
        return updates.get(item.id) ?? item;
      }));
    };
    void syncStatuses();
    const interval = window.setInterval(syncStatuses, 900);
    return () => {
      stopped = true;
      window.clearInterval(interval);
    };
  }, [activeIds]);

  const requestDownload = async (input: { url: string; format: DownloadFormat; quality: DownloadQuality }) => {
    const response = await fetch("/api/download-video", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    });
    const payload: unknown = await response.json();
    if (!response.ok || !isDownloadJob(payload)) {
      const message = payload && typeof payload === "object" && "error" in payload && typeof payload.error === "string"
        ? payload.error
        : "Could not start the download.";
      throw new Error(message);
    }
    setDownloads((items) => [payload, ...items.filter((item) => item.id !== payload.id)].slice(0, 8));
    return payload;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const normalized = url.trim();
    if (!normalized) {
      setError("Paste a video link to get started.");
      return;
    }
    if (!isValidUrl(normalized)) {
      setError("Enter a complete link beginning with http:// or https://.");
      return;
    }

    setError("");
    setSubmitting(true);
    try {
      await requestDownload({ url: normalized, format, quality: format === "MP3" ? "Best quality" : quality });
      setQueueOpen(true);
      setUrl("");
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Could not start the download.");
    } finally {
      setSubmitting(false);
    }
  };

  const pasteFromClipboard = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setUrl(text);
      setError("");
    } catch {
      setError("Clipboard access is blocked. Paste the link manually.");
    }
  };

  const cancelDownload = async (id: string) => {
    setDownloads((items) => items.map((item) => item.id === id ? { ...item, status: "cancelled", speed: null, eta: null } : item));
    try {
      await fetch(`/api/download-video/${id}`, { method: "DELETE" });
    } catch {
      // The optimistic state keeps the interface responsive if the job already ended.
    }
  };

  const retryDownload = async (item: DownloadJobView) => {
    setError("");
    try {
      await requestDownload({ url: item.url, format: item.format, quality: item.quality });
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Could not retry the download.");
    }
  };

  const removeDownload = (id: string) => {
    const item = downloads.find((download) => download.id === id);
    if (item?.status === "queued" || item?.status === "downloading") void cancelDownload(id);
    setDownloads((items) => items.filter((item) => item.id !== id));
  };

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.navbar}>
          <Link href="/" className={styles.brand} aria-label="CraftApp home">
            <span className={styles.brandMark}><Icon name="play" size={17} /></span>
            <span>Craft<span>App</span></span>
          </Link>

          <nav className={`${styles.navLinks} ${menuOpen ? styles.navOpen : ""}`} aria-label="Main navigation">
            <a href="#how-it-works">How it works</a>
            <a href="#features">Features</a>
            <a href="#faq">FAQ</a>
          </nav>

          <div className={styles.navActions}>
            <button className={styles.queueButton} type="button" onClick={() => setQueueOpen(true)}>
              <Icon name="download" size={17} /> Downloads
              {activeCount > 0 && <span>{activeCount}</span>}
            </button>
            <button className={styles.menuButton} type="button" aria-label="Toggle navigation" onClick={() => setMenuOpen((open) => !open)}>
              <Icon name={menuOpen ? "close" : "menu"} />
            </button>
          </div>
        </div>
      </header>

      <main>
        <section className={styles.hero}>
          <div className={styles.heroGlow} aria-hidden="true" />
          <div className={styles.floatShapeOne} aria-hidden="true"><Icon name="play" size={30} /></div>
          <div className={styles.floatShapeTwo} aria-hidden="true"><Icon name="download" size={26} /></div>
          <div className={styles.heroInner}>
            <div className={styles.eyebrow}><span><Icon name="spark" size={15} /></span> Fast, free &amp; beautifully simple</div>
            <h1>Download any video.<br /><em>Keep what inspires you.</em></h1>
            <p className={styles.heroCopy}>Save videos from your favorite platforms in the quality you want. No sign-up, no clutter — just paste a link and go.</p>

            <form className={styles.downloadCard} onSubmit={handleSubmit} noValidate>
              <label className={styles.urlField}>
                <Icon name="link" size={21} />
                <input
                  value={url}
                  onChange={(event) => { setUrl(event.target.value); if (error) setError(""); }}
                  type="url"
                  inputMode="url"
                  placeholder="Paste your video link here..."
                  aria-label="Video URL"
                  aria-invalid={Boolean(error)}
                />
                <button type="button" onClick={pasteFromClipboard}><Icon name="paste" size={17} /> Paste</button>
              </label>

              <div className={styles.optionsRow}>
                <div className={styles.segmented} aria-label="Output format">
                  {formatOptions.map((option) => (
                    <button className={format === option.value ? styles.activeSegment : ""} type="button" key={option.value} onClick={() => setFormat(option.value)}>
                      {option.label}<span>{option.hint}</span>
                    </button>
                  ))}
                </div>
                <label className={`${styles.qualityField} ${format === "MP3" ? styles.disabledField : ""}`}>
                  <span>Quality</span>
                  <select value={quality} onChange={(event) => setQuality(event.target.value as DownloadQuality)} disabled={format === "MP3"}>
                    {qualityOptions.map((option) => <option key={option}>{option}</option>)}
                  </select>
                </label>
                <button className={styles.downloadButton} type="submit" disabled={submitting}>{submitting ? "Starting…" : "Download"} {!submitting && <Icon name="arrow" size={19} />}</button>
              </div>
              {error && <p className={styles.errorMessage} role="alert">{error}</p>}
            </form>

            <div className={styles.trustRow}>
              <span><Icon name="shield" size={17} /> Private &amp; secure</span>
              <i />
              <span><Icon name="spark" size={17} /> No watermark</span>
              <i />
              <span><Icon name="infinity" size={18} /> Fair-use downloads</span>
            </div>

            <div className={styles.platforms}>
              <span>Works with</span>
              <div><b className={styles.youtube}>▶</b> YouTube</div>
              <div><b className={styles.tiktok}>♪</b> TikTok</div>
              <div><b className={styles.instagram}>◎</b> Instagram</div>
              <div><b className={styles.facebook}>f</b> Facebook</div>
              <div><b className={styles.vimeo}>v</b> Vimeo</div>
              <strong>More platforms soon</strong>
            </div>
          </div>
        </section>

        <section className={styles.stepsSection} id="how-it-works">
          <div className={styles.sectionIntro}>
            <span>HOW IT WORKS</span>
            <h2>From link to library in <em>three steps</em></h2>
            <p>We made downloading videos as effortless as it should be.</p>
          </div>
          <div className={styles.stepsGrid}>
            <article><div className={styles.stepIcon}><Icon name="link" size={26} /><b>1</b></div><h3>Copy the link</h3><p>Find the video you love and copy its URL from the app or browser.</p></article>
            <div className={styles.stepLine} aria-hidden="true" />
            <article><div className={styles.stepIcon}><Icon name="spark" size={26} /><b>2</b></div><h3>Choose your format</h3><p>Paste the link, then pick the video quality or audio format you need.</p></article>
            <div className={styles.stepLine} aria-hidden="true" />
            <article><div className={styles.stepIcon}><Icon name="download" size={26} /><b>3</b></div><h3>Save your video</h3><p>Hit download and your file will be ready to enjoy offline.</p></article>
          </div>
        </section>

        <section className={styles.featuresSection} id="features">
          <div className={styles.featureLead}>
            <span>BUILT FOR THE WAY YOU WATCH</span>
            <h2>Everything you need.<br /><em>Nothing you don&apos;t.</em></h2>
            <p>Fast, thoughtful tools that stay out of your way and get the job done.</p>
            <a href="#top" onClick={(event) => { event.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Try it now <Icon name="arrow" size={17} /></a>
          </div>
          <div className={styles.featureGrid}>
            <article className={styles.featureCard}><span><Icon name="spark" size={24} /></span><h3>Blazing fast</h3><p>Optimized processing gets your videos ready in moments, not minutes.</p></article>
            <article className={styles.featureCard}><span><Icon name="shield" size={24} /></span><h3>Private by design</h3><p>We don&apos;t track what you download or keep a history on our servers.</p></article>
            <article className={styles.featureCard}><span><Icon name="globe" size={24} /></span><h3>Works everywhere</h3><p>Use CraftApp on any modern phone, tablet, or computer — no install needed.</p></article>
            <article className={styles.featureCard}><span><Icon name="download" size={24} /></span><h3>Quality your way</h3><p>Choose crisp HD video or compact audio, with flexible output settings.</p></article>
          </div>
        </section>

        <section className={styles.faqSection} id="faq">
          <div className={styles.sectionIntro}><span>GOOD TO KNOW</span><h2>Questions, answered.</h2></div>
          <div className={styles.faqGrid}>
            <details><summary>Is CraftApp Video Downloader free?<b>+</b></summary><p>Yes. You can prepare as many personal downloads as you need without creating an account.</p></details>
            <details><summary>Which video sites are supported?<b>+</b></summary><p>CraftApp recognizes links from major video and social platforms. Availability can vary by source and regional restrictions.</p></details>
            <details><summary>Can I download audio only?<b>+</b></summary><p>Yes. Select Audio (MP3) before starting your download.</p></details>
            <details><summary>Where are my files saved?<b>+</b></summary><p>Completed files use your browser&apos;s configured downloads folder.</p></details>
          </div>
        </section>

        <section className={styles.ctaSection}>
          <div><span><Icon name="play" size={26} /></span><h2>Ready when you are.</h2><p>Paste a link. Pick your quality. Keep the video.</p><button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Download a video <Icon name="arrow" size={18} /></button></div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <Link href="/" className={styles.brand}><span className={styles.brandMark}><Icon name="play" size={17} /></span><span>Craft<span>App</span></span></Link>
          <p>Videos you love, wherever you go.</p>
          <nav><a href="#how-it-works">How it works</a><a href="#features">Features</a><a href="#faq">FAQ</a><a href="#">Privacy</a><a href="#">Terms</a></nav>
          <small>© 2026 CraftApp. Please download responsibly.</small>
        </div>
      </footer>

      {queueOpen && (
        <div className={styles.drawerBackdrop} role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setQueueOpen(false); }}>
          <aside className={styles.drawer} aria-label="Downloads" aria-live="polite">
            <div className={styles.drawerHeader}><div><span>DOWNLOADS</span><h2>Your queue</h2></div><button type="button" aria-label="Close downloads" onClick={() => setQueueOpen(false)}><Icon name="close" /></button></div>
            <div className={styles.drawerBody}>
              {downloads.length === 0 ? (
                <div className={styles.emptyQueue}><span><Icon name="download" size={27} /></span><h3>No downloads yet</h3><p>Paste a video link and your downloads will appear here.</p></div>
              ) : downloads.map((item) => (
                <article className={styles.downloadItem} key={item.id}>
                  <div className={styles.itemTop}><span className={styles.itemThumb}><Icon name="play" size={18} /></span><div><h3>{item.title}</h3><p>{item.host} · {item.format} · {item.format === "MP3" ? "Audio" : item.quality}</p></div></div>
                  <div className={styles.itemProgress}><span style={{ width: `${item.progress}%` }} /></div>
                  <div className={styles.itemBottom}>
                    <span className={styles[`state_${item.status}`]}>{item.status === "complete" ? <><Icon name="check" size={14} /> Complete</> : item.status === "cancelled" ? "Cancelled" : item.status === "failed" ? (item.error ?? "Failed") : `${item.progress}% · ${item.speed ?? item.status}${item.eta ? ` · ${item.eta} left` : ""}`}</span>
                    <div>
                      {(item.status === "downloading" || item.status === "queued") && <button type="button" onClick={() => void cancelDownload(item.id)}>Cancel</button>}
                      {(item.status === "cancelled" || item.status === "failed") && <button type="button" onClick={() => void retryDownload(item)}><Icon name="retry" size={14} /> Retry</button>}
                      {item.status === "complete" && item.downloadUrl && <a href={item.downloadUrl} download={item.filename ?? undefined}>Save file</a>}
                      <button type="button" aria-label={`Remove ${item.title}`} onClick={() => removeDownload(item.id)}><Icon name="trash" size={15} /></button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            {downloads.length > 0 && <div className={styles.drawerNote}><Icon name="shield" size={16} /> Download history is stored only in this browser.</div>}
          </aside>
        </div>
      )}
    </div>
  );
}
