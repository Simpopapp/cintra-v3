import { useEffect, useRef } from "react";
// A single native WebGL veil. Narrative remains in HTML; no browser work at import time.
export default function StageLight({ moving }: { moving: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || !moving || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const gl = canvas.getContext("webgl", { alpha: true, antialias: false });
    if (!gl) return;
    const vertex = gl.createShader(gl.VERTEX_SHADER);
    const fragment = gl.createShader(gl.FRAGMENT_SHADER);
    const program = gl.createProgram();
    if (!vertex || !fragment || !program) return;
    gl.shaderSource(vertex, "attribute vec2 p; void main(){gl_Position=vec4(p,0.,1.);}");
    gl.compileShader(vertex);
    gl.shaderSource(
      fragment,
      `precision mediump float; uniform vec2 resolution; uniform float time; uniform vec2 mouse;
   void main(){ vec2 uv=gl_FragCoord.xy/resolution; float beam=exp(-pow((uv.x-(.70+(.5-uv.y)*.23+mouse.x*.025))*4.,2.));
    float folds=.5+.5*sin(uv.x*36.+sin(uv.y*5.+time*.12)*.6); float grain=fract(sin(dot(uv+time*.0004,vec2(12.9898,78.233)))*43758.5453);
    float light=beam*(.08+folds*.035)*uv.y; float alpha=light+grain*.008; gl_FragColor=vec4(vec3(.84,.69,.40)*alpha,alpha); }`,
    );
    gl.compileShader(fragment);
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      gl.deleteShader(vertex);
      gl.deleteShader(fragment);
      return;
    }
    gl.useProgram(program);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW,
    );
    const p = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(p);
    gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
    const time = gl.getUniformLocation(program, "time");
    const resolution = gl.getUniformLocation(program, "resolution");
    const mouse = gl.getUniformLocation(program, "mouse");
    let frame = 0;
    let visible = true;
    let pointer = 0;
    let previous = 0;
    const resize = () => {
      const ratio = Math.min(devicePixelRatio, 1.5);
      canvas.width = Math.round(canvas.clientWidth * ratio);
      canvas.height = Math.round(canvas.clientHeight * ratio);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(resolution, canvas.width, canvas.height);
    };
    const move = (e: PointerEvent) => {
      pointer = e.clientX / innerWidth - 0.5;
    };
    const draw = (now: number) => {
      frame = requestAnimationFrame(draw);
      if (!visible || document.hidden || now - previous < 32) return;
      previous = now;
      gl.uniform1f(time, now / 1000);
      gl.uniform2f(mouse, pointer, 0);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };
    const observer = new IntersectionObserver((entries) => {
      visible = entries.some((e) => e.isIntersecting);
    });
    observer.observe(canvas);
    const sizes = new ResizeObserver(resize);
    sizes.observe(canvas);
    resize();
    window.addEventListener("pointermove", move, { passive: true });
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      sizes.disconnect();
      window.removeEventListener("pointermove", move);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vertex);
      gl.deleteShader(fragment);
    };
  }, [moving]);
  return <canvas ref={ref} className="stage-light" aria-hidden="true" />;
}
