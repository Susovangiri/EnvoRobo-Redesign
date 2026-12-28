
"use client";

import { useEffect, useRef } from "react";
import "./Galaxy.css";

export default function Galaxy({
  className = "",
  style = {},
  starColors = ["#ffffff", "#67e8f9", "#a78bfa"],
  starSpeed = 0.5,
  density = 1,
  glowIntensity = 0.5,
  opacity = 1,
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrame;
    let stars = [];
    let width = 0;
    let height = 0;

    const createStars = () => {
      stars = [];

      const count = Math.floor(
        (width * height) / 1800 * density
      );

      for (let i = 0; i < count; i++) {
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: Math.random() * 1.5 + 0.3,
          speed: Math.random() * starSpeed + 0.1,
          color: starColors[
            Math.floor(Math.random() * starColors.length)
          ],
          alpha: Math.random() * 0.8 + 0.2,
          twinkle: Math.random() * 0.02,
        });
      }
    };

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();

      width = rect.width;
      height = rect.height;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      createStars();
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      stars.forEach((star) => {
        star.y += star.speed;

        if (star.y > height) {
          star.y = 0;
          star.x = Math.random() * width;
        }

        star.alpha += (Math.random() - 0.5) * star.twinkle;
        star.alpha = Math.max(0.2, Math.min(1, star.alpha));

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);

        ctx.globalAlpha = star.alpha * opacity;
        ctx.shadowBlur = glowIntensity * 12;
        ctx.shadowColor = star.color;
        ctx.fillStyle = star.color;
        ctx.fill();

        ctx.shadowBlur = 0;
      });

      ctx.globalAlpha = 1;

      animationFrame = requestAnimationFrame(draw);
    };

    resizeCanvas();
    draw();

    window.addEventListener("resize", resizeCanvas);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, [starColors, starSpeed, density, glowIntensity, opacity]);

  return (
    <div
      className={`galaxy-container ${className}`}
      style={style}
    >
      <canvas
        ref={canvasRef}
        className="galaxy-canvas"
      />
    </div>
  );
}
