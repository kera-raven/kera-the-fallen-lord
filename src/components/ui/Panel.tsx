"use client";
import { useState } from "react";
import { profile, attributes, skills, quests, inventory, lore, contact, SectionId } from "@/data/portfolio";

export default function Panel({ id, onClose }: { id: SectionId; onClose: () => void }) {
  const [skill, setSkill] = useState(skills[0].id); const [lv, setLv] = useState<Record<string, number>>({}); const [quest, setQuest] = useState(quests[0].id);
  const sk = skills.find((s) => s.id === skill)!, q = quests.find((x) => x.id === quest)!;
  const body = {
    status: <div className="grid gap-6 md:grid-cols-2"><div><h2 className="rune text-3xl text-steel">{profile.name}</h2><p className="rune text-blood">{profile.title}</p>
      <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">{[["Class", profile.cls], ["Armor", profile.armor], ["Weapon", profile.weapon], ["Allegiance", profile.allegiance]].map(([a, b]) => <><dt className="text-steel/60">{a}</dt><dd>{b}</dd></>)}</dl>
      <p className="mt-4">{profile.intro}</p>{[...profile.education, ...profile.experience].map((e) => <p key={e} className="text-sm text-steel/70">{e}</p>)}<p className="mt-4 italic text-steel/60">“{profile.quote}”</p></div>
      <div><h3 className="rune mb-3 text-steel">Attributes <span className="text-xs text-blood">(placeholder values)</span></h3>{attributes.map((a) => <div key={a.name} className="mb-3"><div className="flex justify-between text-sm"><span>{a.name}</span><span>{a.value == null ? "Lv. --" : `Lv. ${a.value}`}</span></div><div className="h-1 bg-white/10"><div className="h-1 bg-blood" style={{ width: `${(a.value ?? 0) * 10}%` }} /></div></div>)}</div></div>,
    skills: <div className="grid gap-6 md:grid-cols-2"><div className="flex flex-wrap content-start gap-3">{skills.map((s) => <button key={s.id} onClick={() => setSkill(s.id)} className={`rune h-20 w-24 border text-xs ${skill === s.id ? "border-blood bg-blood/20" : "border-white/15"}`}>{s.name}</button>)}</div>
      <div><h3 className="rune text-xl text-steel">{sk.name}</h3><p className="text-sm text-blood">{sk.type} Skill{sk.requires && ` · requires ${skills.find((s) => s.id === sk.requires)!.name}`}</p><p className="my-3">{sk.desc}</p><p className="text-sm">Current Level: {lv[sk.id] ?? sk.level}/{sk.max} <em className="text-blood">(placeholder)</em></p>
      <button className="rune mt-3 border border-blood px-4 py-2 hover:bg-blood/20" onClick={() => setLv({ ...lv, [sk.id]: Math.min(sk.max, (lv[sk.id] ?? sk.level) + 1) })}>Unlock Next Level</button></div></div>,
    quests: <div className="grid gap-6 md:grid-cols-[1fr_2fr]"><div>{quests.map((x) => <button key={x.id} onClick={() => setQuest(x.id)} className={`mb-1 flex w-full justify-between border-l-2 px-3 py-2 text-left ${quest === x.id ? "border-blood bg-blood/15" : "border-transparent"}`}><span>{x.title}</span><span className="text-xs text-steel/60">{x.status}</span></button>)}</div>
      <div><h3 className="rune text-xl text-steel">{q.title}</h3><p className="text-sm text-blood">{q.status}</p><p className="my-2">{q.summary}</p><p className="text-steel/80">{q.details}</p>{q.rewards.length > 0 && <><p className="mt-3 text-sm text-blood">Rewards</p><ul className="list-disc pl-5 text-sm">{q.rewards.map((r) => <li key={r}>{r}</li>)}</ul></>}</div></div>,
    inventory: <div className="grid gap-6 md:grid-cols-3">{inventory.map((g) => <div key={g.group}><h3 className="rune mb-2 text-steel">{g.group}</h3>{g.items.map((i) => <div key={i} className="mb-1 border border-white/10 px-3 py-2 text-sm">{i}</div>)}</div>)}</div>,
    lore: <div className="max-w-xl"><h2 className="rune mb-3 text-2xl text-steel">{lore.title}</h2><p>{lore.text}</p></div>,
    contact: <ContactBody />,
  } as Record<SectionId, React.ReactNode>;
  const title = { status: "Character Status", skills: "Skill Tree", quests: "Quest Journal", inventory: "Inventory", lore: "Lore", contact: "Summon the Player" }[id];
  return <div className="absolute inset-0 z-20 grid place-items-center bg-black/60 p-3" role="dialog" aria-label={title}><div className="panel max-h-[88vh] w-full max-w-4xl overflow-auto p-6"><div className="mb-5 flex items-center justify-between border-b border-white/10 pb-3"><h1 className="rune text-sm text-blood">{title}</h1><button onClick={onClose} className="rune text-sm text-steel hover:text-white">Back (Esc)</button></div>{body[id]}</div></div>;
}
function ContactBody() {
  const [sent, setSent] = useState(false);
  return <div className="grid gap-6 md:grid-cols-2"><form onSubmit={(e) => { e.preventDefault(); const f = new FormData(e.currentTarget); location.href = `mailto:${contact.email}?subject=${encodeURIComponent(String(f.get("name")))}&body=${encodeURIComponent(String(f.get("msg")))}`; setSent(true); }} className="grid gap-3">
    <input name="name" required placeholder="Your name" className="border border-white/15 bg-black/40 p-2" /><textarea name="msg" required rows={4} placeholder="Message" className="border border-white/15 bg-black/40 p-2" />
    <button className="rune border border-blood px-4 py-2 hover:bg-blood/20">Send message</button>{sent && <p className="text-sm text-steel/70">Your mail app should have opened. No backend is connected yet.</p>}</form>
    <div className="grid content-start gap-2"><a href={`mailto:${contact.email}`} className="hover:text-white">{contact.email}</a>{contact.links.map((l) => <a key={l.label} href={l.url} className="hover:text-white">{l.label}</a>)}<a href={contact.cvUrl} download className="rune mt-2 border border-steel/40 px-4 py-2 text-center">Download CV</a></div></div>;
}
