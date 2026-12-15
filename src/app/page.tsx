"use client";

import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpLeft,
  BarChart3,
  BrainCircuit,
  Check,
  Instagram,
  LineChart,
  Sparkles,
  Target,
  TrendingUp,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

const features = [
  {
    icon: <LineChart size={21} />,
    number: "01",
    title: "مسیر رشدت رو ببین",
    description:
      "عملکرد پیجت رو در طول زمان دنبال کن و بفهم چه چیزی واقعاً در حال تغییر کردنه.",
  },
  {
    icon: <BrainCircuit size={21} />,
    number: "02",
    title: "الگوها رو کشف کن",
    description:
      "از دل آمار و عملکرد محتوا، نشونه‌هایی پیدا کن که شاید در نگاه اول دیده نشن.",
  },
  {
    icon: <Target size={21} />,
    number: "03",
    title: "هوشمندانه تصمیم بگیر",
    description:
      "پیشنهادهایی متناسب با شرایط پیجت دریافت کن؛ همراه با دلیل و شواهد پشت هر پیشنهاد.",
  },
];

function BrandMark() {
  return (
    <div className="brand-mark" aria-label="Ravand">
      <svg viewBox="0 0 52 52" fill="none" role="img">
        <path
          d="M11 39V13.5C11 11.6 12.5 10 14.5 10H26.2C34.4 10 39 14.2 39 21.1C39 26.1 36.2 29.6 31.4 31L41 41"
          stroke="currentColor"
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M20 22H28.5C30.8 22 32 23.2 32 25.1C32 27 30.7 28.2 28.5 28.2H20"
          stroke="currentColor"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        <path
          d="M27 39L41 25M41 25V35M41 25H31"
          stroke="#69E0B8"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

function GrowthChart() {
  const heights = [26, 35, 31, 48, 43, 57, 52, 70, 64, 84, 77, 100];
  return (
    <div className="chart-card">
      <div className="chart-top">
        <div>
          <span className="eyebrow">GROWTH OVERVIEW</span>
          <div className="chart-title">مسیر رشد، قابل فهمه.</div>
        </div>
        <div className="chart-icon">
          <TrendingUp size={18} />
        </div>
      </div>
      <div className="chart-stat">
        <strong>+۲۴.۸٪</strong>
        <span>رشد تعامل در بازه اخیر</span>
      </div>
      <div className="chart-area">
        <div className="chart-grid">
          <i />
          <i />
          <i />
        </div>
        <svg
          viewBox="0 0 520 150"
          preserveAspectRatio="none"
          className="chart-line"
        >
          <defs>
            <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#69E0B8" stopOpacity=".28" />
              <stop offset="100%" stopColor="#69E0B8" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="lineFill" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#42BFA0" />
              <stop offset="100%" stopColor="#9AF4D4" />
            </linearGradient>
          </defs>
          <path
            d="M0 125 C35 116 43 104 78 108 S125 90 155 98 S205 73 235 83 S280 56 312 66 S355 44 388 52 S440 18 520 9 V150 H0Z"
            fill="url(#areaFill)"
          />
          <path
            d="M0 125 C35 116 43 104 78 108 S125 90 155 98 S205 73 235 83 S280 56 312 66 S355 44 388 52 S440 18 520 9"
            stroke="url(#lineFill)"
            strokeWidth="3.5"
            fill="none"
            strokeLinecap="round"
          />
          <circle cx="520" cy="9" r="5" fill="#9AF4D4" />
        </svg>
        <div className="chart-months">
          <span>مهر</span>
          <span>آبان</span>
          <span>آذر</span>
          <span>دی</span>
          <span>بهمن</span>
          <span>اسفند</span>
        </div>
      </div>
      <div className="chart-foot">
        <span>
          <i className="dot" /> تحلیل روند عملکرد
        </span>
        <span className="live-tag">PREVIEW</span>
      </div>
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <main>
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="navbar shell">
        <a href="#" className="brand">
          <BrandMark />
          <span>
            روند<span className="brand-dot">.</span>
          </span>
        </a>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <a href="#approach" onClick={() => setMenuOpen(false)}>
            رویکرد ما
          </a>
          <a href="#features" onClick={() => setMenuOpen(false)}>
            چه کاری می‌کنیم؟
          </a>
          <a href="#about" onClick={() => setMenuOpen(false)}>
            درباره روند
          </a>
        </nav>
        <a className="nav-cta" href="#coming-soon">
          به‌زودی <ArrowLeft size={15} />
        </a>
        <button
          className="menu-toggle"
          aria-label="باز کردن منو"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <section className="hero shell">
        <div className="hero-copy">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="hero-content"
          >
            <div className="pill">
              <span className="pulse" /> در حال ساخت آینده رشد محتوا
            </div>
            <h1>
              رشد
              <br />
              <span className="gradient-text">اتفاقی نیست.</span>
            </h1>
            <p className="hero-lead">
              برای رشد کردن، فقط بیشتر منتشر نکن؛
              <strong> بهتر بفهم، دقیق‌تر تصمیم بگیر.</strong>
            </p>
            <p className="hero-description">
              روند بهت کمک می‌کنه عملکرد پیجت رو بشناسی، الگوهای پنهان رو کشف
              کنی و مسیر رشدت رو آگاهانه بسازی.
            </p>
            <div className="hero-actions">
              <a href="#coming-soon" className="button-primary">
                به‌زودی می‌بینیمت <ArrowLeft size={17} />
              </a>
              <a href="#approach" className="text-link">
                بیشتر درباره روند <ArrowUpLeft size={16} />
              </a>
            </div>
            <div className="hero-note">
              <Sparkles size={15} /> تصمیم‌های بهتر، با تکیه بر داده؛ نه حدس و
              گمان.
            </div>
          </motion.div>
        </div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15 }}
        >
          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />
          <div className="visual-glow" />
          <div className="floating-chip chip-top">
            <span className="chip-icon">
              <TrendingUp size={16} />
            </span>
            <span>
              <b>رشد قابل اندازه‌گیری</b>
              <small>از داده تا بینش</small>
            </span>
          </div>
          <GrowthChart />
          <div className="floating-chip chip-bottom">
            <span className="chip-icon">
              <BrainCircuit size={17} />
            </span>
            <span>
              <b>بینش هوشمند</b>
              <small>متناسب با پیج تو</small>
            </span>
            <span className="chip-check">
              <Check size={13} />
            </span>
          </div>
          <div className="visual-caption">YOUR GROWTH, UNDERSTOOD.</div>
        </motion.div>
        <div className="hero-scroll">
          <span /> اسکرول کن
        </div>
      </section>

      <section className="manifesto section shell" id="approach">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
        >
          <span className="section-kicker">A DIFFERENT WAY TO GROW</span>
          <h2>
            حدس زدن رو کنار بذار.
            <br />
            <span className="muted-heading">مسیرت رو بشناس.</span>
          </h2>
          <p className="manifesto-text">
            هر پیج داستان خودش رو داره. چیزی که برای یک نفر جواب می‌ده، لزوماً
            برای تو جواب نمی‌ده. روند قراره به جای نسخه‌های تکراری، به خودِ مسیر
            تو نگاه کنه.
          </p>
        </motion.div>
        <div className="manifesto-side">
          <div className="big-quote">“</div>
          <p>
            رشد واقعی از جایی شروع می‌شه که بفهمی چه چیزی داره اتفاق می‌افته؛ و
            چرا.
          </p>
          <span>THE RAVAND PRINCIPLE</span>
        </div>
      </section>

      <section className="features-section section" id="features">
        <div className="shell">
          <motion.div
            className="section-heading"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <span className="section-kicker">WHAT WE ARE BUILDING</span>
            <h2>
              از آمار خام،
              <br />
              <span className="gradient-text">تا تصمیم هوشمند.</span>
            </h2>
            <p>سه قدم برای اینکه کنترل بیشتری روی مسیر رشدت داشته باشی.</p>
          </motion.div>
          <div className="feature-grid">
            {features.map((feature, index) => (
              <motion.article
                className="feature-card"
                key={feature.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, delay: index * 0.12 }}
              >
                <div className="feature-top">
                  <span className="feature-icon">{feature.icon}</span>
                  <span className="feature-number">{feature.number}</span>
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
                <div className="feature-arrow">
                  <ArrowUpLeft size={18} />
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="promise section shell" id="about">
        <div className="promise-symbol">
          <BrandMark />
          <div className="symbol-ring" />
        </div>
        <div className="promise-copy">
          <span className="section-kicker">OUR PROMISE</span>
          <h2>
            قرار نیست فقط
            <br />
            عددها رو ببینی.
          </h2>
          <p>
            قراره معنای پشت اون‌ها رو بفهمی. روند بهت کمک می‌کنه از داده‌های
            پیجت به شناخت بهتر و تصمیم‌های آگاهانه‌تر برسی.
          </p>
          <div className="promise-points">
            <span>
              <Check size={15} /> شفافیت در تحلیل
            </span>
            <span>
              <Check size={15} /> پیشنهاد متناسب با پیج
            </span>
            <span>
              <Check size={15} /> توجه به مسیر، نه یک عدد
            </span>
          </div>
        </div>
      </section>

      <section className="coming-section shell" id="coming-soon">
        <div className="coming-card">
          <div className="coming-glow" />
          <div className="coming-content">
            <span className="section-kicker">SOMETHING IS GROWING</span>
            <div className="coming-badge">
              <span className="pulse" /> COMING SOON
            </div>
            <h2>
              مسیر رشدت،
              <br />
              <span className="gradient-text">به‌زودی روشن‌تر می‌شه.</span>
            </h2>
            <p>
              روند در حال ساخته؛ برای شروعی متفاوت در شناخت و رشد پیجت آماده شو.
            </p>
            <a
              href="https://www.instagram.com/ravandclub"
              target="_blank"
              rel="noreferrer"
              className="button-primary instagram-button"
            >
              <Instagram size={17} /> ما رو در اینستاگرام دنبال کن{" "}
              <ArrowLeft size={16} />
            </a>
          </div>
          <div className="coming-decoration">
            <div className="deco-ring ring-a" />
            <div className="deco-ring ring-b" />
            <div className="deco-core">
              <BrandMark />
            </div>
            <span className="deco-star star-a">✳</span>
            <span className="deco-star star-b">✳</span>
          </div>
        </div>
      </section>

      <footer className="footer shell">
        <a href="#" className="brand">
          <BrandMark />
          <span>
            روند<span className="brand-dot">.</span>
          </span>
        </a>
        <span className="footer-tagline">رشد اتفاقی نیست.</span>
        <span className="copyright">
          © {new Date().getFullYear()} RAVAND. تمام حقوق محفوظ است.
        </span>
      </footer>
    </main>
  );
}
