import { useEffect, useRef, useState } from "react";
import { ArrowRight, RotateCcw, Eye, Pause } from "lucide-react";
import { PAUSE_DURATION } from "@/lib/experience";
const sequence = [
  ["Atenção", "O que ganha espaço no seu olhar?"],
  ["Interpretação", "Que história você constrói sobre o que vê?"],
  ["Emoção", "O que essa história faz você sentir?"],
  ["Significado", "Que importância você atribui a isso?"],
  ["Decisão", "Que caminho parece possível?"],
  ["Comportamento", "O que você faz a partir desse caminho?"],
];
export function Framing() {
  const [frame, setFrame] = useState(false);
  const [node, setNode] = useState(0);
  const [revealed, setRevealed] = useState(false);
  return (
    <div className="mechanism-grid">
      <div className="framing-box">
        <span className="eyebrow">EXPERIMENTO 01 / A LINGUAGEM</span>
        <p className="experiment-intro">
          O acontecimento é o mesmo.
          <br />A história sobre ele, não.
        </p>
        <div className={`framing-quote ${frame ? "judgment" : ""}`} aria-live="polite">
          “Ele {frame ? "é um fracasso." : "cometeu um erro."}”
        </div>
        <div className="segmented">
          <button aria-pressed={!frame} onClick={() => setFrame(false)}>
            Acontecimento
          </button>
          <button aria-pressed={frame} onClick={() => setFrame(true)}>
            Identidade
          </button>
        </div>
        <p className="small-note">
          {frame
            ? "Um rótulo transforma um momento em uma definição de alguém."
            : "Descrever um evento mantém aberta a possibilidade de mudança."}
        </p>
      </div>
      <div className="attention-box">
        <span className="eyebrow">EXPERIMENTO 02 / A ATENÇÃO</span>
        <h3>Um caminho invisível.</h3>
        <div className="attention-path">
          {sequence.map(([title], i) => (
            <button key={title} aria-pressed={node === i} onClick={() => setNode(i)}>
              {title}
              <ArrowRight size={14} />
            </button>
          ))}
        </div>
        <p className="attention-question" aria-live="polite">
          {sequence[node]?.[1]}
        </p>
        <button className="reveal-attention" onClick={() => setRevealed(!revealed)}>
          <span className="red-dot" />{" "}
          {revealed ? "Ocultar o mecanismo" : "Por que este ponto chamou atenção?"}
        </button>
        {revealed && (
          <p className="small-note">
            Cor e contraste orientam seu olhar. Não estamos medindo seus olhos: este ponto foi
            desenhado para se destacar.
          </p>
        )}
      </div>
    </div>
  );
}
const personas = ["Profissional", "Líder", "Amigo", "Pai / Mãe"];
export function Persona() {
  const [role, setRole] = useState("Profissional");
  const [tone, setTone] = useState("Persuasão");
  const framing: Record<string, string> = {
    Persuasão: "O projeto atrasou. Vamos conversar sobre um prazo realista?",
    Manipulação: "Se você realmente se importasse, não questionaria este atraso.",
    Propaganda: "Nosso projeto é o futuro. Nenhum obstáculo vai nos parar.",
  };
  return (
    <div className="mechanism-grid persona-grid">
      <div className="persona-box">
        <span className="eyebrow">O FIGURINO / PERSONA</span>
        <div className="mask-art" aria-hidden="true">
          <div />
          <span />
          <span />
        </div>
        <h3>{role}</h3>
        <div className="role-pills">
          {personas.map((p) => (
            <button key={p} aria-pressed={role === p} onClick={() => setRole(p)}>
              {p}
            </button>
          ))}
        </div>
        <p>
          Um papel permite estar com os outros.
          <br />
          Não precisa encerrar tudo o que você é.
        </p>
      </div>
      <div className="framing-box">
        <span className="eyebrow">UM FATO / TRÊS NARRATIVAS</span>
        <h3>“O projeto atrasou.”</h3>
        <div className="role-pills">
          {Object.keys(framing).map((t) => (
            <button key={t} aria-pressed={tone === t} onClick={() => setTone(t)}>
              {t}
            </button>
          ))}
        </div>
        <blockquote aria-live="polite">{framing[tone]}</blockquote>
        <p className="small-note">
          Exemplos didáticos de enquadramento. O contexto e a intenção precisam ser examinados em
          cada situação real.
        </p>
      </div>
    </div>
  );
}
export function Interval() {
  const [status, setStatus] = useState<"idle" | "waiting" | "paused" | "reacted">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const clear = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  };
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  const start = () => {
    clear();
    setStatus("waiting");
    timer.current = setTimeout(() => {
      setStatus("paused");
      timer.current = null;
    }, PAUSE_DURATION);
  };
  return (
    <div className={`interval-box ${status === "paused" ? "interval-open" : ""}`}>
      <span className="eyebrow">EXPERIMENTO 03 / O INTERVALO</span>
      <h3>{status === "paused" ? "Você encontrou um espaço." : "Você recebe uma crítica."}</h3>
      <p>
        {status === "reacted"
          ? "O impulso veio primeiro. Você pode experimentar outra vez, sem julgamento."
          : status === "waiting"
            ? "Observe o impulso. Três segundos, sem precisar fazer nada."
            : "Seu corpo sente. Sua mente interpreta. O impulso pede uma resposta."}
      </p>
      <div className="interval-actions">
        {status === "waiting" ? (
          <>
            <span className="pause-track" aria-label="Pausa de três segundos">
              <span />
            </span>
            <button
              className="outline-button"
              onClick={() => {
                clear();
                setStatus("reacted");
              }}
            >
              Reagir agora <ArrowRight size={16} />
            </button>
          </>
        ) : (
          <button className="gold-button" onClick={start}>
            <Pause size={16} />
            {status === "idle" ? "Experimentar a pausa" : "Experimentar novamente"}
          </button>
        )}
        <button
          className="text-button"
          onClick={() => {
            clear();
            setStatus("paused");
          }}
        >
          Ler sobre o intervalo <ArrowRight size={16} />
        </button>
      </div>
      <div aria-live="polite">
        {status === "paused" && (
          <div className="pause-questions">
            {[
              "Estou sentindo raiva.",
              "Estou interpretando como ameaça.",
              "Meu impulso é reagir.",
              "Preciso reagir?",
            ].map((q, i) => (
              <p key={q}>
                <span>0{i + 1}</span>
                {q}
              </p>
            ))}
          </div>
        )}
      </div>
      <p className="small-note">
        Uma prática de observação, não um teste de desempenho. Em perigo real, proteger-se vem
        primeiro.
      </p>
    </div>
  );
}
export function Shadow() {
  const [open, setOpen] = useState(false);
  const [pandora, setPandora] = useState(false);
  return (
    <div className="shadow-row">
      <div>
        <span className="eyebrow">A SOMBRA / SEM JULGAMENTO</span>
        <h3>
          O que existe em mim
          <br />
          que eu evito olhar?
        </h3>
        <button className="text-button" onClick={() => setOpen(!open)}>
          <Eye size={16} />
          {open ? "Recolher a sombra" : "Olhar para a sombra"}
        </button>
        {open && (
          <div className="shadow-words">
            {["Ambição", "Vulnerabilidade", "Criatividade", "Coragem", "Espontaneidade"].map(
              (w) => (
                <span key={w}>{w}</span>
              ),
            )}
          </div>
        )}
      </div>
      <div className="pandora">
        <button
          className={`pandora-box ${pandora ? "opened" : ""}`}
          aria-label={pandora ? "Fechar a caixa de Pandora" : "Abrir a caixa de Pandora"}
          aria-expanded={pandora}
          onClick={() => setPandora(!pandora)}
        >
          <span className="cube" aria-hidden="true" />
          <span>{pandora ? "Observar sem condenar." : "O que sua imagem ideal esconde?"}</span>
        </button>
        {pandora && <p aria-live="polite">Vaidade · Autoengano · Insegurança · Contradição</p>}
        <p className="small-note">Uma metáfora reflexiva. Não é um diagnóstico.</p>
      </div>
    </div>
  );
}
export function Inversion() {
  const [flipped, setFlipped] = useState(false);
  const [role, setRole] = useState("Ator");
  const roles: Record<string, string> = {
    Ator: "Você executa o gesto. Sua ação participa da cena.",
    Espectador: "Você observa a cena — e pode observar o próprio gesto.",
    Coautor: "Você pode repetir o roteiro ou participar da sua revisão.",
    "Portador da chave": "Você pode pausar, perguntar e reconhecer alternativas.",
  };
  return (
    <div className="inversion">
      <button
        className="inversion-trigger"
        onClick={() => setFlipped(!flipped)}
        aria-pressed={flipped}
      >
        {flipped ? <RotateCcw size={18} /> : <ArrowRight size={18} />}{" "}
        {flipped ? "Rever a pergunta inicial" : "Mudar a perspectiva"}
      </button>
      <div className={`inversion-question ${flipped ? "flipped" : ""}`} aria-live="polite">
        {flipped ? (
          <>
            Que partes do teatro
            <br />
            <em>eu continuo alimentando?</em>
          </>
        ) : (
          <>
            Quem está
            <br />
            <em>manipulando o teatro?</em>
          </>
        )}
      </div>
      <p className="inversion-note">
        Isso não significa culpar o indivíduo.
        <br />
        Significa devolver-lhe agência.
      </p>
      <div className="four-roles">
        {Object.keys(roles).map((r, i) => (
          <button key={r} onClick={() => setRole(r)} aria-pressed={role === r}>
            <span>0{i + 1}</span>
            {r}
          </button>
        ))}
      </div>
      <p className="role-description" aria-live="polite">
        {roles[role]}
      </p>
    </div>
  );
}
