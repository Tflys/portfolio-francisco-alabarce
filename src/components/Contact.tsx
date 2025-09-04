import { useState, useMemo } from "react";
import { Mail, Linkedin, Github, Copy, Check, MapPin, Car, Plane, Train, Globe } from "lucide-react";

export default function Contact() {
  const EMAIL = "franalabarce@gmail.com";
  const LINKEDIN = "https://www.linkedin.com/in/francisco-alabarce-821581275/";
  const GITHUB = "https://github.com/Tflys";

  const [copied, setCopied] = useState(false);

  const mailtoHref = useMemo(() => {
    const subject = encodeURIComponent("Oportunidad — Desarrollo Software / DevOps");
    const body = encodeURIComponent(
      `Hola Francisco,\n\nHe visto tu portfolio y me gustaría hablar sobre una oportunidad.\n\n• Empresa:\n• Rol/Proyecto:\n• Modalidad: Remoto / Híbrido\n• Fecha estimada de incorporación:\n\nGracias,`
    );
    return `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // no-op
    }
  };

  return (
    <section
      id="contact"
      className="relative mx-auto max-w-6xl px-4 py-20"
      aria-labelledby="contact-heading"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(40rem_20rem_at_50%_-10%,rgba(16,185,129,0.12),transparent)]"
      />
      <div className="rounded-2xl border border-black/10 bg-white/80 backdrop-blur shadow-sm">
        <div className="p-6 md:p-10">
          <h2 id="contact-heading" className="text-2xl md:text-3xl font-bold tracking-tight">
            Contacto
          </h2>
          <p className="mt-2 text-neutral-700">
            ¿Tienes una oportunidad o quieres saber más? Respondo en &lt;24h. Preferencia por{" "}
            <span className="font-medium">teletrabajo o híbrido</span>. Abierto a colaboraciones{" "}
            <span className="font-medium">internacionales</span>.
          </p>

          {/* CTA principal */}
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <a
              href={mailtoHref}
              className="inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold bg-emerald-600 text-white hover:bg-emerald-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 transition"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Escribir por email
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold border border-black/10 bg-white hover:bg-neutral-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 transition"
              aria-live="polite"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  Copiado
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  Copiar email
                </>
              )}
            </button>
          </div>

          {/* Tarjetas de enlaces */}
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <a
              href={`mailto:${EMAIL}`}
              className="group rounded-xl border border-black/10 p-4 hover:-translate-y-0.5 hover:shadow-sm hover:bg-emerald-50/50 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
              aria-label={`Enviar email a ${EMAIL}`}
            >
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-lg border border-black/10 bg-white">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-medium">Email</p>
                  <p className="truncate text-sm text-neutral-700">{EMAIL}</p>
                </div>
              </div>
            </a>

            <a
              href={LINKEDIN}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-xl border border-black/10 p-4 hover:-translate-y-0.5 hover:shadow-sm hover:bg-emerald-50/50 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
              aria-label="Abrir LinkedIn en una pestaña nueva"
            >
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-lg border border-black/10 bg-white">
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-medium">LinkedIn</p>
                  <p className="truncate text-sm text-neutral-700">Perfil profesional</p>
                </div>
              </div>
            </a>

            <a
              href={GITHUB}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-xl border border-black/10 p-4 hover:-translate-y-0.5 hover:shadow-sm hover:bg-emerald-50/50 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
              aria-label="Abrir GitHub en una pestaña nueva"
            >
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-lg border border-black/10 bg-white">
                  <Github className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-medium">GitHub</p>
                  <p className="truncate text-sm text-neutral-700">Repos y proyectos</p>
                </div>
              </div>
            </a>
          </div>

          {/* Ubicación y movilidad */}
          <div className="mt-10 rounded-xl border border-black/10 bg-white p-4 md:p-5">
            <h3 className="text-sm font-semibold tracking-wide uppercase text-neutral-600">
              Ubicación y movilidad
            </h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="flex items-start gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-lg border border-black/10 bg-white">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-medium">Base</p>
                  <p className="text-sm text-neutral-700">
                    Costa Tropical (Granada), España
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-lg border border-black/10 bg-white">
                  <Car className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-medium">Movilidad</p>
                  <p className="text-sm text-neutral-700">Coche propio</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-lg border border-black/10 bg-white">
                  <Plane className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-medium">Aeropuertos cercanos</p>
                  <p className="text-sm text-neutral-700">
                    Granada (GRX) · Málaga (AGP)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-lg border border-black/10 bg-white">
                  <Train className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-medium">Tren / AVE</p>
                  <p className="text-sm text-neutral-700">Granada · Málaga</p>
                </div>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
              <span className="inline-flex items-center rounded-full border border-black/10 bg-white px-3 py-1">
                <Globe className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                Abierto a remoto internacional
              </span>
              <span className="inline-flex items-center rounded-full border border-black/10 bg-white px-3 py-1">
                Zona horaria: CET/CEST
              </span>
            </div>
          </div>

          {/* Nota de disponibilidad */}
          <p className="mt-6 text-xs text-neutral-500">
            Disponible para proyectos en España/UE y remoto global. Idiomas: ES · EN (intermedio).
          </p>
        </div>
      </div>

      {/* Structured Data (SEO) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: "Francisco Alabarce",
            email: `mailto:${EMAIL}`,
            sameAs: [LINKEDIN, GITHUB],
            jobTitle: "Software Developer / DevOps",
            areaServed: ["Spain", "European Union", "Latin America", "Remote"],
            homeLocation: {
              "@type": "Place",
              name: "Costa Tropical (Granada), Spain",
            },
            worksFor: { "@type": "Organization", name: "Freelance / Open to offers" },
          }),
        }}
      />
    </section>
  );
}
