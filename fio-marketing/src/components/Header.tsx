import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, Mail, Menu, X } from "lucide-react";
import { appLink, links } from "../data/config";
import { LOCALE_OPTIONS, useMarketingI18n } from "../i18n";
import { landingCopy, SUPPORT_EMAIL } from "../data/landing";

const SEEN_KEY = "fio-site-menu-seen";

export function Logo() {
  const { t } = useMarketingI18n();
  return (
    <a className="logo" href="/" aria-label={`FIO — ${t("home")}`}>
      <img src="/fio-logo.png" width="89" height="30" alt="FIO" />
    </a>
  );
}

// Logo que se forma no meio da tela e sobe para o cabecalho ao rolar.
// Ao voltar ao topo, desce de novo. So mexe em transform (leve no celular).
function FlyingLogo({ onFormed }: { onFormed: () => void }) {
  const ref = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const apply = () => {
      frame = 0;
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, window.scrollY / (vh * 0.55)));
      const ease = p * p * (3 - 2 * p);
      const base = el.offsetWidth || 300;
      const endWidth = window.innerWidth >= 768 ? 84 : 70;
      const scale = 1 + (endWidth / base - 1) * ease;
      const startY = vh * 0.44;
      const endY = window.innerWidth >= 1050 ? 38 : 34;
      const y = startY + (endY - startY) * ease;
      el.style.transform = `translate3d(-50%, ${y}px, 0) translate(0, -50%) scale(${scale})`;
      document.documentElement.style.setProperty("--intro-p", String(ease));
      document.documentElement.classList.toggle("intro-done", ease > 0.98);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(apply);
    };
    apply();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    const timer = window.setTimeout(onFormed, 1250);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      document.documentElement.classList.remove("intro-done");
    };
  }, [onFormed]);
  return (
    <a
      ref={ref}
      className="flying-logo"
      href="/"
      aria-label="FIO"
      onClick={(e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }}
    >
      <img className="part part-i" src="/intro/i.png" alt="" width="720" height="276" />
      <img className="part part-f" src="/intro/f.png" alt="" width="720" height="276" />
      <img className="part part-o" src="/intro/o.png" alt="FIO" width="720" height="276" />
    </a>
  );
}

export function Header({ intro = false }: { intro?: boolean }) {
  const { t, locale, setLocale } = useMarketingI18n();
  const c = landingCopy(locale);
  const [open, setOpen] = useState(false);
  const [formed, setFormed] = useState(!intro);
  const [seen, setSeen] = useState(() => {
    try {
      return localStorage.getItem(SEEN_KEY) === "1";
    } catch {
      return false;
    }
  });
  const trigger = useRef<HTMLButtonElement>(null);
  const onFormed = useCallback(() => setFormed(true), []);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  function toggle() {
    setOpen((v) => !v);
    if (!seen) {
      setSeen(true);
      try {
        localStorage.setItem(SEEN_KEY, "1");
      } catch {
        /* sem storage: so nesta visita */
      }
    }
  }
  const close = () => setOpen(false);

  return (
    <>
      <header className={`header ${intro ? "header-intro" : ""} ${formed ? "is-formed" : ""}`}>
        <div className="container header-inner">
          {intro ? <span className="header-spacer" /> : <Logo />}
          <button
            className={`menu-toggle ${open ? "is-open" : ""}`}
            ref={trigger}
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? c.closeMenu : c.moreInfo}
            onClick={toggle}
          >
            {!seen && <span className="menu-hint">{c.moreInfo}</span>}
            <span className="menu-icon">
              {open ? <X size={22} /> : <Menu size={22} />}
              {!open && <span className="menu-dot" />}
            </span>
          </button>
        </div>
      </header>
      {intro && <FlyingLogo onFormed={onFormed} />}
      <div className={`menu-backdrop ${open ? "is-open" : ""}`} onClick={close} />
      <nav
        id="site-menu"
        className={`site-menu ${open ? "is-open" : ""}`}
        aria-label={t("navigation")}
        aria-hidden={!open}
        inert={!open}
      >
        <div className="site-menu-top">
          <img src="/fio-logo.png" width="70" height="24" alt="FIO" />
          <button className="menu-close" aria-label={c.closeMenu} onClick={close}>
            <X size={22} />
          </button>
        </div>
        <div className="site-menu-actions">
          <a className="button" href={links.signup}>
            {t("start")}
            <ArrowUpRight size={17} />
          </a>
          <a className="button outline" href={links.login}>
            {t("login")}
          </a>
        </div>
        <span className="site-menu-title">{c.menuNavigate}</span>
        <div className="site-menu-links" onClick={close}>
          <a href="/#produto">{t("product")}<ChevronDown size={16} /></a>
          <a href="/#recursos">{c.features_link}<ChevronDown size={16} /></a>
          <a href="/#planos">{t("plans")}<ChevronDown size={16} /></a>
          <a href="/#duvidas">{t("faq")}<ChevronDown size={16} /></a>
        </div>
        <span className="site-menu-title">{c.menuInfo}</span>
        <div className="site-menu-links small">
          <a href={appLink("/termos")}>{c.terms}</a>
          <a href={appLink("/privacidade")}>{c.privacy}</a>
          <a href={appLink("/cancelamento-e-reembolso")}>{c.refunds}</a>
          <a href={appLink("/excluir-conta")}>{c.deleteAccount}</a>
          <a href={`mailto:${SUPPORT_EMAIL}`}>
            <Mail size={15} />
            {SUPPORT_EMAIL}
          </a>
        </div>
        <select
          className="language-select"
          aria-label={t("language")}
          value={locale}
          onChange={(event) => {
            const option = LOCALE_OPTIONS.find((item) => item.value === event.target.value);
            if (option) setLocale(option.value);
          }}
        >
          {LOCALE_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.nativeLabel}
            </option>
          ))}
        </select>
      </nav>
    </>
  );
}

// Primeira tela: so a logo se formando e o convite para rolar.
export function IntroStage() {
  const { locale } = useMarketingI18n();
  const c = landingCopy(locale);
  return (
    <section className="intro-stage" aria-label="FIO">
      <button
        className="scroll-hint"
        onClick={() => window.scrollTo({ top: window.innerHeight * 0.9, behavior: "smooth" })}
      >
        <span>{c.scrollDown}</span>
        <ChevronDown size={20} />
      </button>
    </section>
  );
}
