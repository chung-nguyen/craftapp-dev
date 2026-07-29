import Image from "next/image";
import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { Inter } from "next/font/google";
import previewOne from "@/assets/hayper/assets/img/team/2.jpg";
import previewTwo from "@/assets/hayper/assets/img/team/3.jpg";
import sampleOne from "@/assets/hayper/assets/img/team/4.jpg";
import sampleTwo from "@/assets/hayper/assets/img/team/5.jpg";
import sampleThree from "@/assets/hayper/assets/img/team/6.jpg";
import sampleFour from "@/assets/hayper/assets/img/team/7.jpg";
import styles from "./page.module.css";

export const metadata: Metadata = { title: "AI Dance Video Generator", description: "Turn a photo into a dance video." };

const samples = [sampleOne, sampleTwo, sampleThree, sampleFour];
const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });
const meteors = [
  [5, 9, 72, 0, 7.2], [16, 20, 46, -3.1, 8.8], [28, 2, 92, -5.6, 9.6],
  [38, 17, 57, -1.8, 7.8], [49, 4, 86, -4.2, 10.3], [62, 13, 48, -6.5, 8.1],
  [74, 3, 75, -2.7, 9.1], [87, 18, 56, -5, 8.4], [96, 8, 85, -1.1, 10.8],
  [10, 34, 64, -7.2, 9.8], [24, 39, 44, -3.9, 7.3], [67, 31, 70, -6, 9.4],
] as const;
const footerGroups = [
  ["Tools", "AI Dance Generator", "Image to Dance", "Text to Dance", "Templates"],
  ["Scenes", "Baby Dance", "Pet Dance"],
  ["Explore", "Pricing", "FAQ / Help"],
  ["Legal", "Privacy Policy", "Terms of Service", "Acceptable Use Policy", "Cookie Policy", "Contact"],
];

export default function GenerateVideoAiToolsPage() {
  return <div className={`${styles.page} ${inter.variable}`} data-dancing-page style={{ fontFamily: "var(--font-inter), Arial, Helvetica, sans-serif" }}>
    <style>{`[data-dancing-page] [data-header]{height:64px}[data-dancing-page] [data-logo]{font-size:20px;font-weight:600}[data-dancing-page] [data-nav-link],[data-dancing-page] [data-account-button]{font-family:inherit;font-size:14px;font-weight:500}[data-dancing-page] [data-generator-title]{font-size:60px;line-height:1;letter-spacing:-.025em;font-weight:700}[data-dancing-page] [data-generator-subtitle]{font-size:20px;line-height:1.625}[data-dancing-page] [data-benefit]{font-size:14px;font-weight:500}[data-dancing-page] [data-footer]{background:#101012;padding-top:48px;padding-bottom:48px}[data-dancing-page] [data-footer] h2{font-size:14px;font-weight:600}[data-dancing-page] [data-footer] a,[data-dancing-page] [data-footer] p{font-size:14px;line-height:20px}@media(max-width:1023px){[data-dancing-page] [data-generator-title]{font-size:48px}}@media(max-width:767px){[data-dancing-page] [data-generator-title]{font-size:36px}[data-dancing-page] [data-generator-subtitle]{font-size:18px}}`}</style>
    <header className={styles.header} data-header>
      <a className={styles.logo} data-logo href="#generator"><span>🐬</span> DancingAi</a>
      <nav className={styles.nav} aria-label="Main navigation">
        <a data-nav-link href="#generator">Tools <i>⌄</i></a><a data-nav-link href="#templates">Dance Templates</a><a data-nav-link href="#pricing">Pricing</a>
      </nav>
      <div className={styles.account}><button data-account-button type="button">◎ EN</button><button data-account-button type="button" aria-label="Toggle theme">◐</button><button data-account-button type="button">Login</button></div>
    </header>

    <main>
      <section id="generator" className={styles.generator}>
        <div className={styles.meteorField} aria-hidden="true">
          {meteors.map(([x, y, length, delay, duration], index) => <i
            className={styles.meteor}
            key={index}
            style={{ "--x": `${x}%`, "--y": `${y}%`, "--length": `${length}px`, "--delay": `${delay}s`, "--duration": `${duration}s` } as CSSProperties}
          />)}
        </div>
        <div className={styles.hero}>
          <h1 data-generator-title>The Ultimate AI Dance<br />Video Generator</h1>
          <p data-generator-subtitle>Turn your static images into rhythmic dance masterpieces. Simply<br className={styles.desktopOnly} /> upload a photo, choose your style, and let our AI bring your<br className={styles.desktopOnly} /> characters to life with fluid, realistic movements.</p>
          <div className={styles.benefits}><span data-benefit>⚡ <b>Natural Motion</b></span><span data-benefit>▷ <b>Keeps Your Look</b></span><span data-benefit>♬ <b>People, Pets, Cartoons</b></span></div>
        </div>

        <div className={styles.studio}>
          <div className={styles.inputs}>
            <p className={styles.fieldTitle}>Upload a front-facing, full-body photo</p>
            <label className={styles.dropzone}>
              <input type="file" accept="image/png,image/jpeg,image/webp" />
              <span className={styles.imageIcon}>▧<sup>+</sup></span><strong>Upload a photo or drop it here</strong>
            </label>
            <div className={styles.samples}><span>Try a sample</span>{samples.map((sample, index) => <button type="button" key={sample.src} aria-label={`Use sample ${index + 1}`}><Image src={sample} alt="" fill sizes="48px" /></button>)}</div>
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}><p className={styles.fieldTitle}>Upload Dance Template</p><button type="button" style={{ border: 0, background: "transparent", color: "inherit", font: "500 14px inherit", cursor: "pointer" }}>View All</button></div>
            <label className={`${styles.dropzone} ${styles.videoDropzone}`}>
              <input type="file" accept="video/mp4,video/webm" />
              <span className={styles.videoIcon}>▱</span><strong>Upload a video or drop it here</strong>
            </label>
          </div>
          <div className={styles.preview}>
            <div className={styles.previewHeader}><strong>Live Preview</strong><span>♬ &nbsp;Ready</span></div>
            <div className={styles.previewFrame}>
              <Image src={previewOne} alt="Sample dance preview" fill priority sizes="(max-width: 800px) 100vw, 50vw" className={styles.previewImage} />
              <Image src={previewTwo} alt="" fill sizes="(max-width: 800px) 100vw, 50vw" className={styles.previewOverlay} />
              <button type="button" className={styles.previous}>‹</button><button type="button" className={styles.next}>›</button>
              <Image src={sampleFour} alt="" width={74} height={94} className={styles.previewThumb} />
            </div>
            <div className={styles.dots}><i /><i /><i /></div>
          </div>
        </div>
      </section>
    </main>

    <footer className={styles.footer} data-footer>
      <div className={styles.footerGrid}>
        <div className={styles.brand}><a className={styles.logo} href="#generator"><span>🐬</span> DancingAi</a><p>Turn your ideas into polished AI dance videos in minutes.</p></div>
        {footerGroups.map(([heading, ...links]) => <div className={styles.footerGroup} key={heading}><h2>{heading}</h2>{links.map((link) => <a href="#generator" key={link}>{link}</a>)}</div>)}
      </div>
      <div className={styles.footerBottom}>© 2026 DancingAI. All rights reserved.</div>
    </footer>
  </div>;
}
