import React from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'

function App() {
  return (
    <main className="shell">
      <section aria-labelledby="title">
        <p className="brand" aria-hidden="true">GYM<span>.</span></p>
        <h1 id="title">Gimnasio GYM</h1>
        <p className="intro">Entrenamiento de fuerza, cardio y acondicionamiento físico.</p>
        <a className="button" href="#horarios">Ver horarios</a>
      </section>
      <section className="schedule" id="horarios" aria-labelledby="schedule-title">
        <h2 id="schedule-title">Horarios de entrenamiento</h2>
        <dl>
          <div><dt>Lunes a viernes</dt><dd>06:00–21:00</dd></div>
          <div><dt>Sábados</dt><dd>08:00–14:00</dd></div>
        </dl>
      </section>
    </main>
  )
}

createRoot(document.getElementById('root')).render(<App />)
