// App.jsx
// Conversión aproximada del diseño de Figma a un componente React (TailwindCSS)
// Nota: No pude acceder automáticamente al archivo de Figma (restricciones de robots.txt).
// Este código es una conversión de alta fidelidad *por aproximación* basada en la instrucción.
// Reemplace las variables CSS (colores, tipografías, tamaños) con los valores exactos exportados de Figma.

import React from "react";

// Si usas Create React App / Vite: agrega Tailwind según su guía oficial.
// Importa la fuente deseada (ej.: Google Fonts) en index.html o usando @import en tu CSS global.

export default function App() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] font-sans">
      {/* Global style tokens (replace con valores reales de Figma) */}
      <style>{`
        :root {
          --bg: #f7f8fb; /* color de fondo */
          --card-bg: #ffffff;
          --primary: #2563eb; /* color primario */
          --accent: #06b6d4; /* acento */
          --muted: #6b7280;
          --text: #0f172a;

          --radius-lg: 14px;
          --radius-md: 10px;

          /* Tipografías - reemplazar por las familias exactas */
          --font-heading: 'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial;
          --font-body: 'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial;
        }

        .heading-font { font-family: var(--font-heading); }
        .body-font { font-family: var(--font-body); }

        /* Pequeñas utilidades para sombras y transición coherentes con diseño */
        .soft-shadow { box-shadow: 0 6px 20px rgba(12, 22, 53, 0.08); }

      `}</style>

      <header className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-lg bg-[var(--primary)] flex items-center justify-center text-white font-bold">E3</div>
          <div>
            <h1 className="heading-font text-lg font-semibold">EVIDENCIA 3</h1>
            <p className="text-sm text-[var(--muted)]">Prototipo convertido a React</p>
          </div>
        </div>

        <nav className="hidden md:flex gap-6 items-center text-sm text-[var(--muted)]">
          <a className="hover:text-[var(--text)]" href="#">Inicio</a>
          <a className="hover:text-[var(--text)]" href="#features">Características</a>
          <a className="hover:text-[var(--text)]" href="#pricing">Precios</a>
          <button className="ml-4 px-4 py-2 rounded-md bg-[var(--primary)] text-white text-sm">Acceder</button>
        </nav>

        <div className="md:hidden">
          <button aria-label="menu" className="p-2 rounded-md border border-gray-200">☰</button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6">
        {/* Hero */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center py-12">
          <div>
            <h2 className="heading-font text-4xl md:text-5xl font-extrabold leading-tight mb-4">Titulo principal del diseño
            </h2>
            <p className="body-font text-lg text-[var(--muted)] mb-6">Breve descripción que explica el objetivo principal de la pantalla. Mantén la línea y el tono acorde al diseño original. Aquí va una llamada a la acción.</p>

            <div className="flex flex-wrap gap-4">
              <button className="px-6 py-3 rounded-2xl bg-[var(--primary)] text-white font-medium shadow-md">Comenzar</button>
              <button className="px-6 py-3 rounded-2xl border border-gray-200 text-[var(--text)]">Ver demo</button>
            </div>

            {/* Stats / badges (si el diseño los incluye) */}
            <div className="mt-8 grid grid-cols-3 gap-4 max-w-sm">
              <div className="p-4 bg-[var(--card-bg)] rounded-lg soft-shadow text-center">
                <div className="text-xl font-semibold">99+</div>
                <div className="text-xs text-[var(--muted)]">Items</div>
              </div>
              <div className="p-4 bg-[var(--card-bg)] rounded-lg soft-shadow text-center">
                <div className="text-xl font-semibold">24/7</div>
                <div className="text-xs text-[var(--muted)]">Soporte</div>
              </div>
              <div className="p-4 bg-[var(--card-bg)] rounded-lg soft-shadow text-center">
                <div className="text-xl font-semibold">4.9</div>
                <div className="text-xs text-[var(--muted)]">Valoración</div>
              </div>
            </div>
          </div>

          <div className="order-first lg:order-last">
            {/* Placeholder para mockup / imagen del diseño */}
            <div className="w-full h-80 sm:h-96 rounded-[var(--radius-lg)] overflow-hidden soft-shadow bg-gradient-to-br from-white to-[var(--bg)] flex items-center justify-center">
              <div className="text-center text-[var(--muted)]">Mockup / Imagen del diseño (reemplazar por export de Figma)</div>
            </div>
          </div>
        </section>

        {/* Feature cards */}
        <section id="features" className="py-8">
          <h3 className="heading-font text-2xl font-bold mb-6">Características principales</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <FeatureCard title="Control" description="Descripción breve de la característica. Mantener tipografía y espaciado." />
            <FeatureCard title="Seguridad" description="Descripción breve de la característica. Mantener tipografía y espaciado." />
            <FeatureCard title="Escalabilidad" description="Descripción breve de la característica. Mantener tipografía y espaciado." />
          </div>
        </section>

        {/* Example detailed section with two-column list */}
        <section id="pricing" className="py-8">
          <h3 className="heading-font text-2xl font-bold mb-4">Plan de ejemplo</h3>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="col-span-2 p-6 rounded-lg bg-[var(--card-bg)] soft-shadow">
              <h4 className="text-xl font-semibold mb-2">Plan Pro</h4>
              <p className="text-sm text-[var(--muted)] mb-4">Incluye todo lo necesario para un despliegue profesional.</p>

              <ul className="grid gap-2">
                <li className="flex items-start gap-3"><span className="mt-1">✅</span><span>Característica A</span></li>
                <li className="flex items-start gap-3"><span className="mt-1">✅</span><span>Característica B</span></li>
                <li className="flex items-start gap-3"><span className="mt-1">✅</span><span>Característica C</span></li>
              </ul>
            </div>

            <aside className="p-6 rounded-lg bg-[var(--primary)] text-white flex flex-col justify-center">
              <div className="text-center">
                <div className="text-4xl font-bold">$29</div>
                <div className="text-sm">por mes</div>
                <button className="mt-4 w-full px-4 py-2 rounded-lg bg-white text-[var(--primary)] font-semibold">Comprar</button>
              </div>
            </aside>
          </div>
        </section>

      </main>

      <footer className="mt-16 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-sm text-[var(--muted)]">© {new Date().getFullYear()} EVIDENCIA 3. Todos los derechos reservados.</div>
          <div className="flex gap-4 text-sm text-[var(--muted)]">
            <a href="#">Ayuda</a>
            <a href="#">Privacidad</a>
            <a href="#">Términos</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ title, description }) {
  return (
    <div className="p-6 rounded-lg bg-[var(--card-bg)] soft-shadow">
      <h4 className="font-semibold mb-2">{title}</h4>
      <p className="text-sm text-[var(--muted)]">{description}</p>
    </div>
  );
}

/* Instrucciones de integración:

1) Configura un proyecto React (Vite o Create React App) e instala TailwindCSS.
2) Copia este archivo como src/App.jsx y ajusta index.css para incluir las directivas de Tailwind.
3) Reemplaza las variables CSS en :root con los tokens exactos exportados de Figma (colores, tamaños, familias tipográficas).
4) Extrae imágenes y SVGs del archivo Figma (exportar en PNG/SVG) y sustituye el placeholder del mockup.
5) Ajusta espaciados y tipografías a medida que compares con Figma en pantalla grande; Tailwind facilita ajustes responsivos.

Si prefieres, puedo:
- Intentar otra conversión más fiel si me compartes capturas de pantalla del diseño o los tokens (colores/typography) exportados desde Figma.
- Generar la misma estructura pero usando CSS modular en lugar de Tailwind.
*/
