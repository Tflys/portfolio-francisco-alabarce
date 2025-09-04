import { useMemo, useRef, useState } from "react";

type Level = 1 | 2 | 3 | 4;
type Category = "Backend" | "Frontend" | "DevOps" | "DB" | "Cloud";

type Skill = {
  name: string;
  level: Level;
  category: Category;
  gradientFrom: string;
  gradientTo: string;
  text: string;
  brand?: string;
};
const SKILLS: Skill[] = [
  { name: "Java", level: 2, category: "Backend", gradientFrom: "from-orange-500", gradientTo: "to-amber-400", text: "APIs robustas con Spring", brand: "java" },
  { name: "CSS", level: 4, category: "Frontend", gradientFrom: "from-blue-500", gradientTo: "to-indigo-400", text: "Estilos y layouts avanzados", brand: "css" },
  { name: "JavaScript", level: 2, category: "Frontend", gradientFrom: "from-yellow-500", gradientTo: "to-orange-400", text: "Interactividad y lógica", brand: "javascript" },
  { name: "Python", level: 2, category: "Backend", gradientFrom: "from-yellow-400", gradientTo: "to-yellow-500", text: "Automatización, IA, scripting", brand: "python" },
  { name: "PHP", level: 3, category: "Backend", gradientFrom: "from-indigo-500", gradientTo: "to-blue-400", text: "Servicios backend", brand: "php" },
  { name: "Spring", level: 2, category: "Backend", gradientFrom: "from-emerald-500", gradientTo: "to-lime-400", text: "Boot | Security | Data", brand: "spring" },
  { name: "Laravel", level: 3, category: "Backend", gradientFrom: "from-red-500", gradientTo: "to-rose-400", text: "REST, Eloquent, queues", brand: "laravel" },
  { name: "Django", level: 2, category: "Backend", gradientFrom: "from-green-600", gradientTo: "to-emerald-500", text: "Framework web en Python", brand: "django" },
  { name: "TypeScript", level: 1, category: "Frontend", gradientFrom: "from-sky-500", gradientTo: "to-cyan-400", text: "Tipos en front/back", brand: "ts" },
  { name: "React", level: 2, category: "Frontend", gradientFrom: "from-cyan-500", gradientTo: "to-teal-400", text: "Hooks y UIs escalables", brand: "react" },
  { name: "Node", level: 2, category: "Backend", gradientFrom: "from-green-600", gradientTo: "to-emerald-400", text: "APIs rápidas, tooling", brand: "node" },
  { name: "Docker", level: 4, category: "DevOps", gradientFrom: "from-sky-600", gradientTo: "to-blue-500", text: "Imágenes multi-stage", brand: "docker" },
  { name: "MySQL", level: 3, category: "DB", gradientFrom: "from-amber-500", gradientTo: "to-yellow-400", text: "Modelado y queries", brand: "mysql" },
  { name: "PostgreSQL", level: 3, category: "DB", gradientFrom: "from-indigo-500", gradientTo: "to-violet-500", text: "CTEs, índices, tipos", brand: "postgres" },
  { name: "Ansible", level: 1, category: "DevOps", gradientFrom: "from-emerald-500", gradientTo: "to-green-400", text: "Playbooks idempotentes", brand: "ansible" },
  { name: "AWX", level: 2, category: "DevOps", gradientFrom: "from-fuchsia-500", gradientTo: "to-pink-400", text: "Orquestación de jobs", brand: "awx" },
  { name: "Linux", level: 4, category: "DevOps", gradientFrom: "from-slate-500", gradientTo: "to-zinc-400", text: "Servicios y hardening", brand: "linux" },
  { name: "Salesforce", level: 1, category: "Cloud", gradientFrom: "from-sky-400", gradientTo: "to-sky-300", text: "Apex, Flows, Admin", brand: "salesforce" },
  
];

const CATEGORIES: (Category | "Todos")[] = ["Todos", "Backend", "Frontend", "DevOps", "DB", "Cloud"];

function levelLabel(level: Level) {
  return { 1: "Básico", 2: "Intermedio", 3: "Avanzado", 4: "Experto" }[level];
}
function levelWidth(level: Level) {
  return { 1: "25%", 2: "50%", 3: "75%", 4: "100%" }[level];
}

/* Logos simplificados (SVG inline) */
function Brand({ id }: { id: string }) {
  const cn = "w-4 h-4";
  switch (id) {
    case "python":
      return <svg viewBox="0 0 256 256" className={cn}><path fill="#3776AB" d="M128 24c-20 0-36 16-36 36v20h72V60c0-20-16-36-36-36z"/><path fill="#FFD43B" d="M92 112v84c0 20 16 36 36 36s36-16 36-36v-20H92z"/></svg>;
    case "django":
      return <svg viewBox="0 0 256 256" className={cn}><rect width="256" height="256" fill="#092E20"/><text x="128" y="160" textAnchor="middle" fontSize="96" fontWeight="700" fill="#fff">dj</text></svg>;
    case "salesforce":
      return <svg viewBox="0 0 256 256" className={cn}><g fill="#00A1E0"><circle cx="96" cy="120" r="44"/><circle cx="144" cy="104" r="36"/><circle cx="168" cy="136" r="40"/></g></svg>;
    case "java":
      return <svg viewBox="0 0 256 256" className={cn}><path fill="#007396" d="M130 36c27 24-28 33 7 58 21 16-12 29-12 29s45-6 35-31c-8-22-45-26-30-56z"/></svg>;
    case "spring":
      return <svg viewBox="0 0 256 256" className={cn}><path fill="#6DB33F" d="M230 91c-9-26-29-48-53-61C132-1 71 16 41 60 8 106 19 167 62 198c39 29 94 26 129-7 32-31 45-78 39-100z"/></svg>;
    case "php":
      return <svg viewBox="0 0 256 256" className={cn}><rect x="16" y="64" width="224" height="128" rx="16" fill="#777BB4"/><text x="128" y="148" textAnchor="middle" fontSize="72" fontFamily="monospace" fill="#fff">php</text></svg>;
    case "laravel":
      return <svg viewBox="0 0 256 256" className={cn}><path fill="#FF2D20" d="M16 64l64-16 64 16v64l-64 16-64-16V64zm128 16l64-16 32 8v64l-64 16-32-8V80z"/></svg>;
    case "ts":
      return <svg viewBox="0 0 256 256" className={cn}><rect width="256" height="256" rx="24" fill="#3178C6"/><text x="128" y="160" textAnchor="middle" fontSize="120" fontWeight="700" fill="#fff">TS</text></svg>;
    case "react":
      return <svg viewBox="0 0 256 256" className={cn}><circle cx="128" cy="128" r="16" fill="#61DAFB"/><g fill="none" stroke="#61DAFB" strokeWidth="12"><ellipse cx="128" cy="128" rx="100" ry="40" /><ellipse cx="128" cy="128" rx="40" ry="100" /><ellipse cx="128" cy="128" rx="100" ry="40" transform="rotate(60 128 128)"/></g></svg>;
    case "node":
      return <svg viewBox="0 0 256 256" className={cn}><path fill="#83CD29" d="M128 16l112 64v96l-112 64L16 176V80z"/><text x="128" y="155" textAnchor="middle" fontSize="96" fontWeight="700" fill="#fff">n</text></svg>;
    case "docker":
      return <svg viewBox="0 0 256 256" className={cn}><rect x="32" y="112" width="48" height="32" fill="#2496ED"/><rect x="84" y="112" width="48" height="32" fill="#2496ED"/><rect x="136" y="112" width="48" height="32" fill="#2496ED"/></svg>;
    case "mysql":
      return <svg viewBox="0 0 256 256" className={cn}><ellipse cx="128" cy="72" rx="96" ry="36" fill="none" stroke="#00618A" strokeWidth="12"/></svg>;
    case "postgres":
      return <svg viewBox="0 0 256 256" className={cn}><circle cx="128" cy="88" r="40" fill="none" stroke="#336791" strokeWidth="12"/></svg>;
    case "ansible":
      return <svg viewBox="0 0 256 256" className={cn}><circle cx="128" cy="128" r="112" fill="none" stroke="#EE0000" strokeWidth="12"/><path d="M96 176l32-72 32 72" fill="none" stroke="#EE0000" strokeWidth="12"/></svg>;
    case "awx":
      return <svg viewBox="0 0 256 256" className={cn}><path d="M48 208L128 48l80 160" fill="none" stroke="#10B981" strokeWidth="14"/></svg>;
    case "linux":
      return <svg viewBox="0 0 256 256" className={cn}><circle cx="128" cy="84" r="36" fill="none" stroke="#000" strokeWidth="10"/></svg>;
    default:
      return <span className={cn}></span>;
  }
}

function TechPill({ skill }: { skill: Skill }) {
  const ref = useRef<HTMLDivElement | null>(null);

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    const rx = (py - 0.5) * -8;
    const ry = (px - 0.5) * 8;
    el.style.setProperty("--rx", `${rx}deg`);
    el.style.setProperty("--ry", `${ry}deg`);
    el.style.setProperty("--mx", `${px * 100}%`);
    el.style.setProperty("--my", `${py * 100}%`);
  };
  const onLeave = () => {
    const el = ref.current;
    if (el) {
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
    }
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`group relative rounded-2xl p-[1px] bg-gradient-to-r ${skill.gradientFrom} ${skill.gradientTo}`}
      style={{ transform: "perspective(800px) rotateX(var(--rx,0)) rotateY(var(--ry,0))" }}
      role="listitem"
    >
      {/* glow del borde */}
      <div className="absolute inset-0 -z-10 blur-[10px] opacity-40 group-hover:opacity-70 transition-opacity bg-gradient-to-r from-transparent via-white/40 to-transparent rounded-2xl" />
      <div className="relative rounded-2xl px-3 py-3 bg-white/20 dark:bg-white/10 backdrop-blur-md border border-white/25 shadow-sm hover:shadow-lg overflow-visible">
        {/* sheen */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"
          style={{
            background:
              "radial-gradient(400px 160px at var(--mx,50%) var(--my,0%), rgba(255,255,255,0.25), rgba(255,255,255,0) 60%)",
            mixBlendMode: "soft-light",
          }}
        />
        <div className="flex items-center gap-2">
          <span className="shrink-0">{skill.brand && <Brand id={skill.brand} />}</span>

          {/* Nombre siempre BLANCO */}
          <span className="text-xs md:text-sm font-medium relative text-white">
            {skill.name}
            {/* Tooltip oscuro con texto blanco */}
            <span
              className="pointer-events-none absolute left-1/2 top-full z-[60] hidden -translate-x-1/2 whitespace-nowrap rounded-md border border-white/20 bg-black/80 px-2 py-1 text-[11px] text-white shadow-xl group-hover:block mt-2"
              role="tooltip"
            >
              {skill.text}
            </span>
          </span>

          {/* Nivel en blanco */}
          <span className="ml-auto inline-flex items-center gap-1">
            <span className="text-[10px] text-white">{levelLabel(skill.level)}</span>
            <span className="relative h-1.5 w-16 rounded-full bg-white/30 overflow-hidden">
              <span
                className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-emerald-300 to-emerald-500 transition-[width] duration-500 ease-out"
                style={{ width: levelWidth(skill.level) }}
              />
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}

export default function Skills() {
  const [active, setActive] = useState<Category | "Todos">("Todos");
  const filtered = useMemo(() => (active === "Todos" ? SKILLS : SKILLS.filter((s) => s.category === active)), [active]);

  return (
    <section id="skills" className="relative mx-auto max-w-6xl px-4 py-16 overflow-visible">
      <h2 className="text-2xl md:text-3xl font-bold text-black">Stack & herramientas</h2>
      <p className="mt-2 text-black/80">Tecnologías aplicadas en proyectos reales.</p>

      {/* Filtros */}
      <div className="mt-6 flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => {
          const isActive = active === cat;
          return (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={[
                "rounded-full border px-4 py-1.5 text-sm transition-all",
                "focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/60",
                isActive
                  ? "bg-emerald-600 text-white border-emerald-700 shadow hover:bg-emerald-500"
                  : "bg-black/10 text-black border-white/20 hover:bg-white/20",
              ].join(" ")}
              aria-pressed={isActive}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Grid */}
      <div
        className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
        role="list"
        aria-label="Listado de habilidades"
      >
        {filtered.map((skill) => (
          <TechPill key={skill.name} skill={skill} />
        ))}
      </div>
    </section>
  );
}
