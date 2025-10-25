import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../auth"; // 👈 1. Importa useAuth

export default function HomePage(){
  const { token } = useAuth(); // 👈 2. Obtén el token del contexto
  const isLoggedIn = !!token; // 👈 3. Crea una variable booleana

  return (
    <>
      <section className="hero">
        <div className="container heroGrid">
          <div className="heroCopy">
            <h1 className="h1">Tu tarjeta de beneficios, <span className="grad">en un solo lugar</span>.</h1>
            <p className="lead">Regístrate gratis y descubre descuentos verificados en comida, entretenimiento, salud y más.</p>
            <div className="ctaRow">
              {/* 👇 4. Renderizado condicional para los botones del hero 👇 */}
              {!isLoggedIn ? (
                <>
                  <Link to="/registro" className="btn btn-primary">Crear cuenta</Link>
                  <Link to="/catalogo" className="btn">Ver catálogo</Link>
                </>
              ) : (
                // Si está logueado, muestra solo el catálogo u otro botón
                <Link to="/catalogo" className="btn btn-primary">Ver catálogo</Link>
              )}
            </div>
            <ul className="bullets">
              <li>Sin costo de registro</li>
              <li>Ofertas actualizadas semanalmente</li>
              <li>Canje con código QR</li>
            </ul>
          </div>
          <div className="heroCard" role="img" aria-label="Vista previa de descuentos">
            <div className="heroBadge">-30%</div>
            <div className="heroBadge b2">2x1</div>
            <h3>Descuentos cerca de ti</h3>
            <p className="muted">Explora beneficios por categoría.</p>
          </div>
        </div>
      </section>

      <section id="beneficios" className="hero2">
        <div className="container">
          <h2 className="h2">¿Por qué usar Beneficio Joven?</h2>
          <div className="features">
            <article className="feature"><div className="featIcon" aria-hidden>🎟️</div><h3>Descuentos reales</h3><p className="muted">Alianzas verificadas con negocios locales y marcas conocidas.</p></article>
            <article className="feature"><div className="featIcon" aria-hidden>⚡</div><h3>Canje rápido</h3><p className="muted">Usa tu QR para validar redenciones en segundos.</p></article>
            <article className="feature"><div className="featIcon" aria-hidden>🔒</div><h3>Seguro</h3><p className="muted">Tus datos viajan cifrados y cumplen buenas prácticas.</p></article>
          </div>
        </div>
      </section>

      {/* 👇 5. Oculta TODA la franja CTA si el usuario ya está logueado 👇 */}
      {!isLoggedIn && (
        <section className="ctaStrip">
          <div className="container ctaStripRow">
            <h3>¿Listo para empezar?</h3>
            <div className="ctaRow">
              <Link to="/registro" className="btn btn-primary">Crear cuenta</Link>
              <Link to="/login" className="btn">Ya tengo cuenta</Link>
            </div>
          </div>
        </section>
      )}

    </>
  );
}