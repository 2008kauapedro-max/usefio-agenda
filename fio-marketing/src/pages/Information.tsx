import { useEffect } from "react";
import { Mail } from "lucide-react";
import { appLink, links } from "../data/config";
import { SUPPORT_EMAIL } from "../data/landing";

// Termos e privacidade completos ficam no app (um documento so, sempre atualizado).
const LEGAL: Record<string, string> = {
  "/termos": "/termos",
  "/privacidade": "/privacidade",
  "/cancelamento-e-reembolso": "/cancelamento-e-reembolso",
  "/excluir-conta": "/excluir-conta",
};

export function Information({ page }: { page: string }) {
  const legal = LEGAL[page];
  const contact = page === "/contato";
  useEffect(() => {
    if (legal) window.location.replace(appLink(legal));
  }, [legal]);
  return (
    <main className="container information-page" id="conteudo">
      <a className="text-link" href="/">
        Voltar para o FIO
      </a>
      <span className="eyebrow">FIO / INFORMAÇÕES</span>
      <h1>{legal ? "Abrindo documento…" : contact ? "Fale com o FIO" : "Página não encontrada"}</h1>
      {legal ? (
        <p>
          Se não abrir sozinho,{" "}
          <a className="text-link" href={appLink(legal)}>
            toque aqui
          </a>
          .
        </p>
      ) : contact ? (
        <>
          <p>
            Fale com uma pessoa do time do FIO pelo e-mail abaixo.
          </p>
          <a className="contact-email" href={`mailto:${SUPPORT_EMAIL}`}>
            <Mail size={18} />
            {SUPPORT_EMAIL}
          </a>
          <p>
            Já usa o FIO? Você também pode abrir um chamado em Ajuda e suporte,
            dentro do painel. Nunca envie senhas ou dados de cartão.
          </p>
          <a className="button" href={links.login}>
            Acessar meu painel
          </a>
        </>
      ) : (
        <p>
          Este endereço não existe.{" "}
          <a className="text-link" href="/">
            Voltar à página inicial
          </a>
          .
        </p>
      )}
    </main>
  );
}
