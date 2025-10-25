import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { API_URL } from "../config/api";

export default function CatalogPage() {
  const navigate = useNavigate();

  const categorias = [
    { id: 1, nombre: "Comida", emoji: "🍔", path: "/categoria/comida" },
    { id: 2, nombre: "Entretenimiento", emoji: "🎬", path: "/categoria/entretenimiento" },
    { id: 3, nombre: "Servicios", emoji: "🛠️", path: "/categoria/servicios" },
    { id: 4, nombre: "Salud", emoji: "💊", path: "/categoria/salud" },
    { id: 5, nombre: "Belleza", emoji: "💅", path: "/categoria/belleza" },
    { id: 6, nombre: "Educación", emoji: "📚", path: "/categoria/educacion" },
    { id: 7, nombre: "Moda y Accesorios", emoji: "👗", path: "/categoria/moda" },
  ];

  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const [descuentos, setDescuentos] = useState([]);

  // Fallback local por si el API no responde
  
  const fallbackDeals = [
    { id: "f1", titulo: "2x1 en pizzas", tipo_descuento: "porcentaje", valor_descuento: 50, id_negocio: 1 },
    { id: "f2", titulo: "Café gratis en compras $120+", tipo_descuento: "monto_fijo", valor_descuento: 30, id_negocio: 2 },
    { id: "f3", titulo: "15% en hamburguesas", tipo_descuento: "porcentaje", valor_descuento: 15, id_negocio: 3 },
    { id: "f4", titulo: "10% en lentes", tipo_descuento: "porcentaje", valor_descuento: 10, id_negocio: 4 },
  ]; 

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setErr("");
      try {
        const res = await fetch(`${API_URL}/descuentos`, { headers: { Accept: "application/json" } });
        if (!res.ok) {
          // Si no responde OK, usamos fallback
          setDescuentos(fallbackDeals);
          return;
        }
        const data = await res.json();
        const arr = Array.isArray(data) ? data : [];
        // Si viene vacío, igual mostramos algunos
        setDescuentos(arr.length ? arr : fallbackDeals);
      } catch (e) {
        console.error(e);
        setErr("Mostrando ejemplos mientras conectamos con el servidor.");
        setDescuentos(fallbackDeals);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []); // <- sin warnings

  // const badge = (d) =>
  //   d?.tipo_descuento === "porcentaje"
  //     ? `-${Number(d.valor_descuento ?? 0)}%`
  //     : `-$${Number(d.valor_descuento ?? 0).toFixed(0)}`;

  return (
    <>
      {/* Hero breve */}
      <section className="hero">
        <div className="container subHeroRow">
          <div>
            <h1 className="h1">Explora por categoría</h1>
            <p className="muted">Encuentra descuentos en comida, entretenimiento, salud y más.</p>
          </div>
          <div />
        </div>
      </section>

      {/* Categorías */}
      <section className="section">
        <div className="container">
          <div className="catGrid">
            {categorias.map((c) => (
              <button
                key={c.id}
                className="catCard"
                onClick={() => navigate(c.path)}
                aria-label={`Ver categoría ${c.nombre}`}
              >
                <span className="catEmoji">{c.emoji}</span>
                <span className="catName">{c.nombre}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Ofertas del momento (sin filtrar) */}
      <section className="section">
        <div className="container">
          <div style={{display:"flex", justifyContent:"space-between", alignItems:"baseline", marginBottom:10}}>
            <h2 className="h2" style={{margin:0}}>Ofertas del momento</h2>
            <Link to="/catalogo" className="link">Más</Link>
          </div>

          {err && <p className="muted" style={{color:"#b91c1c"}}>{err}</p>}

          {loading ? (
            <p className="muted">Cargando…</p>
          ) : (
            <div className="dealGrid">
              {descuentos.slice(0, 8).map((d) => (
                <article key={d.id} className="dealCard">
                  <div className="dealTop" style={{ background: "linear-gradient(90deg,#6d28d9,#8b5cf6)" }}>
                    <span className="dealBadge">Oferta</span>
                  </div>
                  <div className="dealBody">
                    <h4 className="dealTitle">{d.titulo || "Descuento"}</h4>
                    <p className="dealBiz">
                      {d.id_producto != null
                        ? `Producto #${d.id_producto}`
                        : d.id_negocio != null
                        ? `Negocio #${d.id_negocio}`
                        : "General"}
                    </p>
                    <button className="btn btn-block">Ver más</button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
