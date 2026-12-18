import { describe, expect, it } from "vitest";
import { acts, chapters, finalQuestions, originalChapters } from "@/lib/script-content";
import {
  PAUSE_DURATION,
  pauseIsComplete,
  questionStep,
  zoomScale,
  lucidityText,
  synthesisText,
} from "@/lib/experience";
describe("Metaconsciência rules", () => {
  it("covers exactly thirty topics once across five acts", () => {
    expect(chapters.map((c) => c.id)).toEqual(Array.from({ length: 30 }, (_, i) => i + 1));
    expect(originalChapters.map((c) => c.id)).toEqual(chapters.map((c) => c.id));
    expect(acts.map((a) => chapters.filter((c) => c.act === a.id).length)).toEqual([
      5, 7, 14, 3, 1,
    ]);
  });
  it("opens the interval only after three seconds", () => {
    expect(PAUSE_DURATION).toBe(3000);
    expect(pauseIsComplete(2999)).toBe(false);
    expect(pauseIsComplete(3000)).toBe(true);
  });
  it("allows eight steps without requiring answers and stops at completion", () => {
    expect(finalQuestions).toHaveLength(8);
    expect(questionStep(0, -1)).toBe(0);
    expect(questionStep(0, 1)).toBe(1);
    expect(questionStep(7, 1)).toBe(8);
    expect(questionStep(8, 1)).toBe(8);
  });
  it("exports questions only with no reflection input", () => {
    expect(lucidityText()).toContain("Preciso continuar representando esse papel?");
    expect(lucidityText().match(/\n[1-8]\. /g)).toHaveLength(8);
    expect(lucidityText()).not.toContain("resposta pessoal");
  });
  it("keeps diagram zoom gradual and within safe bounds", () => {
    expect(zoomScale(1, -10)).toBeGreaterThan(1);
    expect(zoomScale(1, -10)).toBeLessThan(1.02);
    expect(zoomScale(1, -10000)).toBe(2.4);
    expect(zoomScale(1, 10000)).toBe(0.7);
  });
  it("identifies the exported synthesis as editorial instead of the original", () => {
    expect(synthesisText()).toContain("não é transcrição do roteiro original");
    expect(synthesisText()).toContain("30. A pergunta final");
  });
});
