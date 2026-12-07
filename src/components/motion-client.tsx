"use client";

import { useEffect } from "react";

export function MotionClient() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    document.querySelectorAll<HTMLImageElement>(".cla-media-fade").forEach((img) => {
      const show = () => requestAnimationFrame(() => img.classList.add("is-shown"));
      if (img.complete && img.naturalWidth > 0) show();
      else img.addEventListener("load", show, { once: true });
    });

    const hero = document.querySelector(".cla-hero");
    if (hero) {
      const imgs = hero.querySelectorAll(".cla-hero__img");
      let done = 0;
      const ready = () => {
        done += 1;
        if (done >= imgs.length) hero.classList.add("cla-hero--ready");
      };
      if (imgs.length === 0) hero.classList.add("cla-hero--ready");
      imgs.forEach((img) => {
        const el = img as HTMLImageElement;
        if (el.complete && el.naturalWidth > 0) ready();
        else el.addEventListener("load", ready, { once: true });
      });
    }

    if (reduced) {
      document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

    const groups = document.querySelectorAll<HTMLElement>("[data-count-group]");
    groups.forEach((group) => {
      const ioCount = new IntersectionObserver(
        (entries) => {
          if (!entries[0]?.isIntersecting) return;
          ioCount.disconnect();
          const items = [...group.querySelectorAll<HTMLElement>(".cla-count-up")];
          items.forEach((el, i) => {
            window.setTimeout(() => animateCount(el), i * 700);
          });
        },
        { threshold: 0.15 },
      );
      ioCount.observe(group);
    });
  }, []);

  return null;
}

function animateCount(el: HTMLElement) {
  const target = Number.parseInt(el.dataset.countValue ?? "", 10);
  if (!Number.isFinite(target)) return;
  el.classList.add("cla-count-up--counting");
  const duration = 1500;
  const start = performance.now();
  el.textContent = "0";
  const tick = (now: number) => {
    const p = Math.min(1, (now - start) / duration);
    const eased = 1 - (1 - p) ** 3;
    el.textContent = String(Math.round(eased * target));
    if (p < 1) requestAnimationFrame(tick);
    else window.setTimeout(() => el.classList.remove("cla-count-up--counting"), 120);
  };
  requestAnimationFrame(tick);
}