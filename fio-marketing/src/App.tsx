import { useEffect } from "react";
import { useMarketingI18n } from "./i18n";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { Home } from "./pages/Home";
import { Information } from "./pages/Information";
import { SITE_URL } from "./data/config";

export function App() {
  const { t } = useMarketingI18n();
  const path = window.location.pathname.replace(/\/$/, "") || "/";
  useEffect(() => {
    if (path === "/") return;
    const titles: Record<string, string> = {
      "/termos": "Termos de uso",
      "/privacidade": "Privacidade",
      "/contato": "Contato",
      "/cancelamento-e-reembolso": "Cancelamento e reembolso",
      "/excluir-conta": "Excluir conta",
    };
    document.title = `${titles[path] || "Página não encontrada"} — FIO`;
    document
      .querySelector('meta[name="robots"]')
      ?.setAttribute("content", "noindex, follow");
    document
      .querySelector('link[rel="canonical"]')
      ?.setAttribute("href", `${SITE_URL}${path}`);
    document
      .querySelector('meta[property="og:url"]')
      ?.setAttribute("content", `${SITE_URL}${path}`);
    document
      .querySelector('meta[property="og:title"]')
      ?.setAttribute("content", document.title);
    document
      .querySelector('meta[name="twitter:title"]')
      ?.setAttribute("content", document.title);
    document.querySelector('script[type="application/ld+json"]')?.remove();
  }, [path]);
  return (
    <>
      <a href="#conteudo" className="skip-link">
        {t("skip")}
      </a>
      <Header intro={path === "/"} />
      {path === "/" ? <Home /> : <Information page={path} />}
      <Footer />
    </>
  );
}
