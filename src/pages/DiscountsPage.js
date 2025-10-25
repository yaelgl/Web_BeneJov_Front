// src/pages/DiscountsPage.js
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { API_URL } from "../config/api";
import { useAuth } from "../auth";

/* ========== Helpers ========== */
function toIsoOrNull(dtLocal) {
  if (!dtLocal) return null;
  const d = new Date(dtLocal);
  return Number.isNaN(d.getTime()) ? null : d.toISOString();
}
function formatDate(iso) {
  if (!iso) return "—";
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? "—" : d.toLocaleString();
}

/* ========== Page ========== */
export default function DiscountsPage() {
  const { user, token } = useAuth();
  const idNegocio = user?.id_negocio ?? null;

  // Headers
  const headers = useMemo(
    () => ({
      "Content-Type": "application/json",
      Accept: "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    }),
    [token]
  );

  // UI state
  const [tab, setTab] = useState("crear"); // crear | general | lista
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState("");
  const [ok, setOk] = useState("");

  // Data
  const [productos, setProductos] = useState([]);
  const [descuentos, setDescuentos] = useState([]);

  // Form: Producto + Descuento
  const [pNombre, setPNombre] = useState("");
  const [pPrecioPesos, setPPrecioPesos] = useState("");
  const [dTitulo, setDTitulo] = useState("");
  const [dTipo, setDTipo] = useState("PORCENTAJE"); // PORCENTAJE | monto_fijo
  const [dValor, setDValor] = useState(10);
  const [dInicia, setDInicia] = useState("");
  const [dTermina, setDTermina] = useState("");
  const [dActivo, setDActivo] = useState(true);

  // Form: Descuento general
  const [gTitulo, setGTitulo] = useState("");
  const [gTipo, setGTipo] = useState("PORCENTAJE");
  const [gValor, setGValor] = useState(10);
  const [gInicia, setGInicia] = useState("");
  const [gTermina, setGTermina] = useState("");
  const [gActivo, setGActivo] = useState(true);

  /* ========== Carga inicial ========== */
  const load = useCallback(async () => {
    if (!idNegocio) return;
    setErr(""); setOk(""); setLoading(true);
    try {
      const [resD, resP] = await Promise.all([
        fetch(`${API_URL}/descuentos`, { headers }),
        fetch(`${API_URL}/productos/negocio/${idNegocio}`, { headers }),
      ]);

      const dataD = resD.ok ? await resD.json() : [];
      const dataP = resP.ok ? await resP.json() : [];

      setDescuentos(Array.isArray(dataD) ? dataD : []);
      setProductos(Array.isArray(dataP) ? dataP : []);
    } catch (e) {
      console.error(e);
      setErr("No se pudieron cargar los datos.");
    } finally {
      setLoading(false);
    }
  }, [headers, idNegocio]);

  useEffect(() => { load(); }, [load]);

  /* ========== Crear Producto + Descuento ========== */
  const crearProductoYDescuento = async (e) => {
    e.preventDefault();
    setErr(""); setOk("");

    if (!idNegocio) return setErr("Tu sesión no tiene id_negocio.");
    if (!pNombre.trim()) return setErr("Escribe el nombre del producto.");
    if (!dTitulo.trim()) return setErr("Escribe el título del descuento.");

    const precioNumber = Number(pPrecioPesos.toString().replace(",", "."));
    if (Number.isNaN(precioNumber) || precioNumber < 0) {
      return setErr("Precio inválido.");
    }

    setSaving(true);
    try {
      // 1) Producto
      const payloadProducto = {
        id_negocio: idNegocio,
        nombre: pNombre.trim(),
        precio_centavos: Math.round(precioNumber * 100),
        stock_cantidad: 0,
        esta_activo: true,
      };
      const resP = await fetch(`${API_URL}/productos`, {
        method: "POST",
        headers,
        body: JSON.stringify(payloadProducto),
      });
      if (!resP.ok) {
        const t = await resP.text().catch(() => "");
        throw new Error(`POST /productos ${resP.status} ${t}`);
      }
      const prod = await resP.json();
      const idProducto = prod?.id;

      // 2) Descuento por producto
      const payloadDesc = {
        id_negocio: null,
        id_producto: idProducto,
        titulo: dTitulo.trim(),
        tipo_descuento: dTipo,
        valor_descuento: Number(dValor),
        inicia_en: toIsoOrNull(dInicia),
        termina_en: toIsoOrNull(dTermina),
        esta_activo: Boolean(dActivo),
      };
      const resD = await fetch(`${API_URL}/descuentos`, {
        method: "POST",
        headers,
        body: JSON.stringify(payloadDesc),
      });
      if (!resD.ok) {
        const t = await resD.text().catch(() => "");
        throw new Error(`POST /descuentos ${resD.status} ${t}`);
      }

      // Limpieza
      setPNombre(""); setPPrecioPesos("");
      setDTitulo(""); setDTipo("PORCENTAJE"); setDValor(10);
      setDInicia(""); setDTermina(""); setDActivo(true);

      setOk("Producto y descuento creados correctamente.");
      await load();
      setTab("lista");
    } catch (e) {
      console.error(e);
      setErr("No se pudo crear el producto y el descuento.");
    } finally {
      setSaving(false);
    }
  };

  /* ========== Crear Descuento General ========== */
  const crearDescuentoGeneral = async (e) => {
    e.preventDefault();
    setErr(""); setOk("");

    if (!idNegocio) return setErr("Tu sesión no tiene id_negocio.");
    if (!gTitulo.trim()) return setErr("Escribe un título.");

    setSaving(true);
    try {
      const payload = {
        id_negocio: idNegocio,
        id_producto: null,
        titulo: gTitulo.trim(),
        tipo_descuento: gTipo,
        valor_descuento: Number(gValor),
        inicia_en: toIsoOrNull(gInicia),
        termina_en: toIsoOrNull(gTermina),
        esta_activo: Boolean(gActivo),
      };
      const res = await fetch(`${API_URL}/descuentos`, {
        method: "POST",
        headers,
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const t = await res.text().catch(() => "");
        throw new Error(`POST /descuentos ${res.status} ${t}`);
      }

      setGTitulo(""); setGTipo("PORCENTAJE"); setGValor(10);
      setGInicia(""); setGTermina(""); setGActivo(true);

      setOk("Descuento general creado.");
      await load();
      setTab("lista");
    } catch (e) {
      console.error(e);
      setErr("No se pudo crear el descuento general.");
    } finally {
      setSaving(false);
    }
  };

  /* ========== Acciones: borrar / activar ========== */
  // const borrarDescuento = async (id) => {
  //   if (!window.confirm("¿Borrar este descuento?")) return;
  //   try {
  //     // OJO: DELETE es sin /api
  //     const res = await fetch(`${API_URL.replace("/api", "")}/descuentos/${id}`, {
  //       method: "DELETE",
  //       headers,
  //     });
  //     if (!res.ok) {
  //       const t = await res.text().catch(() => "");
  //       throw new Error(`DELETE /descuentos/${id} ${res.status} ${t}`);
  //     }
  //     await load();
  //   } catch (e) {
  //     console.error(e);
  //     alert("No se pudo borrar el descuento.");
  //   }
  // };

  const toggleActivo = async (d) => {
    try {
      const payload = { ...d, esta_activo: !d.esta_activo };
      const res = await fetch(`${API_URL}/descuentos/${d.id}`, {
        method: "PUT",
        headers,
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const t = await res.text().catch(() => "");
        throw new Error(`PUT /descuentos/${d.id} ${res.status} ${t}`);
      }
      await load();
    } catch (e) {
      console.error(e);
      alert("No se pudo actualizar el descuento.");
    }
  };

  /* ========== Mostrar nombre del producto ========== */
  const prodMap = useMemo(() => {
    const m = new Map();
    for (const p of productos) m.set(p.id, p);
    return m;
  }, [productos]);
  const productName = (id) => (id == null ? null : (prodMap.get(id)?.nombre ?? `Producto #${id}`));

  const myProductIds = useMemo(() => new Set(productos.map(p => p.id)), [productos]);
  const misGenerales = descuentos.filter(d => d.id_negocio === idNegocio && d.id_producto == null);
  const misPorProducto = descuentos.filter(d => d.id_producto != null && myProductIds.has(d.id_producto));

  /* ========== UI ========== */
  return (
    <section className="section">
      <div className="container">
        <h1 className="h2">Descuentos</h1>

        {/* Tabs */}
        <div className="formRow" style={{ marginTop: 10 }}>
          <button className={`btn ${tab === "crear" ? "btn-primary" : ""}`} onClick={() => setTab("crear")} type="button">
            Crear producto + descuento
          </button>
          <button className={`btn ${tab === "general" ? "btn-primary" : ""}`} onClick={() => setTab("general")} type="button">
            Descuento general
          </button>
          <button className={`btn ${tab === "lista" ? "btn-primary" : ""}`} onClick={() => setTab("lista")} type="button">
            Mis descuentos
          </button>
        </div>

        {err && <p className="err" role="alert" style={{ marginTop: 10 }}>{err}</p>}
        {ok && <p className="muted" style={{ color: "#047857", marginTop: 10 }}>{ok}</p>}

        {/* ===== Crear Producto + Descuento ===== */}
        {tab === "crear" && (
          <form className="form" onSubmit={crearProductoYDescuento} style={{ marginTop: 14 }}>
            <h3 className="h2" style={{ fontSize: 20 }}>Producto</h3>
            <div className="grid2">
              <div>
                <label className="label">Nombre del producto</label>
                <input className="input" value={pNombre} onChange={(e)=>setPNombre(e.target.value)} placeholder="Ej. Galletas" />
              </div>
              <div>
                <label className="label">Precio (MXN)</label>
                <input className="input" type="number" step="0.01" min="0"
                  value={pPrecioPesos} onChange={(e)=>setPPrecioPesos(e.target.value)} placeholder="Ej. 49.99" />
              </div>
            </div>

            <h3 className="h2" style={{ fontSize: 20, marginTop: 18 }}>Descuento</h3>
            <div className="grid2">
              <div>
                <label className="label">Título</label>
                <input className="input" value={dTitulo} onChange={(e)=>setDTitulo(e.target.value)} placeholder="Ej. 10% de descuento" />
              </div>
              <div>
                <label className="label">Tipo</label>
                <select className="input" value={dTipo} onChange={(e)=>setDTipo(e.target.value)}>
                  <option value="PORCENTAJE">PORCENTAJE (%)</option>
                  <option value="monto_fijo">Monto fijo (MXN)</option>
                </select>
              </div>
            </div>

            <div className="grid3">
              <div>
                <label className="label">Valor</label>
                <input className="input" type="number" min="0" step="0.01"
                  value={dValor} onChange={(e)=>setDValor(e.target.value)}
                  placeholder={dTipo === "PORCENTAJE" ? "Ej. 10" : "Ej. 20"} />
              </div>
              <div>
                <label className="label">Inicia (opcional)</label>
                <input className="input" type="datetime-local" value={dInicia} onChange={(e)=>setDInicia(e.target.value)} />
              </div>
              <div>
                <label className="label">Termina (opcional)</label>
                <input className="input" type="datetime-local" value={dTermina} onChange={(e)=>setDTermina(e.target.value)} />
              </div>
            </div>

            <div className="grid2">
              <div>
                <label className="label">Activo</label>
                <select className="input" value={dActivo ? "si" : "no"} onChange={(e)=>setDActivo(e.target.value === "si")}>
                  <option value="si">Sí</option>
                  <option value="no">No</option>
                </select>
              </div>
            </div>

            <div className="formRow">
              <button className="btn btn-primary" type="submit" disabled={saving || !idNegocio}>
                {saving ? "Creando…" : "Crear producto + descuento"}
              </button>
            </div>
          </form>
        )}

        {/* ===== Descuento general ===== */}
        {tab === "general" && (
          <form className="form" onSubmit={crearDescuentoGeneral} style={{ marginTop: 14 }}>
            <div className="grid2">
              <div>
                <label className="label">Título</label>
                <input className="input" value={gTitulo} onChange={(e)=>setGTitulo(e.target.value)} placeholder="Ej. 10% en toda la tienda" />
              </div>
              <div>
                <label className="label">Tipo</label>
                <select className="input" value={gTipo} onChange={(e)=>setGTipo(e.target.value)}>
                  <option value="PORCENTAJE">PORCENTAJE (%)</option>
                  <option value="monto_fijo">Monto fijo (MXN)</option>
                </select>
              </div>
            </div>

            <div className="grid3">
              <div>
                <label className="label">Valor</label>
                <input className="input" type="number" min="0" step="0.01" value={gValor} onChange={(e)=>setGValor(e.target.value)} />
              </div>
              <div>
                <label className="label">Inicia (opcional)</label>
                <input className="input" type="datetime-local" value={gInicia} onChange={(e)=>setGInicia(e.target.value)} />
              </div>
              <div>
                <label className="label">Termina (opcional)</label>
                <input className="input" type="datetime-local" value={gTermina} onChange={(e)=>setGTermina(e.target.value)} />
              </div>
            </div>

            <div className="grid2">
              <div>
                <label className="label">Activo</label>
                <select className="input" value={gActivo ? "si" : "no"} onChange={(e)=>setGActivo(e.target.value === "si")}>
                  <option value="si">Sí</option>
                  <option value="no">No</option>
                </select>
              </div>
            </div>

            <div className="formRow">
              <button className="btn btn-primary" type="submit" disabled={saving || !idNegocio}>
                {saving ? "Creando…" : "Crear descuento general"}
              </button>
            </div>
          </form>
        )}

        {/* ===== Mis descuentos ===== */}
        {tab === "lista" && (
          <div style={{ marginTop: 14 }}>
            {loading ? (
              <p className="muted">Cargando…</p>
            ) : (
              <>
                <h3 className="h2" style={{ fontSize: 18 }}>Generales del negocio</h3>
                {misGenerales.length === 0 ? (
                  <p className="muted">No tienes descuentos generales.</p>
                ) : (
                  <div className="dealGrid" style={{ gridTemplateColumns: "1fr" }}>
                    {misGenerales.map((d) => (
                      <article key={d.id} className="dealCard">
                        <div className="dealBody">
                          <h4 className="dealTitle">{d.titulo}</h4>
                          <p className="muted">
                            {d.tipo_descuento} · {d.valor_descuento}{d.tipo_descuento === "PORCENTAJE" ? "%" : " MXN"}
                            {" · "}Activo: {d.esta_activo ? "Sí" : "No"}
                            <br />
                            Del {formatDate(d.inicia_en)} al {formatDate(d.termina_en)}
                          </p>
                          <div className="formRow">
                            <button className="btn" onClick={()=>toggleActivo(d)}>
                              {d.esta_activo ? "Desactivar" : "Activar"}
                            </button>
                            
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                )}

                <h3 className="h2" style={{ fontSize: 18, marginTop: 18 }}>Por producto</h3>
                {misPorProducto.length === 0 ? (
                  <p className="muted">No tienes descuentos por producto.</p>
                ) : (
                  <div className="dealGrid" style={{ gridTemplateColumns: "1fr" }}>
                    {misPorProducto.map((d) => (
                      <article key={`p-${d.id}`} className="dealCard">
                        <div className="dealBody">
                          <h4 className="dealTitle">{d.titulo}</h4>
                          <p className="muted">
                            {productName(d.id_producto)} · {d.tipo_descuento} {d.valor_descuento}
                            {d.tipo_descuento === "PORCENTAJE" ? "%" : " MXN"} ·{" "}
                            Activo: {d.esta_activo ? "Sí" : "No"}
                            <br />
                            Del {formatDate(d.inicia_en)} al {formatDate(d.termina_en)}
                          </p>
                          <div className="formRow">
                            <button className="btn" onClick={()=>toggleActivo(d)}>
                              {d.esta_activo ? "Desactivar" : "Activar"}
                            </button>
                            
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
