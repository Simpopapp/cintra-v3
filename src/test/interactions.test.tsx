import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Interval } from "@/components/experience/Mechanisms";
import Mirror from "@/components/experience/Mirror";
afterEach(() => {
  cleanup();
  vi.useRealTimers();
});
describe("Private reflection and voluntary pause", () => {
  it("opens the pause after three seconds, not before", () => {
    vi.useFakeTimers();
    render(<Interval />);
    fireEvent.click(screen.getByRole("button", { name: "Experimentar a pausa" }));
    act(() => vi.advanceTimersByTime(2999));
    expect(screen.queryByRole("heading", { name: "Você encontrou um espaço." })).toBeNull();
    act(() => vi.advanceTimersByTime(1));
    expect(screen.getByRole("heading", { name: "Você encontrou um espaço." })).toBeInTheDocument();
  });
  it("cancels the pending pause on reaction and allows retry without judgment", () => {
    vi.useFakeTimers();
    render(<Interval />);
    fireEvent.click(screen.getByRole("button", { name: "Experimentar a pausa" }));
    act(() => vi.advanceTimersByTime(1000));
    fireEvent.click(screen.getByRole("button", { name: "Reagir agora" }));
    act(() => vi.advanceTimersByTime(5000));
    expect(screen.queryByRole("heading", { name: "Você encontrou um espaço." })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Experimentar novamente" }));
    act(() => vi.advanceTimersByTime(3000));
    expect(screen.getByRole("heading", { name: "Você encontrou um espaço." })).toBeInTheDocument();
  });
  it("allows blank answers, keeps a reflection on return, and erases it on restart", () => {
    render(<Mirror />);
    fireEvent.change(screen.getByLabelText("Uma reflexão, se você quiser."), {
      target: { value: "Minha reflexão privada" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Próxima pergunta" }));
    fireEvent.click(screen.getByRole("button", { name: "Anterior" }));
    expect(screen.getByLabelText("Uma reflexão, se você quiser.")).toHaveValue(
      "Minha reflexão privada",
    );
    for (let i = 0; i < 7; i++)
      fireEvent.click(screen.getByRole("button", { name: "Próxima pergunta" }));
    fireEvent.click(screen.getByRole("button", { name: "Concluir reflexão" }));
    expect(screen.getByRole("button", { name: "Baixar cartão de lucidez" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Recomeçar as perguntas" }));
    expect(screen.getByLabelText("Uma reflexão, se você quiser.")).toHaveValue("");
  });
});
