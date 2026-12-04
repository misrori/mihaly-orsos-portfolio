import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import { ChevronLeft, ChevronRight, ExternalLink, Github } from "lucide-react";
import LanguageSwitcher from "@/components/LanguageSwitcher";

const EDU_URL = "https://misrori.github.io/databricksedu/";
const EDU_GITHUB = "https://github.com/misrori/databricksedu";
const TRADING_URL = "https://trading.goldhandacademy.com";

const linkButton =
  "inline-flex items-center gap-2 rounded-xl px-6 py-3 text-base font-semibold transition-all sm:text-lg";

const Intro = () => {
  const { t, setLang } = useLanguage();
  const [current, setCurrent] = useState(0);
  const touchX = useRef<number | null>(null);

  // The intro is presented in English by default; the switcher still works.
  useEffect(() => {
    setLang("en");
  }, [setLang]);

  const itemList = (prefix: string) => (
    <div className="flex flex-col gap-5 text-left sm:gap-7">
      {["item1", "item2", "item3", "item4"].map((key, i) => (
        <motion.p
          key={key}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.15 * (i + 1) }}
          className="text-xl leading-snug text-secondary-foreground sm:text-3xl"
        >
          {t(`${prefix}.${key}`)}
        </motion.p>
      ))}
    </div>
  );

  const slides = [
    {
      title: t("intro.slide1.title"),
      content: (
        <div className="flex flex-col items-center gap-5 sm:gap-6">
          <div className="relative">
            <div className="absolute -inset-6 rounded-full bg-primary/20 blur-3xl" />
            <div className="relative rounded-full bg-gradient-to-br from-primary via-primary/40 to-transparent p-[3px] shadow-2xl">
              <img
                src="/misi_avatar.jpg"
                alt="Mihály Orsós"
                width={800}
                height={800}
                className="h-40 w-40 rounded-full object-cover sm:h-56 sm:w-56"
              />
            </div>
          </div>
          <p className="text-3xl font-semibold text-foreground sm:text-5xl">
            {t("intro.slide1.subtitle")}
          </p>
          <p className="text-lg text-primary sm:text-2xl">{t("intro.slide1.role")}</p>
          <p className="text-lg text-secondary-foreground sm:text-2xl">{t("intro.slide1.tagline")}</p>
        </div>
      ),
    },
    {
      title: t("intro.slide3.title"),
      content: itemList("intro.slide3"),
    },
    {
      title: t("intro.edu.title"),
      content: (
        <div className="flex flex-col items-center gap-6 sm:gap-8">
          <p className="text-xl leading-snug text-secondary-foreground sm:text-3xl">
            {t("intro.edu.desc")}
          </p>
          <pre className="w-full overflow-x-auto rounded-xl border border-border bg-card px-5 py-4 text-left font-mono text-sm leading-relaxed text-foreground sm:text-lg">
            <span className="text-muted-foreground">%pip install </span>
            <span className="text-primary">databricksedu</span>
            {"\n\n"}
            <span className="text-muted-foreground">import </span>databricksedu{"\n"}
            databricksedu.<span className="text-primary">start</span>()
          </pre>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={EDU_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`${linkButton} bg-primary text-primary-foreground hover:opacity-90`}
            >
              {t("intro.edu.web")}
              <ExternalLink size={18} />
            </a>
            <a
              href={EDU_GITHUB}
              target="_blank"
              rel="noopener noreferrer"
              className={`${linkButton} border border-border text-muted-foreground hover:border-primary/40 hover:text-primary`}
            >
              <Github size={18} />
              GitHub
            </a>
          </div>
        </div>
      ),
    },
    {
      title: t("intro.trading.title"),
      content: (
        <div className="flex flex-col items-center gap-6 sm:gap-8">
          <p className="text-xl leading-snug text-secondary-foreground sm:text-3xl">
            {t("intro.trading.desc")}
          </p>
          <a
            href={TRADING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="break-all font-mono text-xl font-semibold text-gradient-gold underline-offset-8 hover:underline sm:text-3xl"
          >
            trading.goldhandacademy.com
          </a>
          <a
            href={TRADING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`${linkButton} bg-primary text-primary-foreground hover:opacity-90`}
          >
            {t("intro.trading.cta")}
            <ExternalLink size={18} />
          </a>
        </div>
      ),
    },
    {
      title: t("intro.slide2.title"),
      content: itemList("intro.slide2"),
    },
  ];

  const count = slides.length;
  const prev = useCallback(() => setCurrent((c) => (c > 0 ? c - 1 : count - 1)), [count]);
  const next = useCallback(() => setCurrent((c) => (c < count - 1 ? c + 1 : 0)), [count]);

  // Arrow keys / space for presenting from a laptop.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        next();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [prev, next]);

  // Swipe on mobile.
  const onTouchStart = (e: React.TouchEvent) => {
    touchX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(dx) > 50) (dx < 0 ? next : prev)();
    touchX.current = null;
  };

  return (
    <div className="flex min-h-[100dvh] flex-col bg-background">
      {/* Top bar */}
      <div className="flex items-center justify-between border-b border-border px-4 py-3 sm:px-6 sm:py-4">
        <a href="/" className="text-xl font-bold text-gradient-gold">MO</a>
        <div className="flex items-center gap-4">
          <span className="font-mono text-sm text-muted-foreground">
            {current + 1} / {count}
          </span>
          <LanguageSwitcher />
        </div>
      </div>

      {/* Slide */}
      <div
        className="flex flex-1 items-center justify-center overflow-y-auto px-5 py-8 sm:px-8"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.4 }}
            className="w-full max-w-3xl text-center"
          >
            <h2 className="mb-8 text-4xl font-bold text-gradient-gold sm:mb-12 sm:text-6xl lg:text-7xl">
              {slides[current].title}
            </h2>
            <div className="mx-auto">{slides[current].content}</div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-center gap-6 border-t border-border px-6 py-4 sm:py-6">
        <button
          onClick={prev}
          aria-label="Previous slide"
          className="rounded-full border border-border p-3 text-muted-foreground transition-all hover:border-primary/40 hover:text-primary"
        >
          <ChevronLeft size={24} />
        </button>
        <div className="flex gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              aria-label={`Slide ${i + 1}`}
              className={`h-2 rounded-full transition-all ${
                i === current ? "w-8 bg-primary" : "w-2 bg-border"
              }`}
            />
          ))}
        </div>
        <button
          onClick={next}
          aria-label="Next slide"
          className="rounded-full border border-border p-3 text-muted-foreground transition-all hover:border-primary/40 hover:text-primary"
        >
          <ChevronRight size={24} />
        </button>
      </div>
    </div>
  );
};

export default Intro;
