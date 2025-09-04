import type { Project } from "../types";
import { Github, Link } from "lucide-react";
import { motion, type Variants } from "framer-motion";
import { useState } from "react";

type Props = { project: Project; index?: number };

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (custom: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut", delay: custom * 0.06 },
  }),
};

export default function ProjectCard({ project, index = 0 }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <motion.article
        custom={index}
        variants={cardVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "0px 0px -80px 0px" }}
        className="group rounded-2xl border border-black/10 bg-white/80 backdrop-blur
                   shadow-sm transition-all duration-300 overflow-hidden
                   will-change-transform transform-gpu
                   hover:-translate-y-1 hover:shadow-lg"
        style={{ perspective: 1000 }}
        whileHover={{ rotateX: -1.2, rotateY: 1.2 }}
      >
        <div
          className="aspect-[16/9] overflow-hidden bg-neutral-100 cursor-pointer"
          onClick={() => setOpen(true)}
        >
          {project.image ? (
            <motion.img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
              loading="lazy"
              decoding="async"
              whileHover={{ scale: 1.04 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
            />
          ) : (
            <div className="w-full h-full grid place-items-center text-neutral-500 text-sm">
              Captura del proyecto
            </div>
          )}
        </div>

        <div className="p-6">
          <h3 className="text-xl font-bold tracking-tight text-neutral-900">
            {project.title}
          </h3>

          {!!(project as any)?.techs?.length && (
            <ul className="mt-3 flex flex-wrap gap-2">
              {(project as any).techs.map((t: string) => (
                <li
                  key={t}
                  className="inline-flex items-center rounded-full px-3 py-1 text-xs font-medium
                             bg-emerald-500/10 text-emerald-700 ring-1 ring-emerald-600/20
                             group-hover:bg-emerald-500/15 transition-colors"
                >
                  {t}
                </li>
              ))}
            </ul>
          )}

          <p className="mt-3 text-sm leading-relaxed text-neutral-600">
            {project.description}
          </p>

          {!!project.highlights?.length && (
            <ul className="mt-3 list-disc list-inside text-sm text-neutral-700 space-y-1">
              {project.highlights.map((h, i) => (
                <li key={i}>{h}</li>
              ))}
            </ul>
          )}

          <div className="mt-5 flex items-center gap-5">
            {project.demo && (
              <motion.a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium
                           text-emerald-700 hover:text-emerald-800 focus:outline-none
                           focus-visible:ring-2 focus-visible:ring-emerald-500/40 rounded-md"
                whileTap={{ scale: 0.98 }}
              >
                <Link size={16} /> Demo
              </motion.a>
            )}
            {project.repo && (
              <motion.a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium
                           text-emerald-700 hover:text-emerald-800 focus:outline-none
                           focus-visible:ring-2 focus-visible:ring-emerald-500/40 rounded-md"
                whileTap={{ scale: 0.98 }}
              >
                <Github size={16} /> Código
              </motion.a>
            )}
          </div>
        </div>
      </motion.article>

      {/* Lightbox */}
      {open && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
          onClick={() => setOpen(false)}
        >
          <motion.img
            src={project.image}
            alt={project.title}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="max-w-4xl max-h-[90vh] rounded-lg shadow-lg"
          />
        </div>
      )}
    </>
  );
}
