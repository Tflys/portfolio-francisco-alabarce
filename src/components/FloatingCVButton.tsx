import { FileText } from "lucide-react";

export default function FloatingCVButton() {
  return (
    <a
      href="https://tflys.github.io/" // <-- URL de tu CV online o PDF
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2
                 bg-emerald-600 text-white px-4 py-3 rounded-full shadow-lg
                 hover:bg-emerald-700 hover:shadow-xl transition-all duration-300"
    >
      <FileText className="w-5 h-5" />
      <span className="font-medium">CV</span>
    </a>
  );
}
