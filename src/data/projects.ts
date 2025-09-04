import type { Project } from "../types";

export const projects: Project[] = [
  {
    id: "parte-facil",
    title: "Parte‑Fácil · SaaS",
    image:
      "https://github.com/Tflys/parte-facil/raw/main/static/images/vista_panel.png",
    description:
      "Gestión de partes de trabajo multi‑empresa, roles y KPIs. Con Docker y PostgreSQL.",
    tech: ["Java", "Spring", "Laravel", "Docker", "PostgreSQL", "Chart.js"],
    repo: "https://github.com/Tflys/parte-facil",
    demo: "https://github.com/Tflys/parte-facil",
    highlights: [
      "Autenticación JWT y multi‑tenant",
      "Dashboard con KPIs y filtros por runtime_id",
      "Exportación y auditoría avanzada",
    ],
  },
  {
    id: "awx-auditoria",
    title: "AWX Auditoría Avanzada",
    image:
      "https://github.com/Tflys/parte-facil/raw/main/static/images/dashboard.png",
    description:
      "Portal PHP con 12 bloques de análisis, KPIs y evolución temporal para AWX/Ansible.",
    tech: ["PHP", "MySQL", "Ansible", "AWX", "Chart.js"],
    repo: "https://github.com/Tflys",
    demo: "https://github.com/Tflys",
    highlights: ["KPIs grandes", "Gráfico de evolución", "Filtros avanzados"],
  },
  {
    id: "excel-mariadb",
    title: "Importación Excel → MariaDB",
    image:
      "https://github.com/Tflys/parte-facil/raw/main/static/images/export_pdf.png",
    description:
      "Pipeline para importar datos masivos desde Excel/CSV a MariaDB con validaciones.",
    tech: ["Python", "Pandas", "MariaDB", "Docker"],
    repo: "https://github.com/Tflys",
    highlights: ["Carga masiva", "Validaciones", "Dockerizado"],
  },
];