"use client";

import { useEffect, useRef } from "react";

const LABELS = [
  "Research", "Media", "Policy", "Sustainability",
  "Technology", "Communication", "Reputation",
  "Narrative", "Stakeholders", "Insight", "Strategy", "Trust",
];

interface Node {
  label: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  phase: number;
}

export default function KnowledgeNetwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let time = 0;
    let nodes: Node[] = [];

    function resize() {
      canvas!.width = window.innerWidth;
      canvas!.height = window.innerHeight;
      init();
    }

    function init() {
      const W = canvas!.width;
      const H = canvas!.height;
      nodes = LABELS.map((label) => ({
        label,
        x: W * 0.08 + Math.random() * W * 0.84,
        y: H * 0.08 + Math.random() * H * 0.84,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        r: 3.5 + Math.random() * 3,
        phase: Math.random() * Math.PI * 2,
      }));
    }

    function draw() {
      const W = canvas!.width;
      const H = canvas!.height;
      ctx!.clearRect(0, 0, W, H);
      time += 0.007;

      // Update positions
      nodes.forEach((n) => {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 80 || n.x > W - 80) n.vx *= -1;
        if (n.y < 80 || n.y > H - 80) n.vy *= -1;
      });

      // Draw edges
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 240) {
            const base = 1 - d / 240;
            const pulse = Math.abs(Math.sin(time * 0.8 + a.phase));
            const alpha = base * 0.5 * pulse;
            ctx!.strokeStyle = `rgba(182,139,76,${alpha})`;
            ctx!.lineWidth = 0.8;
            ctx!.beginPath();
            ctx!.moveTo(a.x, a.y);
            ctx!.lineTo(b.x, b.y);
            ctx!.stroke();
          }
        }
      }

      // Draw nodes + labels
      nodes.forEach((n) => {
        const pulse = 0.75 + 0.25 * Math.sin(time * 1.8 + n.phase);
        const r = n.r * pulse;

        // Outer glow ring
        ctx!.beginPath();
        ctx!.arc(n.x, n.y, r + 4, 0, Math.PI * 2);
        ctx!.fillStyle = `rgba(182,139,76,0.08)`;
        ctx!.fill();

        // Core dot
        ctx!.beginPath();
        ctx!.arc(n.x, n.y, r, 0, Math.PI * 2);
        ctx!.fillStyle = `rgba(182,139,76,0.7)`;
        ctx!.fill();

        // Label
        ctx!.font = "500 11px Inter, sans-serif";
        ctx!.fillStyle = "rgba(255,255,255,0.5)";
        ctx!.textAlign = "center";
        ctx!.fillText(n.label, n.x, n.y - r - 7);
      });

      animId = requestAnimationFrame(draw);
    }

    resize();
    draw();
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 0,
        opacity: 0.55,
      }}
    />
  );
}
