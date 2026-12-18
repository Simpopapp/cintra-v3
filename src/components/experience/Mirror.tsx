import { useState } from "react";
import { ArrowLeft, ArrowRight, Download, RotateCcw, LockKeyhole } from "lucide-react";
import { finalQuestions } from "@/lib/script-content";
import { deliverFile, lucidityPng, questionStep } from "@/lib/experience";
export default function Mirror() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [error, setError] = useState("");
  const complete = step === finalQuestions.length;
  return (
    <div className="mirror">
      <div className="mirror-meta">
        <span className="eyebrow">O ESPELHO METACONSCIENTE</span>
        <span>{complete ? "UM NOVO OLHAR" : `0${step + 1} / 08`}</span>
      </div>
      <div className="question-progress" aria-hidden="true">
        {finalQuestions.map((q, i) => (
          <span key={q} className={i <= step ? "filled" : ""} />
        ))}
      </div>
      {complete ? (
        <div className="mirror-complete">
          <span className="completion-eye" aria-hidden="true">
            ◉
          </span>
          <h3>
            Não uma resposta final.
            <br />
            <em>Um espaço para escolher.</em>
          </h3>
          <p>
            Você não precisa resolver tudo agora.
            <br />
            Leve as perguntas com você.
          </p>
          <button
            className="gold-button"
            onClick={() => {
              try {
                void deliverFile(lucidityPng(), "cartao-de-lucidez.png");
                setError("");
              } catch (e) {
                setError(e instanceof Error ? e.message : "Não foi possível exportar.");
              }
            }}
          >
            <Download size={16} />
            Baixar cartão de lucidez
          </button>
          <p className="small-note">
            O cartão contém apenas as oito perguntas, nunca suas respostas.
          </p>
          <button
            className="text-button"
            onClick={() => {
              setStep(0);
              setAnswers({});
              setError("");
            }}
          >
            <RotateCcw size={14} />
            Recomeçar as perguntas
          </button>
        </div>
      ) : (
        <>
          <h3 aria-live="polite">{finalQuestions[step]}</h3>
          <label htmlFor="reflection" className="reflection-label">
            Uma reflexão, se você quiser.
          </label>
          <textarea
            id="reflection"
            value={answers[step] ?? ""}
            onChange={(e) => setAnswers((a) => ({ ...a, [step]: e.target.value }))}
            placeholder="Você pode escrever, pensar em silêncio ou simplesmente seguir…"
            rows={3}
          />
          <div className="mirror-navigation">
            <button
              className="text-button"
              disabled={step === 0}
              onClick={() => setStep((s) => questionStep(s, -1))}
            >
              <ArrowLeft size={16} />
              Anterior
            </button>
            <button className="gold-button" onClick={() => setStep((s) => questionStep(s, 1))}>
              {step === 7 ? "Concluir reflexão" : "Próxima pergunta"}
              <ArrowRight size={16} />
            </button>
          </div>
        </>
      )}
      {error && <p role="alert">{error}</p>}
      <div className="privacy-note">
        <LockKeyhole size={13} />
        <span>
          SUAS REFLEXÕES NÃO SÃO ENVIADAS OU SALVAS.
          <br />
          FICAM APENAS NESTA SESSÃO, NESTE NAVEGADOR.
        </span>
      </div>
    </div>
  );
}
