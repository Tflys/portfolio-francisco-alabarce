import { useEffect, useMemo, useRef, useState } from "react";
import { Github, Linkedin, Mail } from "lucide-react";

type LinkItem = { id: string; label: string; href: `#${string}` };

const LINKS: LinkItem[] = [
  { id: "about",    label: "Sobre mí",  href: "#about" }, // se sobreescribe a /?view=sobre-mi
  { id: "projects", label: "Proyectos", href: "#projects" },
  { id: "skills",   label: "Stack",     href: "#skills" },
  { id: "contact",  label: "Contacto",  href: "#contact" },
];

const headerHeight = 56; // px (≈ top-14)

function getViewFromURL() {
  if (typeof window === "undefined") return "";
  return new URLSearchParams(window.location.search).get("view") || "";
}

export default function Navbar() {
  const [active, setActive] = useState<string>("");
  const [view, setView] = useState<string>(getViewFromURL()); // "" (home) | "sobre-mi"
  const [open, setOpen] = useState(false); // menú mobile (colapsable)
  const collapseRef = useRef<HTMLDivElement>(null);
  const collapseInnerRef = useRef<HTMLDivElement>(null);
  const [collapseH, setCollapseH] = useState<number>(0);
  const firstFocusableRef = useRef<HTMLAnchorElement>(null);

  // Recalcula la altura del panel colapsable cuando cambie "open" o el tamaño de pantalla
  useEffect(() => {
    const updateHeight = () => {
      if (!collapseInnerRef.current) { setCollapseH(0); return; }
      setCollapseH(collapseInnerRef.current.scrollHeight);
    };
    updateHeight();
    // Observa cambios de tamaño (rotación móvil, etc.)
    const ro = new ResizeObserver(updateHeight);
    if (collapseInnerRef.current) ro.observe(collapseInnerRef.current);
    // Recalcula al hacer open/close y al cambiar viewport
    window.addEventListener("resize", updateHeight);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateHeight);
    };
  }, [open]);

  // Observa cambios de URL (back/forward y navegación interna)
  useEffect(() => {
    const onPop = () => setView(getViewFromURL());
    const onUrlChange = () => setView(getViewFromURL());
    if (typeof window !== "undefined") {
      window.addEventListener("popstate", onPop);
      window.addEventListener("urlchange", onUrlChange as EventListener);
    }
    return () => {
      if (typeof window !== "undefined") {
        window.removeEventListener("popstate", onPop);
        window.removeEventListener("urlchange", onUrlChange as EventListener);
      }
    };
  }, []);

  // IDs reales presentes en el DOM (solo cuando estamos en Home)
  const observedIds = useMemo(() => {
    if (view !== "" || typeof document === "undefined") return [];
    return LINKS.map((l) => l.id).filter((id) => document.getElementById(id));
  }, [view]);

  // Scroll spy (activo solo en Home)
  useEffect(() => {
    if (view !== "" || !observedIds.length || typeof window === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        const mostVisible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (mostVisible?.target?.id) setActive(mostVisible.target.id);
      },
      {
        root: null,
        rootMargin: `-${headerHeight + 8}px 0px -40% 0px`,
        threshold: [0.25, 0.5, 0.75],
      }
    );
    observedIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [observedIds, view]);

  // Cerrar con ESC y enfocar primer link cuando se abre
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    if (open) setTimeout(() => firstFocusableRef.current?.focus(), 0);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  // Utilidades de navegación SPA
  const pushUrl = (url: string) => {
    if (typeof history === "undefined" || typeof window === "undefined") return;
    history.pushState({}, "", url);
    window.dispatchEvent(new Event("urlchange"));
  };

  const goHome = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    pushUrl("/");
    requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: "smooth" }));
    setOpen(false);
  };

  const goSobreMi = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    pushUrl("/?view=sobre-mi");
    setActive("about");
    setOpen(false);
  };

  const goHomeAndScroll =
    (id?: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
      e.preventDefault();
      const doScroll = () => {
        if (!id) return;
        const el = document.getElementById(id);
        if (!el) return;
        const y = el.getBoundingClientRect().top + window.scrollY - headerHeight - 8;
        window.scrollTo({ top: y, behavior: "smooth" });
      };

      if (getViewFromURL() !== "") {
        pushUrl("/");
        requestAnimationFrame(() => setTimeout(doScroll, 0));
      } else {
        doScroll();
      }
      setOpen(false);
    };

  const NavLinks = ({ inline = false }: { inline?: boolean }) => (
    <>
      {/* Sobre mí como “vista” */}
      <a
        href="/?view=sobre-mi"
        onClick={goSobreMi}
        aria-current={view === "sobre-mi" ? "page" : undefined}
        className={`relative text-sm transition ${
          view === "sobre-mi" ? "text-emerald-700" : "text-neutral-700 hover:text-emerald-700"
        } ${inline ? "px-0 py-2" : "px-2 py-2"}`}
        ref={firstFocusableRef}
      >
        Sobre mí
        <span
          className={`absolute left-0 -bottom-1 h-[2px] w-full rounded-full transition ${
            view === "sobre-mi" ? "bg-emerald-600 opacity-100" : "opacity-0"
          }`}
        />
      </a>

      {LINKS.filter((l) => l.id !== "about").map((link) => {
        const isActive = view === "" && active === link.id;
        return (
          <a
            key={link.id}
            href={link.href}
            onClick={goHomeAndScroll(link.id)}
            aria-current={isActive ? "page" : undefined}
            className={`relative text-sm transition ${
              isActive ? "text-emerald-700" : "text-neutral-700 hover:text-emerald-700"
            } ${inline ? "px-0 py-2" : "px-2 py-2"}`}
          >
            {link.label}
            <span
              className={`absolute left-0 -bottom-1 h-[2px] w-full rounded-full transition ${
                isActive ? "bg-emerald-600 opacity-100" : "opacity-0"
              }`}
            />
          </a>
        );
      })}
    </>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/70">
      {/* Barra superior */}
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        {/* Brand */}
        <a
          href="/"
          onClick={goHome}
          className="text-base sm:text-lg font-semibold tracking-tight"
        >
          Francisco Alabarce Dev
        </a>

        {/* Desktop nav (≥ md) */}
        <nav className="hidden md:flex items-center gap-2">
          <NavLinks />

          <div className="w-px h-5 bg-black/10 mx-1" />

          {/* Social */}
          <a
            href="https://github.com/Tflys"
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-lg hover:bg-black/5"
            aria-label="GitHub"
            title="GitHub"
          >
            <Github size={18} />
          </a>
          <a
            href="https://www.linkedin.com/in/francisco-alabarce-821581275/"
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-lg hover:bg-black/5"
            aria-label="LinkedIn"
            title="LinkedIn"
          >
            <Linkedin size={18} />
          </a>
          <a
            href="mailto:franalabarce@gmail.com"
            className="p-2 rounded-lg hover:bg-black/5"
            aria-label="Email"
            title="Email"
          >
            <Mail size={18} />
          </a>
        </nav>

        {/* Botón móvil (< md) */}
        <div className="md:hidden flex items-center gap-1">
          <a
            href="https://github.com/Tflys"
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-md hover:bg-black/5"
            aria-label="GitHub"
            title="GitHub"
          >
            <Github size={20} />
          </a>
          <button
            aria-controls="mobile-collapse"
            aria-expanded={open}
            aria-label="Abrir menú"
            className="p-2 rounded-md hover:bg-black/5"
            onClick={() => setOpen((v) => !v)}
          >
            {/* Hamburger / Close */}
            <span className="relative block w-5 h-5">
              <span
                className={`absolute left-0 top-1 block h-0.5 w-5 bg-black transition-transform ${
                  open ? "translate-y-2 rotate-45" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-2.5 block h-0.5 w-5 bg-black transition-opacity ${
                  open ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 top-4 block h-0.5 w-5 bg-black transition-transform ${
                  open ? "-translate-y-2 -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Panel colapsable móvil (empuja el contenido, sin overlay) */}
      <div
        id="mobile-collapse"
        ref={collapseRef}
        className="md:hidden overflow-hidden transition-[max-height] duration-300 ease-out"
        style={{ maxHeight: open ? collapseH : 0 }}
      >
        <div ref={collapseInnerRef} className="px-4 pb-4">
          <nav className="flex flex-col gap-1">
            <NavLinks inline />
            <div className="my-2 h-px bg-black/10" />
            <div className="flex items-center gap-2">
              <a
                href="https://github.com/Tflys"
                target="_blank"
                rel="noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg border border-black/10 py-2 hover:bg-black/5"
                aria-label="GitHub"
                title="GitHub"
              >
                <Github size={18} />
                <span className="text-sm">GitHub</span>
              </a>
              <a
                href="https://www.linkedin.com/in/francisco-alabarce-821581275/"
                target="_blank"
                rel="noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg border border-black/10 py-2 hover:bg-black/5"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <Linkedin size={18} />
                <span className="text-sm">LinkedIn</span>
              </a>
              <a
                href="mailto:franalabarce@gmail.com"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg border border-black/10 py-2 hover:bg-black/5"
                aria-label="Email"
                title="Email"
              >
                <Mail size={18} />
                <span className="text-sm">Email</span>
              </a>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
