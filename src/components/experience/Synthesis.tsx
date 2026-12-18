import { useEffect, useRef, useState } from "react";
import { Minus, Plus, RotateCcw, Pause, Play } from "lucide-react";
import { zoomScale } from "@/lib/experience";
const rings = [
  ["Sociedade", "Cultura", "Linguagem", "Narrativa", "Norma", "Papel social"],
  ["Experiência", "Interpretação", "Crença", "Identidade", "Desejo / medo", "Comportamento"],
  ["Repetição", "Hábito", "Relação", "Grupo", "Cultura viva", "Retorno social"],
];
const descriptions: Record<string, string> = {
  Sociedade: "O contexto coletivo participa das possibilidades de vida.",
  Cultura: "Valores e costumes oferecem referências, que também podem ser revisadas.",
  Linguagem: "As palavras ajudam a organizar aquilo que percebemos.",
  Narrativa: "Histórias tornam acontecimentos inteligíveis — sem serem os próprios acontecimentos.",
  Norma: "Expectativas coletivas orientam o que parece aceitável.",
  "Papel social": "O papel oferece uma forma de participar, não uma definição total de você.",
  Experiência: "O que acontece é vivido a partir de um contexto.",
  Interpretação: "Uma leitura possível do acontecimento, não a única.",
  Crença: "Uma interpretação pode se consolidar em convicção.",
  Identidade: "A convicção pode passar a integrar a história que contamos sobre nós.",
  "Desejo / medo": "Aquilo que buscamos e evitamos participa das nossas ações.",
  Comportamento: "A ação é o ponto em que o ciclo pode encontrar uma pausa.",
  Repetição: "O gesto repetido pode consolidar um padrão.",
  Hábito: "Um padrão pode tornar-se automático e voltar a ser observado.",
  Relação: "Nossas ações também afetam as relações das quais participamos.",
  Grupo: "Relações repetidas participam dos padrões de um grupo.",
  "Cultura viva": "A cultura não é imóvel: também é praticada e reconstruída.",
  "Retorno social":
    "A ação individual participa do coletivo, sem determinar sozinha seu resultado.",
};
export default function Synthesis() {
  const [selected, setSelected] = useState("Comportamento");
  const [paused, setPaused] = useState(false);
  const [view, setView] = useState({ scale: 1, x: 0, y: 0 });
  const ref = useRef<HTMLDivElement>(null);
  const points = useRef(new Map<number, { x: number; y: number }>());
  const last = useRef<{ x: number; y: number; distance: number } | null>(null);
  const zoom = (delta: number, x?: number, y?: number) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (x ?? rect.left + rect.width / 2) - rect.left - rect.width / 2;
    const py = (y ?? rect.top + rect.height / 2) - rect.top - rect.height / 2;
    setView((v) => {
      const scale = zoomScale(v.scale, delta);
      const k = scale / v.scale;
      return { scale, x: px - (px - v.x) * k, y: py - (py - v.y) * k };
    });
  };
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const wheel = (event: WheelEvent) => {
      event.preventDefault();
      zoom(
        event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? 100 : 1),
        event.clientX,
        event.clientY,
      );
    };
    element.addEventListener("wheel", wheel, { passive: false });
    return () => element.removeEventListener("wheel", wheel);
  }, []);
  return (
    <div className={`synthesis ${paused ? "cycle-paused" : ""}`}>
      <div className="synthesis-heading">
        <div>
          <span className="eyebrow">29 / A GRANDE SÍNTESE</span>
          <h3>
            Um ciclo.
            <br />
            <em>Muitas possibilidades.</em>
          </h3>
        </div>
        <span className="diagram-note">
          SELECIONE UM ELEMENTO
          <br />
          ARRASTE OU APROXIME
        </span>
      </div>
      <div
        ref={ref}
        className="orbital-viewport"
        aria-label="Diagrama da grande síntese"
        onPointerDown={(e) => {
          points.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
          last.current = null;
          if (!(e.target as Element).closest("button"))
            e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (!points.current.has(e.pointerId)) return;
          points.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
          const list = [...points.current.values()];
          const a = list[0];
          const b = list[1];
          if (!a) return;
          const x = b ? (a.x + b.x) / 2 : a.x;
          const y = b ? (a.y + b.y) / 2 : a.y;
          const distance = b ? Math.hypot(a.x - b.x, a.y - b.y) : 0;
          const prev = last.current;
          if (prev) {
            if (distance && prev.distance) zoom(-Math.log(distance / prev.distance) / 0.0015, x, y);
            else if (!(e.target as Element).closest("button"))
              setView((v) => ({ ...v, x: v.x + x - prev.x, y: v.y + y - prev.y }));
          }
          last.current = { x, y, distance };
        }}
        onPointerUp={(e) => {
          points.current.delete(e.pointerId);
          last.current = null;
        }}
        onPointerCancel={(e) => {
          points.current.delete(e.pointerId);
          last.current = null;
        }}
      >
        <div
          className="orbital-content"
          style={{ transform: `translate(${view.x}px,${view.y}px) scale(${view.scale})` }}
        >
          <svg viewBox="0 0 600 600" className="orbital-lines" aria-hidden="true">
            <circle cx="300" cy="300" r="114" />
            <circle cx="300" cy="300" r="192" />
            <circle cx="300" cy="300" r="270" />
            {[0, 60, 120].map((deg) => (
              <line
                key={deg}
                x1="30"
                y1="300"
                x2="570"
                y2="300"
                transform={`rotate(${deg} 300 300)`}
              />
            ))}
            <circle cx="300" cy="300" r="58" className="orbital-core" />
          </svg>
          <div className="orbital-center">
            <span>{paused ? "ESCOLHER" : "OBSERVAR"}</span>
            <span className="orbital-eye" aria-hidden="true">
              ◉
            </span>
          </div>
          {rings.map((ring, ri) =>
            ring.map((name, i) => {
              const angle = ((i * 60 - 90 + (ri === 1 ? 30 : 0)) * Math.PI) / 180;
              const radius = [45, 32, 19][ri] ?? 19;
              return (
                <button
                  key={`${ri}-${name}`}
                  className={`orbit-node ring-${ri}`}
                  style={{
                    left: `${50 + Math.cos(angle) * radius}%`,
                    top: `${50 + Math.sin(angle) * radius}%`,
                  }}
                  aria-pressed={selected === name}
                  onClick={() => setSelected(name)}
                >
                  {name}
                </button>
              );
            }),
          )}
        </div>
      </div>
      <div className="diagram-toolbar">
        <div>
          <button onClick={() => zoom(140)} aria-label="Diminuir diagrama">
            <Minus size={16} />
          </button>
          <button onClick={() => zoom(-140)} aria-label="Ampliar diagrama">
            <Plus size={16} />
          </button>
          <button onClick={() => setView({ scale: 1, x: 0, y: 0 })} aria-label="Restaurar diagrama">
            <RotateCcw size={15} />
          </button>
        </div>
        <span>{Math.round(view.scale * 100)}%</span>
        <button className="cycle-button" onClick={() => setPaused(!paused)}>
          {paused ? <Play size={14} /> : <Pause size={14} />}{" "}
          {paused ? "Retomar o ciclo" : "Interromper o ciclo"}
        </button>
      </div>
      <div className="node-description" aria-live="polite">
        <span className="eyebrow">{selected}</span>
        <p>
          {paused ? "Uma pausa torna visível a possibilidade de escolher. " : ""}
          {descriptions[selected]}
        </p>
      </div>
      <p className="small-note">
        Mapa conceitual e metafórico, não um modelo científico de causalidade. A mudança individual
        participa do coletivo; não o controla.
      </p>
    </div>
  );
}
