export type Project = {
  id: string;
  title: string;
  description: string;
  tech: string[];
  image?: string; // ruta a imagen local o URL
  repo?: string;
  demo?: string;
  highlights?: string[];
};