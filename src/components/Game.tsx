"use client";
import { useCallback, useEffect, useState } from "react";
import World, { input } from "./world/World";
import Panel from "./ui/Panel";
import { profile, sections, SectionId } from "@/data/portfolio";

export default function Game() {
  const [near, setNear] = useState<SectionId | null>(null), [open, setOpen] = useState<SectionId | null>(null), [menu, setMenu] = useState(false), [ready, setReady] = useState(false), [low, setLow] = useState(false), [touch, setTouch] = useState(false);
  useEffect(() => { setTouch(matchMedia("(pointer:coarse)").matches); setLow(matchMedia("(prefers-reduced-motion:reduce)").matches || (navigator.hardwareConcurrency ?? 8) <= 2); const t = setTimeout(() => setReady(true), 900); return () => clearTimeout(t); }, []);
  const stopped = !!open || menu;
  useEffect(() => { input.paused = stopped; }, [stopped]);
  const nearRef = useCallback((n: SectionId | null) => setNear(n), []);
  useEffect(() => {
    const kd = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      if (k === "escape") { if (open) setOpen(null); else setMenu((m) => !m); return; }
      if (k === "e" && near && !open) { setOpen(near); setMenu(false); }
      input.keys[k] = true;
    };
    const ku = (e: KeyboardEvent) => { input.keys[e.key.toLowerCase()] = false; };
    let drag = false;
    const pd = (e: PointerEvent) => { if ((e.target as HTMLElement).tagName === "CANVAS") drag = true; };
    const pm = (e: PointerEvent) => { if (!drag || input.paused) return; input.yaw -= e.movementX * 0.005; input.pitch = Math.max(0.05, Math.min(1.1, input.pitch + e.movementY * 0.004)); };
    const pu = () => (drag = false);
    addEventListener("keydown", kd); addEventListener("keyup", ku); addEventListener("pointerdown", pd); addEventListener("pointermove", pm); addEventListener("pointerup", pu);
    return () => { removeEventListener("keydown", kd); removeEventListener("keyup", ku); removeEventListener("pointerdown", pd); removeEventListener("pointermove", pm); removeEventListener("pointerup", pu); };
  }, [near, open]);
  const pad = (k: string, label: string) => <button aria-label={label} className="h-12 w-12 border border-white/20 bg-black/50 text-steel" onPointerDown={() => (input.keys[k] = true)} onPointerUp={() => (input.keys[k] = false)} onPointerLeave={() => (input.keys[k] = false)}>{label}</button>;
  return (
    <main className="relative h-screen w-screen select-none">
      <World onNear={nearRef} low={low} />
      <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(ellipse at center,transparent 45%,rgba(0,0,0,.7))" }} />
      <header className="absolute left-4 top-4 z-10"><p className="rune text-2xl text-steel">{profile.name}</p><p className="rune text-xs text-blood">{profile.title} · Lv. {profile.level}</p>
        <div className="mt-2 h-1.5 w-48 bg-white/10"><div className="h-1.5 w-full bg-blood" /></div></header>
      <button onClick={() => setMenu((m) => !m)} className="rune absolute right-4 top-4 z-10 border border-white/20 bg-black/50 px-3 py-1 text-sm text-steel">Menu</button>
      {near && !stopped && <button onClick={() => setOpen(near)} className="rune absolute bottom-24 left-1/2 z-10 -translate-x-1/2 border border-blood bg-black/70 px-5 py-2 text-steel">[E] {sections.find((s) => s.id === near)!.label}</button>}
      {!touch && <p className="absolute bottom-4 left-4 z-10 text-xs text-steel/60">WASD move · Shift run · Drag mouse look · E interact · Esc menu</p>}
      {touch && <div className="absolute bottom-6 left-4 z-10 grid grid-cols-3 gap-1"><span />{pad("w", "▲")}<span />{pad("a", "◀")}{pad("s", "▼")}{pad("d", "▶")}</div>}
      {menu && <nav className="panel absolute inset-0 z-20 m-auto h-fit w-72 p-6" aria-label="Game menu"><h2 className="rune mb-4 text-center text-xl text-steel">{profile.name}</h2>
        {sections.map((s) => <button key={s.id} onClick={() => { setOpen(s.id); setMenu(false); }} className="rune block w-full px-3 py-2 text-left text-sm hover:bg-blood/20">{s.label}</button>)}
        <button onClick={() => setMenu(false)} className="rune mt-3 block w-full px-3 py-2 text-left text-sm text-steel/60">Return to the world</button></nav>}
      {open && <Panel id={open} onClose={() => setOpen(null)} />}
      <div className={`rune pointer-events-none absolute inset-0 z-30 grid place-items-center bg-black text-steel transition-opacity duration-700 ${ready ? "opacity-0" : "opacity-100"}`}>Kindling the fire…</div>
    </main>
  );
}
