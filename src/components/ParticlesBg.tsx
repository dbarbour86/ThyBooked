"use client";

import React, { useEffect, useRef } from "react";

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  ox: number; // original relative x
  oy: number; // original relative y
}

export default function ParticlesBg() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Track mouse coordinates
    const mouse = { x: -1000, y: -1000 };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);

    // Node count based on screen size
    const nodeCount = Math.min(Math.floor((width * height) / 25000), 60);
    const nodes: Node[] = [];
    const connectionDistance = 140;
    const mouseAttractionRadius = 180;

    // Initialize nodes
    for (let i = 0; i < nodeCount; i++) {
      const rx = Math.random() * width;
      const ry = Math.random() * height;
      nodes.push({
        x: rx,
        y: ry,
        vx: (Math.random() - 0.5) * 0.2, // Drift velocity
        vy: (Math.random() - 0.5) * 0.2,
        radius: Math.random() * 1.5 + 0.5,
        ox: rx,
        oy: ry,
      });
    }

    // System Orbits
    const orbits = [
      { radius: Math.min(width, height) * 0.35, angle: 0, speed: 0.0003 },
      { radius: Math.min(width, height) * 0.55, angle: 0, speed: -0.00015 },
    ];

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      orbits[0].radius = Math.min(width, height) * 0.35;
      orbits[1].radius = Math.min(width, height) * 0.55;
    };

    window.addEventListener("resize", handleResize);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw System Orbits (large thin circles representing system structures)
      ctx.strokeStyle = "rgba(37, 99, 235, 0.012)";
      ctx.lineWidth = 1;
      const centerX = width / 2;
      const centerY = height / 2;

      orbits.forEach((orbit) => {
        ctx.beginPath();
        ctx.arc(centerX, centerY, orbit.radius, 0, Math.PI * 2);
        ctx.stroke();

        // Draw orbiting node
        orbit.angle += orbit.speed;
        const ox = centerX + Math.cos(orbit.angle) * orbit.radius;
        const oy = centerY + Math.sin(orbit.angle) * orbit.radius;
        
        ctx.fillStyle = "rgba(37, 99, 235, 0.08)";
        ctx.beginPath();
        ctx.arc(ox, oy, 2.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = "rgba(37, 99, 235, 0.03)";
        ctx.beginPath();
        ctx.arc(ox, oy, 8, 0, Math.PI * 2);
        ctx.stroke();
      });

      // Update and draw nodes
      nodes.forEach((node) => {
        // Normal drift
        node.ox += node.vx;
        node.oy += node.vy;

        // Boundary checks for raw positions
        if (node.ox < 0 || node.ox > width) node.vx *= -1;
        if (node.oy < 0 || node.oy > height) node.vy *= -1;

        // Mouse attraction physics
        let targetX = node.ox;
        let targetY = node.oy;

        const mdx = mouse.x - node.ox;
        const mdy = mouse.y - node.oy;
        const mdist = Math.sqrt(mdx * mdx + mdy * mdy);

        if (mdist < mouseAttractionRadius) {
          const attractionForce = (mouseAttractionRadius - mdist) / mouseAttractionRadius;
          // Magnetically pull the node towards the mouse coordinates
          targetX += (mdx / mdist) * attractionForce * 35; 
          targetY += (mdy / mdist) * attractionForce * 35;
        }

        // Smooth interpolation to target coords
        node.x += (targetX - node.x) * 0.1;
        node.y += (targetY - node.y) * 0.1;

        // Draw dot
        ctx.fillStyle = "rgba(255, 255, 255, 0.12)";
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fill();

        // Draw mouse connecting beams
        if (mdist < mouseAttractionRadius) {
          const alpha = (1 - mdist / mouseAttractionRadius) * 0.08;
          ctx.strokeStyle = `rgba(37, 99, 235, ${alpha})`;
          ctx.beginPath();
          ctx.moveTo(node.x, node.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      });

      // Draw connections (thin accent lines)
      ctx.lineWidth = 0.5;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < connectionDistance) {
            const alpha = (1 - dist / connectionDistance) * 0.06;
            ctx.strokeStyle = `rgba(37, 99, 235, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none select-none z-0"
    />
  );
}
