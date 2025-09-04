import Particles from "react-tsparticles";
import type { Engine } from "tsparticles-engine";
import { loadSlim } from "tsparticles-slim";

export default function ParticlesBg() {
  const init = async (engine: Engine) => {
    await loadSlim(engine); // más ligero que loadFull
  };

  return (
    <Particles
      id="tsparticles"
      init={init}
      className="pointer-events-none fixed inset-0 z-0"
      options={{
        background: { color: { value: "transparent" } },
        // Importante: desactivar fullScreen y controlar con CSS
        fullScreen: { enable: false },

        particles: {
          color: { value: "#10b981" }, // emerald
          links: { enable: true, color: "#10b981", opacity: 0.3, distance: 120 },
          move: { enable: true, speed: 0.8 },
          number: { value: 50, density: { enable: true, area: 1000 } },
          opacity: { value: 0.5 },
          size: { value: { min: 1, max: 3 } },
        },
        interactivity: {
          events: { onHover: { enable: true, mode: "repulse" }, resize: true },
          modes: { repulse: { distance: 100, duration: 0.4 } },
        },
        detectRetina: true,
      }}
    />
  );
}
