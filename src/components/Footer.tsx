export default function Footer() {
  return (
    <footer className="border-t border-black/10 bg-white/70 backdrop-blur-sm">
      
      <div className="mx-auto max-w-6xl px-4 py-6 text-center text-xs sm:text-sm text-neutral-600 flex flex-col items-center gap-2">
        <span>
          © {new Date().getFullYear()} Francisco Alabarce
        </span>
        <span className="text-neutral-500">
          Hecho con <span className="font-medium text-black">React</span> &{" "}
          <span className="font-medium text-black">Tailwind</span>. Desplegado en{" "}
          <span className="font-medium text-black">Vercel</span>.
        </span>
      </div>
    </footer>

    
  );
}
