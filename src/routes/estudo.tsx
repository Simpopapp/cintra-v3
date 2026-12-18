import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Download } from "lucide-react";
import { acts, chapters, finalQuestions, originalChapters, originalOpening, originalClosing, originalFinale } from "@/lib/script-content";
import { deliverFile, synthesisText } from "@/lib/experience";
import { ExperienceHeader, Lens } from "@/components/experience/Experience";
export const Route = createFileRoute("/estudo")({
  head: () => ({
    meta: [
      { title: "Modo estudo — Metaconsciência" },
      {
        name: "description",
        content:
          "Leia os trinta tópicos de Metaconsciência, com adaptação editorial e os textos do roteiro original de CINTRA para consulta.",
      },
      { property: "og:title", content: "Modo estudo — Metaconsciência" },
      {
        property: "og:description",
        content:
          "Trinta tópicos sobre atenção, persona e metaconsciência, com rigor e espaço para observar.",
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Study,
});
function Study() {
  return (
    <div className="experience study-page">
      <ExperienceHeader />
      <main className="study-main">
        <Link to="/" className="text-button">
          <ArrowLeft size={16} />
          Voltar à experiência
        </Link>
        <span className="eyebrow">MODO ESTUDO / 01 — 30</span>
        <h1>
          Um roteiro para
          <br />
          <em>ver os bastidores.</em>
        </h1>
        <p className="study-disclaimer">
          Adaptação editorial conferida com o roteiro original de CINTRA. Os resumos não são
          transcrições; em cada tópico, abra o texto original para consultar a fonte, incluindo suas
          contextualizações. Apenas as quebras de linha do PDF foram ajustadas para leitura.
        </p>
        <details className="chapter">
          <summary>Abertura — texto original</summary>
          <div className="chapter-body"><p>{originalOpening}</p></div>
        </details>
        <button
          className="outline-button"
          onClick={() =>
            void deliverFile(
              new Blob([synthesisText()], { type: "text/plain;charset=utf-8" }),
              "metaconsciencia-sintese.txt",
            )
          }
        >
          <Download size={16} />
          Baixar síntese editorial
        </button>
        <nav className="study-index" aria-label="Índice de estudo">
          {acts.map((a) => (
            <a key={a.id} href={`#estudo-ato-${a.id}`}>
              {a.number}
              <span>{a.title}</span>
            </a>
          ))}
        </nav>
        {acts.map((act) => (
          <section id={`estudo-ato-${act.id}`} key={act.id} className="study-act">
            <span className="eyebrow">ATO {act.number}</span>
            <h2>{act.title}</h2>
            {chapters
              .filter((c) => c.act === act.id)
              .map((c) => (
                <article key={c.id} id={`estudo-capitulo-${c.id}`}>
                  <span className="eyebrow">{String(c.id).padStart(2, "0")}</span>
                  <h3>{c.title}</h3>
                  <blockquote>{c.quote}</blockquote>
                  <p>{c.body}</p>
                  {c.lens && <Lens chapter={c} />}
                  <details className="chapter">
                    <summary>Texto original — tópico {String(c.id).padStart(2, "0")}</summary>
                    <div className="chapter-body">
                      <h4>{originalChapters.find((original) => original.id === c.id)?.title}</h4>
                      <p>{originalChapters.find((original) => original.id === c.id)?.text}</p>
                    </div>
                  </details>
                </article>
              ))}
          </section>
        ))}
        <section className="study-questions">
          <details className="chapter">
            <summary>Encerramento e frase final — texto original</summary>
            <div className="chapter-body">
              <h3>Remoção dos véus</h3>
              <p>{originalClosing}</p>
              <h3>Frase final</h3>
              <p>{originalFinale}</p>
            </div>
          </details>
          <span className="eyebrow">PARA CONTINUAR PERGUNTANDO</span>
          <h2>As oito perguntas finais</h2>
          <ol>
            {finalQuestions.map((q) => (
              <li key={q}>{q}</li>
            ))}
          </ol>
          <Link to="/" className="text-button">
            Voltar ao palco
            <ArrowLeft size={16} />
          </Link>
        </section>
        <footer className="study-signature">
          ROTEIRO DE CINTRA
          <br />
          APRESENTADO POR THIAGO MACEDO BRASIL E CINTRA
        </footer>
      </main>
    </div>
  );
}
