import { chapters, finalQuestions, signature } from "./script-content";
export const PAUSE_DURATION = 3000;
export function pauseIsComplete(elapsed: number) {
  return elapsed >= PAUSE_DURATION;
}
export function questionStep(current: number, direction: number) {
  return Math.min(finalQuestions.length, Math.max(0, current + direction));
}
export function zoomScale(scale: number, delta: number) {
  return Math.min(2.4, Math.max(0.7, scale * Math.exp(-delta * 0.0015)));
}
export function lucidityText() {
  return `${signature}\n\nCARTÃO DE LUCIDEZ\n\n${finalQuestions.map((q, i) => `${i + 1}. ${q}`).join("\n")}\n\nRemover os véus não significa descobrir todas as respostas. Significa adquirir coragem para continuar perguntando.`;
}
export function synthesisText() {
  return `${signature}\n\nSÍNTESE EDITORIAL\nAdaptação editorial conferida com o roteiro original de CINTRA; não é transcrição do roteiro original.\n\n${chapters.map((c) => `${String(c.id).padStart(2, "0")}. ${c.title}\n${c.quote}\n${c.body}${c.lens ? `\nLente: ${c.lens}` : ""}`).join("\n\n")}\n\n${lucidityText()}`;
}
export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}
export async function deliverFile(blob: Blob, filename: string) {
  const file = new File([blob], filename, { type: blob.type });
  if (matchMedia("(pointer: coarse)").matches && navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: "Cartão de lucidez" });
      return;
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
    }
  }
  downloadBlob(blob, filename);
}
export function lucidityPng(): Blob {
  const canvas = document.createElement("canvas");
  canvas.width = 1200;
  canvas.height = 1500;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Não foi possível criar o cartão neste navegador.");
  ctx.fillStyle = "#eee9df";
  ctx.fillRect(0, 0, 1200, 1500);
  ctx.strokeStyle = "#aa8d55";
  ctx.strokeRect(55, 55, 1090, 1390);
  ctx.fillStyle = "#705b35";
  ctx.font = "20px monospace";
  ctx.fillText("METACONSCIÊNCIA / UM EXERCÍCIO DE OBSERVAÇÃO", 100, 120);
  ctx.fillStyle = "#171715";
  ctx.font = "76px Georgia";
  ctx.fillText("Cartão de lucidez", 100, 245);
  ctx.font = "32px Georgia";
  let y = 365;
  finalQuestions.forEach((question, i) => {
    ctx.fillStyle = "#8e754a";
    ctx.font = "18px monospace";
    ctx.fillText(String(i + 1).padStart(2, "0"), 100, y);
    ctx.fillStyle = "#171715";
    ctx.font = "32px Georgia";
    const words = question.split(" ");
    let line = "";
    let lines = 0;
    for (const word of words) {
      const next = `${line}${word} `;
      if (ctx.measureText(next).width > 880 && line) {
        ctx.fillText(line, 160, y);
        y += 43;
        lines++;
        line = `${word} `;
      } else line = next;
    }
    ctx.fillText(line, 160, y);
    y += lines ? 78 : 100;
  });
  ctx.font = "22px Georgia";
  ctx.fillText("A coragem de perguntar é mais importante que uma resposta pronta.", 100, 1320);
  ctx.font = "16px monospace";
  ctx.fillText("ROTEIRO DE CINTRA · THIAGO MACEDO BRASIL E CINTRA", 100, 1390);
  const base64 = canvas.toDataURL("image/png").split(",")[1];
  if (!base64) throw new Error("Não foi possível exportar a imagem.");
  const bytes = Uint8Array.from(atob(base64), (char) => char.charCodeAt(0));
  return new Blob([bytes], { type: "image/png" });
}
