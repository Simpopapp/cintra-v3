import { useEffect, useRef, useState, lazy, Suspense } from "react";
import { ClientOnly, Link, useHydrated } from "@tanstack/react-router";
import * as Dialog from "@radix-ui/react-dialog";
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  X,
  Volume2,
  VolumeX,
  Sun,
  Moon,
  Download,
  ArrowUpRight,
  Plus,
} from "lucide-react";
import { acts, chapters, signature, type Chapter } from "@/lib/script-content";
import { deliverFile, synthesisText } from "@/lib/experience";
import theatre from "@/assets/theatre.asset.json";
import { Framing, Persona, Interval, Shadow, Inversion } from "./Mechanisms";
import Mirror from "./Mirror";
import Synthesis from "./Synthesis";
const StageLight = lazy(() => import("./StageLight"));
export function StageMark() {
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path
        d="M8 31V19a12 12 0 0 1 24 0v12M3 32h34M14 31V20a6 6 0 0 1 12 0v11"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <circle cx="20" cy="20" r="2" fill="currentColor" />
    </svg>
  );
}
export function Lens({ chapter }: { chapter: Chapter }) {
  return (
    <Dialog.Root>
      <Dialog.Trigger className="lens-button">
        <Plus size={13} />
        LENTE: {chapter.lensLabel}
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="dialog-overlay" />
        <Dialog.Content className="lens-dialog">
          <span className="eyebrow">CONTEXTUALIZAÇÃO / {String(chapter.id).padStart(2, "0")}</span>
          <Dialog.Title>{chapter.lensLabel}</Dialog.Title>
          <Dialog.Description>{chapter.lens}</Dialog.Description>
          <p className="small-note">
            Reconhecer os limites de uma ideia também é uma forma de lucidez.
          </p>
          <Dialog.Close className="dialog-close" aria-label="Fechar lente">
            <X size={22} />
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
export function ScriptMap() {
  const [open, setOpen] = useState(false);
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger className="map-trigger" aria-label="ROTEIRO 00 — 30">
        ROTEIRO <span>00 — 30</span>
        <span className="menu-lines" aria-hidden="true">
          <i />
          <i />
        </span>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="dialog-overlay" />
        <Dialog.Content className="map-dialog">
          <div className="map-header">
            <span className="eyebrow">O MAPA DO TEATRO</span>
            <Dialog.Close className="dialog-close" aria-label="Fechar roteiro">
              <X size={22} />
            </Dialog.Close>
          </div>
          <Dialog.Title>
            Todo palco tem
            <br />
            <em>um roteiro.</em>
          </Dialog.Title>
          <Dialog.Description>
            Trinta portas para observar o que parecia automático. Escolha por onde entrar.
          </Dialog.Description>
          <Link to="/estudo" className="study-link" onClick={() => setOpen(false)}>
            <BookOpen size={16} />
            Modo estudo · leitura editorial
            <ArrowUpRight size={16} />
          </Link>
          <div className="map-chapters">
            {acts.map((act) => (
              <div key={act.id}>
                <h3>
                  ATO {act.number} <span>{act.title}</span>
                </h3>
                {chapters
                  .filter((c) => c.act === act.id)
                  .map((c) => (
                    <a key={c.id} href={`/#capitulo-${c.id}`} onClick={() => setOpen(false)}>
                      <span>{String(c.id).padStart(2, "0")}</span>
                      {c.title}
                      <ArrowUpRight size={12} />
                    </a>
                  ))}
              </div>
            ))}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
export function ExperienceHeader({
  lights = false,
  onLights,
}: {
  lights?: boolean;
  onLights?: () => void;
}) {
  const [sound, setSound] = useState(false);
  const audio = useRef<AudioContext | null>(null);
  const hydrated = useHydrated();
  useEffect(
    () => () => {
      void audio.current?.close();
    },
    [],
  );
  const toggleSound = async () => {
    if (audio.current) {
      await audio.current.close();
      audio.current = null;
      setSound(false);
      return;
    }
    try {
      const ctx = new AudioContext();
      audio.current = ctx;
      await ctx.resume();
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.022, ctx.currentTime + 2);
      gain.connect(ctx.destination);
      [55, 110, 164.81].forEach((frequency, i) => {
        const osc = ctx.createOscillator();
        osc.type = "sine";
        osc.frequency.value = frequency;
        const channel = ctx.createGain();
        channel.gain.value = i === 0 ? 0.6 : 0.2;
        osc.connect(channel);
        channel.connect(gain);
        osc.start();
      });
      setSound(true);
    } catch {
      void audio.current?.close();
      audio.current = null;
      setSound(false);
    }
  };
  return (
    <header className="experience-header">
      <Link to="/" className="brand">
        <StageMark />
        <span>
          METACONSCIÊNCIA<span className="brand-subtitle">A ENGENHARIA DO TEATRO SOCIAL</span>
        </span>
      </Link>
      <div className="header-actions">
        {hydrated && (
          <button
            className="sound-button"
            aria-label={sound ? "Desligar som" : "Ativar som"}
            aria-pressed={sound}
            onClick={() => void toggleSound()}
          >
            {sound ? <Volume2 size={15} /> : <VolumeX size={15} />}
            <span>SOM {sound ? "ON" : "OFF"}</span>
          </button>
        )}
        {onLights && (
          <button
            className="lights-button"
            onClick={onLights}
            aria-label={lights ? "Apagar luzes" : "Acender luzes"}
            aria-pressed={lights}
          >
            {lights ? <Moon size={16} /> : <Sun size={16} />}
          </button>
        )}
        <ScriptMap />
      </div>
    </header>
  );
}
function ChapterList({ act }: { act: number }) {
  return (
    <div className="chapter-list">
      {chapters
        .filter((c) => c.act === act)
        .map((c) => (
          <article id={`capitulo-${c.id}`} key={c.id} className="chapter-row">
            <details>
              <summary>
                <span className="chapter-number">{String(c.id).padStart(2, "0")}</span>
                <h3>{c.title}</h3>
                <Plus size={16} />
              </summary>
              <div className="chapter-body">
                <blockquote>{c.quote}</blockquote>
                <p>{c.body}</p>
                {c.lens && <Lens chapter={c} />}
              </div>
            </details>
          </article>
        ))}
    </div>
  );
}
function Contact() {
  return (
    <Dialog.Root>
      <Dialog.Trigger className="text-button">
        Levar esta palestra <ArrowUpRight size={16} />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="dialog-overlay" />
        <Dialog.Content className="lens-dialog">
          <Dialog.Title>Uma conversa fora do palco.</Dialog.Title>
          <Dialog.Description>
            Metaconsciência é apresentada por Thiago Macedo Brasil e CINTRA. Para conversar sobre
            a palestra e convites, acesse o perfil oficial no TikTok.
          </Dialog.Description>
          <p className="small-note">
            Não coletamos mensagens aqui. A conversa continua fora desta experiência, no TikTok.
          </p>
          <a className="outline-button" href="https://www.tiktok.com/@conscientesaction4" target="_blank" rel="noopener noreferrer">
            TikTok · @conscientesaction4 <ArrowUpRight size={16} />
          </a>
          <Dialog.Close className="dialog-close" aria-label="Fechar contato">
            <X size={20} />
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
export default function Experience() {
  const [lights, setLights] = useState(false);
  const [motion, setMotion] = useState(true);
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      setProgress(max > 0 ? scrollY / max : 0);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting)
            setActive(Number((entry.target as HTMLElement).dataset["act"] ?? 0));
      },
      { rootMargin: "-15% 0px -65% 0px" },
    );
    document.querySelectorAll("[data-act]").forEach((el) => observer.observe(el));
    return () => {
      window.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, []);
  const restart = () => {
    setLights(true);
    window.scrollTo({
      top: 0,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  };
  return (
    <div className={`experience ${lights ? "work-lights" : ""}`}>
      <a href="#ato-1" className="skip-link">
        Pular para o conteúdo
      </a>
      <ExperienceHeader lights={lights} onLights={() => setLights(!lights)} />
      <main>
        <section className="theatre-hero" id="inicio" data-act="0">
          <img
            className="theatre-image"
            src={theatre.url}
            alt=""
            width="5504"
            height="3072"
            fetchPriority="high"
          />
          <div className="hero-scrim" />
          <ClientOnly>
            <Suspense fallback={null}>
              <StageLight moving={motion && !lights} />
            </Suspense>
          </ClientOnly>
          <div className="stage-coordinates" aria-hidden="true">
            <span>EST. 00 / A PLATEIA</span>
            <span>UM ENSAIO DIGITAL INTERATIVO</span>
          </div>
          <div className="hero-content">
            <p className="eyebrow hero-eyebrow">
              <span /> EXISTE UM PALCO. EXISTEM PERSONAGENS. EXISTEM REGRAS.
            </p>
            <h1>
              Metaconsciência
              <span>
                A engenharia do <em>teatro social.</em>
              </span>
            </h1>
            <p className="hero-description">
              Você assiste à peça há tanto tempo
              <br />
              que talvez tenha esquecido uma coisa.
            </p>
            <a className="hero-enter" href="#convite">
              Você também está no palco.
              <span>
                <ArrowDown size={19} />
              </span>
            </a>
          </div>
          <div className="hero-bottom">
            <div className="hero-credit">
              ROTEIRO DE <strong>CINTRA</strong>
              <br />
              <span>APRESENTADO POR THIAGO MACEDO BRASIL E CINTRA</span>
            </div>
            <a href="#convite" className="scroll-prompt">
              <span>ENTRAR NA PLATEIA</span>
              <ArrowDown size={16} />
            </a>
            <button className="motion-button" onClick={() => setMotion(!motion)}>
              {motion ? "Pausar atmosfera" : "Retomar atmosfera"}
            </button>
          </div>
        </section>
        <section id="convite" className="prologue">
          <span className="eyebrow">00 / O CONVITE</span>
          <div className="prologue-layout">
            <h2>
              O mundo é um teatro.
              <br />
              <em>
                E se você pudesse
                <br />
                ver os bastidores?
              </em>
            </h2>
            <div>
              <p>Não é sobre quem está manipulando quem.</p>
              <p>É sobre que partes do roteiro você aprendeu a representar sem perceber.</p>
              <p className="small-note">
                Uma jornada em cinco atos sobre atenção, identidade e a possibilidade de escolher.
                Não oferece diagnósticos ou respostas definitivas.
              </p>
              <a href="#ato-1" className="text-button">
                Abrir a primeira cortina
                <ArrowRight size={18} />
              </a>
            </div>
          </div>
          <div className="mantra">
            <span>VER O INVISÍVEL</span>
            <i>·</i>
            <span>QUESTIONAR O AUTOMÁTICO</span>
            <i>·</i>
            <span>RECONHECER OS MECANISMOS</span>
            <i>·</i>
            <span>INTEGRAR</span>
            <i>·</i>
            <span>ESCOLHER</span>
          </div>
        </section>
        {acts.map((act) => (
          <section
            key={act.id}
            id={`ato-${act.id}`}
            data-act={act.id}
            className={`act act-${act.id}`}
          >
            <div className="act-topline">
              <span className="eyebrow">ATO {act.number}</span>
              <span className="eyebrow">TÓPICOS {act.range}</span>
            </div>
            <div className="act-heading">
              <span className="act-roman" aria-hidden="true">
                {act.number}
              </span>
              <div>
                <h2>{act.title}</h2>
                <p>{act.subtitle}</p>
              </div>
            </div>
            {act.id === 1 && (
              <>
                <Framing />
                <div className="distancing">
                  <span>Estou com raiva.</span>
                  <ArrowDown size={18} />
                  <span>Percebo que estou com raiva.</span>
                  <ArrowDown size={18} />
                  <em>
                    Percebo a história que construo
                    <br />
                    sobre aquilo que estou sentindo.
                  </em>
                </div>
              </>
            )}
            {act.id === 2 && (
              <>
                <Persona />
                <div className="correspondence">
                  <div>
                    <span className="eyebrow">FORA / SOCIEDADE</span>
                    <p>
                      Narrativa <ArrowRight size={16} /> Emoção coletiva <ArrowRight size={16} />{" "}
                      Comportamento
                    </p>
                  </div>
                  <div>
                    <span className="eyebrow">DENTRO / INDIVÍDUO</span>
                    <p>
                      Pensamento <ArrowRight size={16} /> Emoção <ArrowRight size={16} />{" "}
                      Comportamento
                    </p>
                  </div>
                  <span className="small-note">
                    Uma correspondência metafórica. Não uma lei científica.
                  </span>
                </div>
              </>
            )}
            {act.id === 3 && (
              <>
                <Interval />
                <Shadow />
                <div className="ego-note">
                  <span className="eyebrow">24 / A ARMADILHA DO EGO ESPIRITUAL</span>
                  <h3>
                    “Talvez eu esteja <em>enganado.</em>”
                  </h3>
                  <p>A máscara pode mudar. O mecanismo pode continuar.</p>
                </div>
                <div className="alchemy">
                  {[
                    ["NIGREDO", "Dissolver"],
                    ["ALBEDO", "Clarificar"],
                    ["RUBEDO", "Integrar"],
                  ].map(([word, meaning]) => (
                    <div key={word}>
                      <span className="eyebrow">{word}</span>
                      <h3>{meaning}</h3>
                    </div>
                  ))}
                </div>
              </>
            )}
            {act.id === 4 && (
              <>
                <Inversion />
                <Synthesis />
              </>
            )}
            {act.id === 5 && (
              <>
                <div className="final-intro">
                  <span className="eyebrow">30 / AS OITO PERGUNTAS FINAIS</span>
                  <h3>
                    A verdadeira chave
                    <br />
                    <em>é continuar perguntando.</em>
                  </h3>
                  <p>
                    Pense em uma situação cotidiana. Uma discussão, um incômodo,
                    <br />
                    uma necessidade de aprovação. Comece por observar.
                  </p>
                </div>
                <Mirror />
              </>
            )}
            <ChapterList act={act.id} />
          </section>
        ))}
        <section className="finale">
          <span className="eyebrow">AS LUZES DE TRABALHO</span>
          <button className="light-switch" onClick={() => setLights(!lights)} aria-pressed={lights}>
            <Sun size={22} />
            {lights ? "O palco está iluminado." : "Acender as luzes do teatro"}
            <ArrowRight size={20} />
          </button>
          <h2>
            Talvez a liberdade
            <br />
            não seja sair do teatro.
            <br />
            <em>Talvez seja acordar dentro dele.</em>
          </h2>
          <p className="manifesto">
            Não precisamos destruir todas as instituições, rejeitar todos os papéis, desconfiar de
            todas as pessoas ou transformar o mundo em uma conspiração. Precisamos aprender a
            enxergar o mecanismo enquanto participamos dele.
          </p>
          <div className="dualities">
            <div>
              O palco está fora.<span>Mas também está dentro.</span>
            </div>
            <div>
              O roteiro está na sociedade.<span>Mas também está na mente.</span>
            </div>
            <div>
              A máscara está no rosto.<span>Mas também pode estar na identidade.</span>
            </div>
          </div>
          <p className="final-key">
            E a chave talvez sempre tenha estado
            <br />
            na capacidade de <em>observar.</em>
          </p>
          <div className="closing-quote">
            <span className="eyebrow">A REMOÇÃO DOS VÉUS</span>
            <blockquote>
              O maior véu não é aquilo
              <br />
              que escondem de nós.
              <br />É aquilo que repetimos tantas vezes
              <br />
              <em>
                que deixamos de perceber
                <br />
                que aprendemos.
              </em>
            </blockquote>
          </div>
          <div className="four-verbs">
            {[
              ["Ver", "o pensamento sem ser obrigado a obedecê-lo."],
              ["Sentir", "a emoção sem ser obrigado a agir por ela."],
              ["Reconhecer", "a persona sem confundi-la com o ser."],
              ["Perceber", "o roteiro sem esquecer que também participamos da escrita."],
            ].map(([verb, desc]) => (
              <div key={verb}>
                <h3>{verb}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
          <p className="closing-courage">
            Remover os véus não significa descobrir todas as respostas.
            <br />
            Significa adquirir coragem para continuar perguntando.
          </p>
          <div className="footer-actions">
            <button className="outline-button" onClick={restart}>
              Reiniciar com luzes acesas
              <ArrowRight size={16} />
            </button>
            <button
              className="text-button"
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
            <Contact />
          </div>
        </section>
      </main>
      <footer className="experience-footer">
        <Link to="/" className="brand">
          <StageMark />
          <span>METACONSCIÊNCIA</span>
        </Link>
        <p>
          ROTEIRO DE CINTRA
          <br />
          THIAGO MACEDO BRASIL E CINTRA
        </p>
        <Link to="/estudo">
          Ler em modo estudo
          <ArrowUpRight size={14} />
        </Link>
        <span>OBSERVAR. INTEGRAR. ESCOLHER.</span>
      </footer>
      <nav className="act-navigation" aria-label="Navegação entre atos">
        <a
          href="#inicio"
          aria-label="Voltar ao prólogo"
          aria-current={active === 0 ? "step" : undefined}
        >
          00
        </a>
        {acts.map((act) => (
          <a
            key={act.id}
            href={`#ato-${act.id}`}
            aria-label={`Ir ao ato ${act.number}: ${act.title}`}
            aria-current={active === act.id ? "step" : undefined}
          >
            {act.number}
          </a>
        ))}
        <span className="reading-progress">
          <span style={{ width: `${progress * 100}%` }} />
        </span>
        <span className="nav-caption">
          {active === 0 ? "O CONVITE" : acts.find((a) => a.id === active)?.title}
        </span>
      </nav>
    </div>
  );
}
