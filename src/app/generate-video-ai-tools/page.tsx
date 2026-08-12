import Image from "next/image";
import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import localFont from "next/font/local";
import previewOne from "@/assets/hayper/assets/img/team/2.jpg";
import previewTwo from "@/assets/hayper/assets/img/team/3.jpg";
import sampleOne from "@/assets/hayper/assets/img/team/4.jpg";
import sampleTwo from "@/assets/hayper/assets/img/team/5.jpg";
import sampleThree from "@/assets/hayper/assets/img/team/6.jpg";
import sampleFour from "@/assets/hayper/assets/img/team/7.jpg";
import templateOne from "@/assets/hayper/assets/img/portfolio/1.jpg";
import templateTwo from "@/assets/hayper/assets/img/portfolio/2.jpg";
import templateThree from "@/assets/hayper/assets/img/portfolio/3.jpg";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "AI Dance Generator: Create Viral Dance Videos from Photos",
  description:
    "Turn photos into viral AI dance videos in seconds. Create realistic trends & animations effortlessly with DancingAI.",
};

const inter = localFont({
  src: "../../assets/fonts/Inter-Variable.ttf",
  display: "swap",
  variable: "--font-inter",
  weight: "100 900",
});

const samples = [sampleOne, sampleTwo, sampleThree, sampleFour];
const templates = [templateOne, templateTwo, templateThree];
const meteors = [
  [1013, 1.56736, 4],
  [507, 1.77583, 4],
  [435, 0.651287, 6],
  [173, 0.556189, 4],
  [81, 1.26938, 6],
  [688, 1.64972, 6],
  [309, 1.16612, 4],
  [420, 1.48978, 4],
  [1109, 1.63106, 7],
  [255, 0.968088, 5],
  [373, 1.68223, 3],
  [3, 0.72391, 5],
  [1025, 0.642122, 7],
  [784, 1.68111, 5],
  [488, 0.941142, 7],
] as const;

const footerGroups = [
  ["Tools", "AI Dance Generator", "Image to Dance", "Text to Dance", "Templates"],
  ["Scenes", "Baby Dance", "Pet Dance"],
  ["Explore", "Pricing", "FAQ / Help"],
  ["Legal", "Privacy Policy", "Terms of Service", "Acceptable Use Policy", "Cookie Policy", "Contact"],
];

function Logo() {
  return (
    <a className={styles.logo} href="#generator">
      <span className={styles.logoMark} aria-hidden="true">D</span>
      <span>DancingAi</span>
    </a>
  );
}

function Icon({ type }: { type: "zap" | "play" | "sparkles" | "upload" | "video" | "globe" | "moon" | "loader" }) {
  const common = { width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  const paths: Record<typeof type, ReactNode> = {
    zap: <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />,
    play: <path d="M5 5a2 2 0 0 1 3.01-1.73l12 7a2 2 0 0 1 0 3.46l-12 7A2 2 0 0 1 5 19z" />,
    sparkles: <>
      <path d="M11.02 2.81a1 1 0 0 1 1.96 0l1.05 5.56a2 2 0 0 0 1.6 1.6l5.56 1.05a1 1 0 0 1 0 1.96l-5.56 1.05a2 2 0 0 0-1.6 1.6l-1.05 5.56a1 1 0 0 1-1.96 0l-1.05-5.56a2 2 0 0 0-1.6-1.6l-5.56-1.05a1 1 0 0 1 0-1.96l5.56-1.05a2 2 0 0 0 1.6-1.6z" />
      <path d="M20 2v4M22 4h-4" />
      <circle cx="4" cy="20" r="2" />
    </>,
    upload: <>
      <path d="M12 3v12" />
      <path d="m7 8 5-5 5 5" />
      <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
    </>,
    video: <>
      <path d="m16 13 5 3V8l-5 3" />
      <rect width="14" height="12" x="2" y="6" rx="2" />
    </>,
    globe: <>
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20" />
    </>,
    moon: <path d="M20.99 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.78 9.79z" />,
    loader: <path d="M21 12a9 9 0 1 1-6.22-8.56" />,
  };

  return <svg {...common}>{paths[type]}</svg>;
}

export default function GenerateVideoAiToolsPage() {
  return (
    <div className={`${styles.page} ${inter.variable}`}>
      <div className={styles.shell}>
        <header className={styles.header}>
          <div className={styles.headerContainer}>
            <nav className={styles.desktopNav} aria-label="Main navigation">
              <Logo />
              <div className={styles.navLinks}>
                <a href="#generator">Tools <span aria-hidden="true">v</span></a>
                <a href="#templates">Dance Templates</a>
                <a href="#pricing">Pricing</a>
              </div>
              <div className={styles.headerActions}>
                <button className={styles.languageButton} type="button"><Icon type="globe" /> EN</button>
                <button className={styles.iconButton} type="button" aria-label="Toggle theme"><Icon type="moon" /></button>
                <button className={styles.loginButton} type="button">Login</button>
              </div>
            </nav>
            <div className={styles.mobileNav}>
              <Logo />
              <button className={styles.iconButton} type="button" aria-label="Open menu"><span aria-hidden="true">=</span></button>
            </div>
          </div>
        </header>

        <main className={styles.main}>
          <section id="generator" className={styles.generator}>
            <div className={styles.backgroundBase} aria-hidden="true">
              <div className={styles.topGlow} />
              <div className={styles.bottomGlow} />
            </div>
            <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
              {meteors.map(([left, delay, duration], index) => (
                <span
                  className="pointer-events-none absolute size-0.5 rotate-[var(--angle)] animate-meteor rounded-full bg-zinc-500 shadow-[0_0_0_1px_#ffffff10]"
                  key={`${left}-${delay}-${index}`}
                  style={{ "--angle": "-215deg", top: "-5%", left: `calc(0% + ${left}px)`, animationDelay: `${delay}s`, animationDuration: `${duration}s` } as CSSProperties}
                >
                  <div className="pointer-events-none absolute top-1/2 -z-10 h-px w-[50px] -translate-y-1/2 bg-gradient-to-r from-zinc-500 to-transparent" />
                </span>
              ))}
            </div>

            <div className={styles.container}>
              <div className={styles.generatorStack}>
                <div className={styles.hero} style={{ opacity: 1, transform: "none" }}>
                  <div style={{ opacity: 1, filter: "none", transform: "none" }}>
                    <h1>The Ultimate AI Dance Video Generator</h1>
                  </div>
                  <div style={{ opacity: 1, filter: "none", transform: "none" }}>
                    <p>Turn your static images into rhythmic dance masterpieces. Simply upload a photo, choose your style, and let our AI bring your characters to life with fluid, realistic movements.</p>
                  </div>
                  <div className={styles.benefits} style={{ opacity: 1, filter: "none", transform: "none" }}>
                    <div className={styles.benefit} style={{ opacity: 1, transform: "none" }}><span className={styles.yellow}><Icon type="zap" /></span><span>Natural Motion</span></div>
                    <div className={styles.benefit} style={{ opacity: 1, transform: "none" }}><span className={styles.blue}><Icon type="play" /></span><span>Keeps Your Look</span></div>
                    <div className={styles.benefit} style={{ opacity: 1, transform: "none" }}><span className={styles.purple}><Icon type="sparkles" /></span><span>People, Pets, Cartoons</span></div>
                  </div>
                </div>

                <div className="w-full max-w-7xl mx-auto relative" style={{ opacity: 1, transform: "none" }}>
                  <div className={styles.generatorAura} />
                  <div>
                    <div className={styles.generatorCard}>
                      <div className={styles.cardSheen} />
                      <div className={styles.generatorGrid}>
                        <div className={styles.controls}>
                          <div className={styles.fieldGroup}>
                            <p className={styles.fieldTitle}>Upload a front-facing, full-body photo</p>
                            <label className={styles.dropzone}>
                              <input type="file" accept="image/png,image/jpeg" />
                              <span className={styles.uploadIcon}><Icon type="upload" /></span>
                              <strong>Upload a character photo where the face and body are clearly visible</strong>
                              <small>JPG/JPEG/PNG - Max 10MB - 300-65536px each side</small>
                            </label>
                          </div>

                          <div className={styles.sampleGroup}>
                            <p>Try a sample</p>
                            <div className={styles.samples}>
                              {samples.map((sample, index) => (
                                <button type="button" key={sample.src} aria-label={`Try sample ${index + 1}`}>
                                  <Image src={sample} alt="" fill sizes="48px" />
                                </button>
                              ))}
                            </div>
                          </div>

                          <div className={styles.templateHeader}>
                            <p className={styles.fieldTitle}>Upload Dance Template</p>
                            <button type="button">View All</button>
                          </div>
                          <div className={styles.templateList} id="templates">
                            {templates.map((template, index) => (
                              <button type="button" key={template.src} aria-label={`Dance template ${index + 1}`}>
                                <Image src={template} alt="" fill sizes="104px" />
                                <span><Icon type="play" /></span>
                              </button>
                            ))}
                          </div>

                          <label className={`${styles.dropzone} ${styles.videoDropzone}`}>
                            <input type="file" accept="video/mp4,video/quicktime" />
                            <span className={`${styles.uploadIcon} ${styles.videoIcon}`}><Icon type="video" /></span>
                            <strong>Upload a video or drop it here</strong>
                            <small>MP4/MOV - 3-30s - Max 100MB - 340-3850px each side</small>
                          </label>

                          <p className={styles.policyText}>Prohibited content: NSFW, violence, or illegal images, video.</p>
                          <button className={styles.generateButton} type="button">Generate Dance Video</button>
                        </div>

                        <div className={styles.preview}>
                          <div className={styles.previewHeader}>
                            <strong>Live Preview</strong>
                            <span><Icon type="sparkles" /> Ready</span>
                          </div>
                          <div className={styles.previewFrame}>
                            <Image src={previewOne} alt="Sample dance preview" fill priority sizes="(max-width: 1024px) 100vw, 56vw" className={styles.previewImageLeft} />
                            <Image src={previewTwo} alt="" fill sizes="(max-width: 1024px) 100vw, 56vw" className={styles.previewImageRight} />
                            <div className={styles.previewEmpty}>
                              <span><Icon type="loader" /></span>
                              <p>Dance video results will appear here once ready.</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>

        <footer className={styles.footer}>
          <div className={styles.footerContainer}>
            <div className={styles.footerGrid}>
              <div className={styles.footerBrand}>
                <Logo />
                <p>Turn your ideas into polished AI dance videos in minutes.</p>
              </div>
              {footerGroups.map(([heading, ...links]) => (
                <div className={styles.footerGroup} key={heading}>
                  <h2>{heading}</h2>
                  {links.map((link) => <a href="#generator" key={link}>{link}</a>)}
                </div>
              ))}
            </div>
            <div className={styles.footerBottom}>
              <p>© 2026 DancingAI. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
