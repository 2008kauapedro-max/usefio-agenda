import { ArrowUpRight } from "lucide-react";
import { links } from "../data/config";
import { useMarketingI18n } from "../i18n";

// Celular: botao "Comecar gratis" sempre a mao, no rodape da tela.
export function StickyCta() {
  const { t } = useMarketingI18n();
  return (
    <div className="sticky-cta">
      <a className="button" href={links.signup}>
        {t("start")}
        <ArrowUpRight size={18} />
      </a>
    </div>
  );
}
