import { Mail } from "lucide-react";
import { Logo } from "./Header";
import { appLink, links } from "../data/config";
import { LOCALE_OPTIONS, useMarketingI18n } from "../i18n";
import { landingCopy, SITE_YEAR_START, SUPPORT_EMAIL } from "../data/landing";

export function Footer() {
  const { t, locale, setLocale } = useMarketingI18n();
  const c = landingCopy(locale);
  const year = new Date().getFullYear();
  const years = year > SITE_YEAR_START ? `${SITE_YEAR_START}–${year}` : String(SITE_YEAR_START);
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Logo />
            <p>{c.footerTagline}</p>
            <a className="button small" href={links.signup}>
              {t("start")}
            </a>
          </div>
          <nav aria-label={c.footerProduct}>
            <strong>{c.footerProduct}</strong>
            <a href="/#produto">{t("explore")}</a>
            <a href="/#recursos">{c.features_link}</a>
            <a href="/#planos">{t("plans")}</a>
            <a href="/#duvidas">{t("faq")}</a>
            <a href={links.login}>{c.openApp}</a>
          </nav>
          <nav aria-label={c.footerLegal}>
            <strong>{c.footerLegal}</strong>
            <a href={appLink("/termos")}>{c.terms}</a>
            <a href={appLink("/privacidade")}>{c.privacy}</a>
            <a href={appLink("/cancelamento-e-reembolso")}>{c.refunds}</a>
            <a href={appLink("/excluir-conta")}>{c.deleteAccount}</a>
          </nav>
          <div className="footer-contact">
            <strong>{c.footerContact}</strong>
            <span className="footer-label">{c.supportEmail}</span>
            <a href={`mailto:${SUPPORT_EMAIL}`}>
              <Mail size={15} />
              {SUPPORT_EMAIL}
            </a>
            {links.instagram && <a href={links.instagram}>Instagram</a>}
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
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {years} FIO. {c.rights}
          </span>
          <span>{c.madeIn}</span>
        </div>
      </div>
    </footer>
  );
}
