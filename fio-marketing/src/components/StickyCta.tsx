import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { links } from "../data/config";
import { useMarketingI18n } from "../i18n";

// Celular: botao "Comecar gratis" no rodape da tela, so depois que o botao
// do topo saiu da tela (nunca dois botoes iguais ao mesmo tempo).
export function StickyCta() {
  const { t } = useMarketingI18n();
  const [show, setShow] = useState(false);
  useEffect(() => {
    const target = document.getElementById("hero-cta");
    if (!target || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([entry]) => {
      setShow(!entry.isIntersecting && entry.boundingClientRect.top < 0);
    });
    io.observe(target);
    return () => io.disconnect();
  }, []);
  return (
    <div className={`sticky-cta ${show ? "is-visible" : ""}`} aria-hidden={!show}>
      <a className="button" href={links.signup} tabIndex={show ? 0 : -1}>
        {t("start")}
        <ArrowUpRight size={18} />
      </a>
    </div>
  );
}
