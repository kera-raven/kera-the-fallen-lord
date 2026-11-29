// EDIT ME: all portfolio content lives here. Everything marked PLACEHOLDER is not real data.
export const profile = {
  name: "KERA", title: "The Fallen Lord", cls: "Fallen Sovereign", armor: "Medium", weapon: "Longsword & Shield",
  allegiance: "None", level: 1, quote: "A fallen crown does not erase its king.",
  intro: "PLACEHOLDER: Write your short professional introduction here.",
  education: ["PLACEHOLDER: Degree, institution, years"], experience: ["PLACEHOLDER: Role, company, years"],
};
export const attributes = [
  { name: "Creativity", value: null }, { name: "Problem Solving", value: null }, { name: "Communication", value: null },
  { name: "Technical Skills", value: null }, { name: "Leadership", value: null }, { name: "Discipline", value: null },
]; // value: number 0-10 once real; null shows "Lv. --"
export const skills = [
  { id: "strategic", name: "Strategic Mind", type: "Passive", desc: "PLACEHOLDER: describe this skill honestly.", level: 0, max: 5, requires: null as string | null },
  { id: "craft", name: "Craft", type: "Active", desc: "PLACEHOLDER: describe this skill honestly.", level: 0, max: 5, requires: "strategic" },
  { id: "build", name: "Engineering", type: "Active", desc: "PLACEHOLDER: describe this skill honestly.", level: 0, max: 5, requires: "strategic" },
  { id: "lead", name: "Leadership", type: "Passive", desc: "PLACEHOLDER: describe this skill honestly.", level: 0, max: 5, requires: "craft" },
];
export const quests = [
  { id: "q1", title: "PLACEHOLDER Quest I", status: "Completed", summary: "Short project summary.", details: "PLACEHOLDER: Full case study — problem, role, process, result.", rewards: ["Outcome A", "Outcome B"] },
  { id: "q2", title: "PLACEHOLDER Quest II", status: "In Progress", summary: "Short project summary.", details: "PLACEHOLDER: Full case study.", rewards: ["Outcome A"] },
  { id: "q3", title: "PLACEHOLDER Quest III", status: "Not Started", summary: "Short project summary.", details: "PLACEHOLDER: Full case study.", rewards: [] },
];
export const inventory = [
  { group: "Tools", items: ["PLACEHOLDER Tool 1", "PLACEHOLDER Tool 2"] },
  { group: "Technologies", items: ["PLACEHOLDER Tech 1", "PLACEHOLDER Tech 2"] },
  { group: "Certifications", items: ["PLACEHOLDER Certification"] },
];
export const lore = { title: "The Journey", text: "PLACEHOLDER: Your background, journey and goals, told in your own words." };
export const contact = { email: "you@example.com", cvUrl: "/cv.pdf", links: [{ label: "LinkedIn", url: "#" }, { label: "GitHub", url: "#" }, { label: "YouTube", url: "#" }] };
export type SectionId = "status" | "skills" | "quests" | "inventory" | "lore" | "contact";
export const sections: { id: SectionId; label: string; pos: [number, number] }[] = [
  { id: "status", label: "Character Status", pos: [-14, -6] }, { id: "skills", label: "Skill Tree", pos: [-14, 6] },
  { id: "quests", label: "Quest Journal", pos: [0, -16] }, { id: "inventory", label: "Inventory", pos: [14, -6] },
  { id: "lore", label: "Lore", pos: [14, 6] }, { id: "contact", label: "Summon the Player", pos: [0, 16] },
];
