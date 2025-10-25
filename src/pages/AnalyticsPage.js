// src/pages/AnalyticsPage.jsx
import React, { useEffect, useMemo, useState } from "react";
import { API_URL } from "../config/api";
import { authFetch } from "../utils/http";
import { useAuth } from "../auth";

// Recharts
import {
  ResponsiveContainer,
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  BarChart, Bar, PieChart, Pie, Cell, Legend,
} from "recharts";

// --------- Helpers ---------
const fmtDate = (s) => {
  if (!s) return "";
  const d = new Date(s);
  if (Number.isNaN(d.getTime())) return s;
  return d.toISOString().slice(0, 10); // YYYY-MM-DD
};
const days = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
const dayIdx = (s) => {
  const d = new Date(s);
  const i = d.getDay();
  return Number.isNaN(i) ? null : i;
};
const COLORS = ["#6d28d9", "#f59e0b", "#16a34a", "#2563eb", "#db2777", "#0ea5e9", "#f43f5e"];

export default function AnalyticsPage() {
  const { user } = useAuth();
  const idNegocio = user?.id_negocio;

  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  const [visitas, setVisitas] = useState(null);        // GET /negocios/{id}/visitas
  const [redenciones, setRedenciones] = useState([]);  // GET /redenciones
  const [descuentos, setDescuentos] = useState([]);    // GET /descuentos
  const [productos, setProductos] = useState([]);      // GET /productos/negocio/{id}

  useEffect(() => {
    if (!idNegocio) {
      setErr("No se encontró id_negocio en tu sesión.");
      setLoading(false);
      return;
    }

    (async () => {
      setLoading(true);
      setErr("");

      try {
        const [rVis, rRed, rDesc, rProd] = await Promise.all([
          authFetch(`${API_URL}/negocios/${idNegocio}/visitas`),
          authFetch(`${API_URL}/redenciones`),
          authFetch(`${API_URL}/descuentos`),
          authFetch(`${API_URL}/productos/negocio/${idNegocio}`),
        ]);

        // visitas
        if (rVis.ok) setVisitas(await rVis.json());
        else setVisitas(null);

        // redenciones
        if (rRed.ok) {
          const raw = await rRed.json();
          const norm = (Array.isArray(raw) ? raw : []).map((x) => {
            const fecha =
              x.fecha ||
              x.fecha_redencion ||
              x.redimido_en ||
              x.created_at ||
              x.creado_en ||
              x.dia ||
              null;
            return {
              ...x,
              _fecha: fecha ? fmtDate(fecha) : null,
              _dow: fecha ? dayIdx(fecha) : null,
              _id_negocio: x.id_negocio ?? x.negocio_id ?? x.idNegocio ?? null,
            };
          });

          // Si la API trae id_negocio en cada redención, filtramos. Si no, mostramos todo.
          const filtered =
            norm.some((x) => x._id_negocio != null)
              ? norm.filter((x) => x._id_negocio === idNegocio)
              : norm;

          setRedenciones(filtered.filter((x) => x._fecha));
        } else {
          setRedenciones([]);
        }

        // descuentos
        if (rDesc.ok) setDescuentos((await rDesc.json()) || []);
        else setDescuentos([]);

        // productos del negocio (para mapear descuentos ligados a productos)
        if (rProd.ok) setProductos((await rProd.json()) || []);
        else setProductos([]);

      } catch (e) {
        console.error(e);
        setErr("No se pudieron cargar las analíticas.");
      } finally {
        setLoading(false);
      }
    })();
  }, [idNegocio]);

  // ---------- KPIs ----------
  const totalVisitas = visitas?.TotalVisitas ?? visitas?.total ?? 0;

  // Descuentos del negocio: generales + por producto del negocio
  const productIds = useMemo(() => new Set(productos.map((p) => p.id)), [productos]);
  const misDescuentos = useMemo(() => {
    return (Array.isArray(descuentos) ? descuentos : []).filter((d) => {
      if (d.id_negocio === idNegocio && d.id_producto == null) return true; // general del negocio
      if (d.id_producto != null && productIds.has(d.id_producto)) return true; // ligado a mis productos
      return false;
    });
  }, [descuentos, idNegocio, productIds]);

  const totalDescuentos = misDescuentos.length;

  // ---------- Series: Redenciones por día ----------
  const seriePorDia = useMemo(() => {
    const map = new Map();
    for (const r of redenciones) {
      if (!r._fecha) continue;
      const prev = map.get(r._fecha) || 0;
      // si la API ya trae un "total/cantidad" por fila, úsalo; si no, contamos +1
      const inc = Number(r.total ?? r.cantidad ?? 1);
      map.set(r._fecha, prev + (Number.isFinite(inc) ? inc : 1));
    }
    const arr = Array.from(map.entries())
      .map(([fecha, total]) => ({ fecha, total }))
      .sort((a, b) => (a.fecha < b.fecha ? -1 : 1));
    return arr;
  }, [redenciones]);

  // ---------- Barras: Redenciones por día de semana ----------
  const barrasSemana = useMemo(() => {
    const counts = Array(7).fill(0);
    for (const r of redenciones) {
      if (r._dow == null) continue;
      const add = Number(r.total ?? r.cantidad ?? 1);
      counts[r._dow] += Number.isFinite(add) ? add : 1;
    }
    return counts.map((v, i) => ({ dia: days[i], total: v }));
  }, [redenciones]);

  // ---------- Pie: Descuentos por tipo ----------
  const pieTipos = useMemo(() => {
    const c = { porcentaje: 0, monto_fijo: 0, otro: 0 };
    for (const d of misDescuentos) {
      if (d.tipo_descuento === "porcentaje") c.porcentaje++;
      else if (d.tipo_descuento === "monto_fijo") c.monto_fijo++;
      else c.otro++;
    }
    const out = [];
    if (c.porcentaje) out.push({ name: "Porcentaje", value: c.porcentaje });
    if (c.monto_fijo) out.push({ name: "Monto fijo", value: c.monto_fijo });
    if (c.otro) out.push({ name: "Otro", value: c.otro });
    return out;
  }, [misDescuentos]);

  if (loading) return (
    <section className="section">
      <div className="container">Cargando…</div>
    </section>
  );
  if (err) return (
    <section className="section">
      <div className="container err">{err}</div>
    </section>
  );

  return (
    <section className="section">
      <div className="container">
        <h1 className="h2">Analíticas del negocio</h1>
        
        {/* KPIs */}
        <div className="dealGrid" style={{marginTop:12}}>
          
          <article className="dealCard">
            <div className="dealTop" style={{background:"linear-gradient(90deg,#16a34a,#86efac)"}} />
            <div className="dealBody">
              <h4 className="dealTitle">Descuentos registrados</h4>
              <p className="h2" style={{margin:0}}>{totalDescuentos}</p>
            </div>
          </article>
          <article className="dealCard">
            <div className="dealTop" style={{background:"linear-gradient(90deg,#f59e0b,#fde68a)"}} />
            <div className="dealBody">
              <h4 className="dealTitle">Día con más redenciones</h4>
              <p className="h2" style={{margin:0}}>
                {
                  barrasSemana.length
                    ? barrasSemana.reduce((a,b)=> b.total > a.total ? b : a, {total:-1}).dia
                    : "—"
                }
              </p>
            </div>
          </article>
        </div>

        {/* Gráfica: Redenciones por día (área) */}
        <div className="dealCard" style={{marginTop:16}}>
          <div className="dealBody">
            <h4 className="dealTitle">Redenciones por día</h4>
            <div style={{width:"100%", height:280}}>
              <ResponsiveContainer>
                <AreaChart data={seriePorDia}>
                  <defs>
                    <linearGradient id="gradArea" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6d28d9" stopOpacity={0.7}/>
                      <stop offset="95%" stopColor="#6d28d9" stopOpacity={0.05}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="fecha" />
                  <YAxis allowDecimals={false}/>
                  <Tooltip />
                  <Area type="monotone" dataKey="total" stroke="#6d28d9" fill="url(#gradArea)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Gráfica: Redenciones por día de semana (barras) */}
        <div className="dealCard" style={{marginTop:16}}>
          <div className="dealBody">
            <h4 className="dealTitle">Redenciones por día de la semana</h4>
            <div style={{width:"100%", height:280}}>
              <ResponsiveContainer>
                <BarChart data={barrasSemana}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="dia" />
                  <YAxis allowDecimals={false}/>
                  <Tooltip />
                  <Bar dataKey="total" fill="#2563eb" radius={[6,6,0,0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
