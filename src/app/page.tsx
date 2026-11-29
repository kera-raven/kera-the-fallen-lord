"use client";
import dynamic from "next/dynamic";
const Game = dynamic(() => import("@/components/Game"), { ssr: false, loading: () => <div className="rune grid h-screen place-items-center text-steel">Kindling the fire…</div> });
export default function Page() { return <Game />; }
