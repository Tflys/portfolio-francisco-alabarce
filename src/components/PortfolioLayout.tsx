// PortfolioLayout.tsx
import { motion } from "framer-motion";
import {
  Mail, Linkedin, Github, Download, MapPin, Car, Plane, Train,
  Briefcase, Award, Languages, ExternalLink, CheckCircle2,
} from "lucide-react";

/** Animaciones */
const fadeIn = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut", delay: i * 0.06 },
  }),
};

/** Secciones con títulos */
function Section({ id, title, subtitle, children }: { id: string; title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-4 py-20">
      <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "0px 0px -100px 0px" }}>
        <motion.h2 variants={fadeIn as any} className="text-2xl md:text-3xl font-bold tracking-tight text-neutral-900">
          {title}
        </motion.h2>
        {subtitle && (
          <motion.p variants={fadeIn as any} className="mt-2 text-neutral-700 max-w-3xl">
            {subtitle}
          </motion.p>
        )}
        <motion.div variants={fadeIn as any} className="mt-8">
          {children}
        </motion.div>
      </motion.div>
    </section>
  );
}

/** Pill */
function Pill({ icon: Icon, children }: { icon: any; children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/70 backdrop-blur px-3 py-1 text-xs font-medium shadow-sm">
      <Icon className="h-3.5 w-3.5" />
      {children}
    </span>
  );
}

/** Card */
function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="group rounded-2xl border border-black/10 bg-white/80 backdrop-blur shadow-sm hover:shadow-lg transition-all duration-300 p-5">
      {children}
    </div>
  );
}

export default function PortfolioLayout() {
  return (
    <main className="[--ring:theme(colors.emerald.500)]">
      
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-black/5">
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-50 via-white to-white" />
        <div className="relative mx-auto max-w-6xl px-4 py-20 grid md:grid-cols-2 gap-12 items-center">

          {/* Texto principal */}
          <motion.div initial="hidden" animate="show" variants={fadeIn as any}>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-emerald-600 to-blue-600">
              Francisco Alabarce
            </h1>
            <p className="mt-4 text-neutral-700 text-base md:text-lg max-w-xl">
              ¡Hola! Soy un <strong>Desarrollador Full‑Stack</strong> especializado en <strong>soluciones web</strong> y <strong>automatización</strong>. 
              Mi enfoque está en tecnologías como Java, Spring, React, Ansible y Docker, con el objetivo de generar un impacto tangible y duradero. 
              Me apasiona estar en <strong>continuo aprendizaje</strong> y adquirir <strong>nuevas habilidades</strong> para mantenerme actualizado y mejorar constantemente.
            </p>
            
            <div className="mt-5 flex flex-wrap gap-2">
              <Pill icon={MapPin}>Granada (Costa Tropical)</Pill>
              <Pill icon={Car}>Coche propio</Pill>
              <Pill icon={Plane}>Aeropuertos cercanos</Pill>
              <Pill icon={Train}>AVE cercano</Pill>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a href="https://tflys.github.io/" target="_blank" rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 text-white px-4 py-2 font-medium shadow-sm hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-[--ring]">
                <Download className="h-4 w-4" /> Ver CV
              </a>
              <a href="mailto:franalabarce@gmail.com"
                className="inline-flex items-center gap-2 rounded-xl border border-black/10 bg-white px-4 py-2 font-medium hover:bg-emerald-50">
                <Mail className="h-4 w-4" /> Contactar
              </a>
              
              <a href="https://github.com/Tflys" target="_blank" rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-black/10 bg-white px-4 py-2 font-medium hover:bg-neutral-50">
                <Github className="h-4 w-4" /> GitHub
              </a>
            </div>
          </motion.div>

          {/* Avatar */}
          <motion.div variants={fadeIn as any} className="md:justify-self-end">
              <div
                className="relative w-48 h-48 md:w-64 md:h-64 lg:w-72 lg:h-72 mx-auto 
                          rounded-full border-4 border-emerald-500 overflow-hidden shadow-lg
                          transition-all duration-500 hover:scale-105 hover:border-emerald-400">
                <img 
                  src="https://tflys.github.io/foto.png"
                  alt="Foto de perfil"
                  className="object-contain w-full h-full transition-transform duration-500 hover:scale-110
                    [mask-image:radial-gradient(circle,black_85%,transparent_100%)]
                    [-webkit-mask-image:radial-gradient(circle,black_85%,transparent_100%)]"
                />
              </div>
            </motion.div>


        </div>
      </section>

      {/* ABOUT */}
      <Section id="about" title="Sobre mí"
        subtitle="Me enfoco en crear software mantenible y orientado a resultados: APIs limpias, UIs claras y automatizaciones seguras.">
        <div className="grid md:grid-cols-3 gap-6">
          <Card><p><strong>Objetivo:</strong> rol Full‑Stack/Backend remoto o híbrido.</p></Card>
          <Card><p><strong>Ubicación:</strong> Granada, movilidad propia, conexiones aeropuerto/tren.</p></Card>
          <Card><p><strong>Intereses:</strong> Salesforce Apex, DevOps con Ansible, React, Spring, Laravel.</p></Card>
        </div>
      </Section>

      {/* SKILLS */}
      <Section id="skills" title="Stack tecnológico" subtitle="Organizado por categoría.">
        <div className="grid md:grid-cols-4 gap-4">
          {[
            {cat:"Frontend", tech:["TypeScript","React","Vite","Tailwind","Chart.js"]},
            {cat:"Backend", tech:["Java","Spring Boot","PHP","Laravel","Node.js","Apex"]},
            {cat:"DevOps", tech:["Docker","Ansible","AWX","Linux","WSL"]},
            {cat:"Datos", tech:["MySQL","PostgreSQL","MariaDB","SQL"]},
          ].map((c)=>(
            <Card key={c.cat}>
              <h3 className="font-semibold mb-3">{c.cat}</h3>
              <ul className="flex flex-wrap gap-2 text-xs">
                {c.tech.map((t)=>(<span key={t} className="rounded-full bg-neutral-900 text-white px-3 py-1">{t}</span>))}
              </ul>
            </Card>
          ))}
        </div>
      </Section>

      {/* PROYECTOS */}
      <Section id="projects" title="Proyectos destacados" subtitle="Código limpio y casos reales.">
        <div className="grid md:grid-cols-3 gap-6">
          {[{
            title:"Parte‑Fácil SaaS",desc:"Gestión de partes multi‑tenant con roles y exportación.",href:"#"},
            {title:"Auditoría Avanzada",desc:"KPIs con dashboards y filtros dinámicos.",href:"#"},
            {title:"Automatización AWX/Ansible",desc:"Pipelines y orquestación de inventario.",href:"#"},
          ].map(p=>(
            <motion.a key={p.title} variants={fadeIn as any} initial="hidden" whileInView="show" viewport={{ once: true }}
              href={p.href}
              className="group block rounded-2xl border border-black/10 bg-white/80 backdrop-blur p-5 shadow-sm hover:shadow-md transition-all">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-semibold group-hover:underline">{p.title}</h3>
                  <p className="mt-1 text-sm text-neutral-700">{p.desc}</p>
                </div>
                <ExternalLink className="h-4 w-4 text-neutral-400 group-hover:text-neutral-600" />
              </div>
            </motion.a>
          ))}
        </div>
      </Section>

      {/* LOGROS */}
      <Section id="achievements" title="Logros & certificaciones">
        <div className="grid md:grid-cols-2 gap-6">
          <Card><Award className="h-5 w-5"/><p><strong>Trailhead Salesforce:</strong> 8400 pts.</p></Card>
          <Card><Briefcase className="h-5 w-5"/><p><strong>Kyndryl:</strong> prácticas de automatización AWX.</p></Card>
          <Card><Languages className="h-5 w-5"/><p><strong>Idiomas:</strong> Español nativo, Inglés B2.</p></Card>
          <Card><CheckCircle2 className="h-5 w-5 text-emerald-600"/><p><strong>Buenas prácticas:</strong> Clean Code, CI/CD con Docker.</p></Card>
        </div>
      </Section>

      {/* TESTIMONIOS */}
      <Section id="testimonials" title="Testimonios">
        <div className="grid md:grid-cols-3 gap-6">
          {["Propone mejoras y entrega rápido.","Documenta entornos reproducibles.","Foco en valor real al cliente."].map((t,i)=>(
            <Card key={i}><p className="text-sm">“{t}”</p><p className="mt-2 text-xs text-neutral-500">— Referencia</p></Card>
          ))}
        </div>
      </Section>

      {/* BLOG */}
      <Section id="blog" title="Artículos" subtitle="Explicaciones técnicas claras.">
        <div className="grid md:grid-cols-3 gap-6">
          {[{title:"De CSVs a MySQL con validaciones",date:"2025-04-04"},
            {title:"Instalando AWX en K8s con Operator",date:"2025-03-24"},
            {title:"Multi‑tenant con Hibernate",date:"2025-08-30"}].map((b)=>(
            <Card key={b.title}>
              <h4 className="font-semibold">{b.title}</h4>
              <p className="mt-1 text-xs text-neutral-500">{b.date}</p>
              <p className="mt-2 text-sm text-neutral-700">Resumen breve y problema que resuelve.</p>
            </Card>
          ))}
        </div>
      </Section>

      {/* CONTACTO */}
      <Section id="contact" title="Contacto" subtitle="Respondo en menos de 24h.">
        <div className="grid md:grid-cols-3 gap-4 text-sm">
          <a href="mailto:franalabarce@gmail.com"
            className="rounded-xl border border-black/10 bg-white/80 backdrop-blur p-4 hover:bg-emerald-50 transition inline-flex items-center gap-2">
            <Mail className="h-4 w-4"/> franalabarce@gmail.com
          </a>
          <a href="https://www.linkedin.com/in/francisco-alabarce-821581275/" target="_blank" rel="noreferrer"
            className="rounded-xl border border-black/10 bg-white/80 backdrop-blur p-4 hover:bg-blue-50 transition inline-flex items-center gap-2">
            <Linkedin className="h-4 w-4"/> LinkedIn
          </a>
          <a href="https://github.com/Tflys" target="_blank" rel="noreferrer"
            className="rounded-xl border border-black/10 bg-white/80 backdrop-blur p-4 hover:bg-neutral-50 transition inline-flex items-center gap-2">
            <Github className="h-4 w-4"/> GitHub
          </a>
        </div>
      </Section>

      {/* FOOTER */}
      
    </main>
  );
}
