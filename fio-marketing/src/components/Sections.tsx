import {
  BellRing,
  CalendarCheck,
  Check,
  Lock,
  Repeat,
  ShieldCheck,
  Smartphone,
  UserX,
  Wallet,
  HeartHandshake,
  BadgeCheck,
} from "lucide-react";
import { useMarketingI18n } from "../i18n";
import { landingCopy } from "../data/landing";

export function TrustRow() {
  const { locale } = useMarketingI18n();
  const c = landingCopy(locale);
  return (
    <ul className="trust-row">
      {c.trust.map((item) => (
        <li key={item}>
          <Check size={14} />
          {item}
        </li>
      ))}
    </ul>
  );
}

const featureIcons = [CalendarCheck, BellRing, UserX, Repeat, Smartphone, Wallet];

export function Features() {
  const { locale } = useMarketingI18n();
  const c = landingCopy(locale);
  return (
    <section className="features-section" id="recursos" aria-labelledby="features-title">
      <div className="container">
        <div className="section-intro">
          <span className="eyebrow">{c.featuresEyebrow}</span>
          <h2 id="features-title">{c.featuresTitle}</h2>
          <p>{c.featuresText}</p>
        </div>
        <ul className="feature-grid">
          {c.features.map((f, i) => {
            const Icon = featureIcons[i];
            return (
              <li key={f.title} className="feature-card">
                <span className="feature-icon">
                  <Icon size={20} />
                </span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

const safeIcons = [Lock, ShieldCheck, BadgeCheck, HeartHandshake];

export function Safety() {
  const { locale } = useMarketingI18n();
  const c = landingCopy(locale);
  return (
    <section className="safety-section" aria-labelledby="safety-title">
      <div className="container safety-inner">
        <div className="section-intro">
          <span className="eyebrow">{c.safeEyebrow}</span>
          <h2 id="safety-title">{c.safeTitle}</h2>
          <p>{c.safeText}</p>
        </div>
        <ul className="safety-grid">
          {c.safe.map((s, i) => {
            const Icon = safeIcons[i];
            return (
              <li key={s.title}>
                <Icon size={20} />
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

