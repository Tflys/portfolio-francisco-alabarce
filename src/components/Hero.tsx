// src/components/Hero.tsx
import { ArrowRight, Sparkles } from "lucide-react";
import { motion, useAnimationFrame } from "framer-motion";
import { useRef } from "react";
import { FaJava } from "react-icons/fa";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-emerald-50 via-white to-emerald-100" />

      <div className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <div className="grid items-center gap-12 md:grid-cols-2">
          {/* Texto */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-emerald-50/80 px-3 py-1 text-xs text-emerald-700 backdrop-blur"
            >
              <Sparkles size={14} />
              Disponible para remoto / híbrido
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.05 }}
              className="mt-4 text-4xl font-extrabold leading-tight tracking-tight md:text-5xl"
            >
              Desarrollador Web ·{" "}
              <span className="text-emerald-700">Java · PHP · DevOps</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
              className="mt-4 max-w-prose text-neutral-700"
            >
              Construyo soluciones limpias y escalables con foco en DX y
              automatización. Experiencia en Kyndryl, AWX/Ansible y SaaS
              multi-tenant (Java 21 · Spring Boot · Docker · PostgreSQL).
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
              className="mt-5 flex flex-wrap gap-2"
              aria-label="Tecnologías clave"
            >
              {["Java","Spring","PHP","Laravel","TypeScript","React","Docker","PostgreSQL","Ansible","AWX"].map((t) => (
                <span key={t} className="rounded-full border border-black/10 bg-white/80 px-3 py-1 text-xs font-medium text-neutral-800 shadow-sm backdrop-blur">
                  {t}
                </span>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
              className="mt-6 flex flex-wrap gap-3"
            >
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 font-semibold text-white shadow-md transition hover:bg-emerald-700 active:translate-y-[1px]"
              >
                Ver proyectos <ArrowRight size={18} />
              </a>
              <a
                href="https://tflys.github.io/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-black/10 px-4 py-2 font-semibold text-neutral-900 transition hover:bg-black/5"
              >
                Ver CV
              </a>
            </motion.div>
          </div>

          {/* Avatar dev + órbita sin giro en los iconos */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
            className="relative flex items-center justify-center"
          >
            <div className="relative w-48 h-48 rounded-full border-4 border-emerald-500 overflow-hidden shadow-lg">
              <img
                src="https://tflys.github.io/foto.png"
                alt="Foto de perfil"
                className="object-contain w-full h-full
                  [mask-image:radial-gradient(circle,black_85%,transparent_100%)]
                  [-webkit-mask-image:radial-gradient(circle,black_85%,transparent_100%)]"
              />
              <div className="pointer-events-none absolute inset-0 -z-10 rounded-full blur-3xl opacity-30 bg-emerald-300/40" />
            </div>
            <OrbitLogos />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ===== Avatar: monigote programando (SVG inline) ===== */
// function DeveloperAvatarSVG({ size = 180 }: { size?: number }) {
//   const gradId = "devGrad";
//   return (
//     <svg
//       width={size}
//       height={size}
//       viewBox="0 0 220 220"
//       role="img"
//       aria-label="Programador frente al portátil"
//       className="drop-shadow-xl"
//     >
//       <defs>
//         <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
//           <stop offset="0%" stopColor="#10B981" />
//           <stop offset="100%" stopColor="#065F46" />
//         </linearGradient>
//         <filter id="softShadow" x="-50%" y="-50%" width="200%" height="200%">
//           <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#10b981" floodOpacity="0.35" />
//         </filter>
//       </defs>

//       {/* Fondo circular */}
//       <circle cx="110" cy="110" r="98" fill={`url(#${gradId})`} filter="url(#softShadow)" />
//       <circle cx="110" cy="110" r="96" fill="none" stroke="white" strokeOpacity="0.25" strokeWidth="2" />

//       {/* Cabeza */}
//       <circle cx="110" cy="90" r="24" fill="#F8D7C0" />
//       {/* Pelo */}
//       <path d="M90 88c2-18 40-22 42 0-10-8-28-8-42 0z" fill="#1F2937" />
//       {/* Cuerpo */}
//       <rect x="84" y="116" width="52" height="40" rx="10" fill="#ffffff" fillOpacity="0.9" />
//       {/* Portátil */}
//       <rect x="70" y="142" width="80" height="44" rx="8" fill="#111827" />
//       <circle cx="110" cy="164" r="5" fill="#10B981" />
//       {/* Brazos */}
//       <rect x="66" y="126" width="22" height="10" rx="5" fill="#F8D7C0" />
//       <rect x="132" y="126" width="22" height="10" rx="5" fill="#F8D7C0" />
//       {/* Manos */}
//       <circle cx="80" cy="156" r="6" fill="#F8D7C0" />
//       <circle cx="140" cy="156" r="6" fill="#F8D7C0" />
//       {/* “Código” en pantalla */}
//       <rect x="84" y="148" width="52" height="3" fill="#10B981" opacity="0.8" />
//       <rect x="84" y="155" width="36" height="3" fill="#34D399" opacity="0.7" />
//       <rect x="84" y="162" width="44" height="3" fill="#A7F3D0" opacity="0.6" />
//     </svg>
//   );
// }

/* ===== Órbita de logos SIN giro propio de los iconos ===== */
function OrbitLogos() {
  // Ajustes comunes
  const radius = 120;                 // radio de la órbita en px
  const speedDegPerSec = 12;          // velocidad angular en grados/seg
  

  return (
    <div
      className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2"
      aria-hidden="true"
    >
      {/* Aro visual */}
      <div className="pointer-events-none absolute inset-0 rounded-full border border-emerald-200/60" />

      {/* Nodos: cada uno se mueve por su cuenta */}
      <OrbitNode
        label="Java"
        startDeg={-90}
        radius={radius}
        speed={speedDegPerSec}
        size={44}
      >
        {/* Fallback local robusto para Java */}
        <FaJava aria-label="Java" title="Java" size={44} style={{ color: "#ED8B00" }} />
      </OrbitNode>

      <OrbitNode label="Spring Boot" startDeg={-30} radius={radius} speed={speedDegPerSec} size={40}>
        <CdnBrand slug="springboot" hex="6DB33F" alt="Spring Boot" size={40} />
      </OrbitNode>

      <OrbitNode label="React" startDeg={210} radius={radius} speed={speedDegPerSec} size={44}>
        <CdnBrand slug="react" hex="61DAFB" alt="React" size={44} />
      </OrbitNode>

      <OrbitNode label="Docker" startDeg={180} radius={radius} speed={speedDegPerSec} size={44}>
        <CdnBrand slug="docker" hex="2496ED" alt="Docker" size={44} />
      </OrbitNode>

      <OrbitNode label="PostgreSQL" startDeg={140} radius={radius} speed={speedDegPerSec} size={36}>
        <CdnBrand slug="postgresql" hex="4169E1" alt="PostgreSQL" size={36} />
      </OrbitNode>

      <OrbitNode label="PHP" startDeg={60} radius={radius} speed={speedDegPerSec} size={38}>
        <CdnBrand slug="php" hex="777BB4" alt="PHP" size={38} />
      </OrbitNode>

      <OrbitNode label="Salesforce" startDeg={15} radius={radius} speed={speedDegPerSec} size={36}>
        <CdnBrand slug="salesforce" hex="00A1E0" alt="Salesforce" size={36} />
      </OrbitNode>

      <OrbitNode label="TypeScript" startDeg={260} radius={radius} speed={speedDegPerSec} size={36}>
        <CdnBrand slug="typescript" hex="3178C6" alt="TypeScript" size={36} />
      </OrbitNode>

      <OrbitNode label="Laravel" startDeg={315} radius={radius} speed={speedDegPerSec} size={36}>
        <CdnBrand slug="laravel" hex="FF2D20" alt="Laravel" size={36} />
      </OrbitNode>
    </div>
  );
}

/** Nodo orbital: anima posición sin girar el contenido */
function OrbitNode({
  children,
  label,
  startDeg = 0,
  radius,
  speed,
  size = 40,
}: {
  children: React.ReactNode;
  label: string;
  startDeg?: number;
  radius: number;
  speed: number; // grados/seg
  size?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useAnimationFrame((t) => {
    // t en ms → grados recorridos
    const theta = ((t / 1000) * speed + startDeg) % 360;
    // Mantener icono "de pie": rotate(theta) translate(r) rotate(-theta)
    const transform = `translate(-50%, -50%) rotate(${theta}deg) translate(${radius}px) rotate(${-theta}deg)`;
    if (ref.current) ref.current.style.transform = transform;
  });

  return (
    <div
      ref={ref}
      className="absolute left-1/2 top-1/2 drop-shadow-sm will-change-transform"
      style={{ width: size, height: size }}
      title={label}
      aria-label={label}
    >
      <div className="rounded-md bg-white/90 p-1.5 shadow-sm backdrop-blur flex items-center justify-center w-full h-full">
        {children}
      </div>
    </div>
  );
}

/** Icono de marca desde CDN con fallback (sin necesidad de libs extra) */
function CdnBrand({
  slug, hex, alt, size = 40,
}: { slug: string; hex: string; alt: string; size?: number }) {
  const src = `https://cdn.simpleicons.org/${slug}/${hex}`;
  return (
    <img
      src={src}
      alt={alt}
      width={size}
      height={size}
      referrerPolicy="no-referrer"
      decoding="async"
      onError={(e) => {
        const fallback = `https://cdn.simpleicons.org/${slug}`;
        if (e.currentTarget.src !== fallback) e.currentTarget.src = fallback;
      }}
      style={{ width: size, height: size }}
    />
  );
}
