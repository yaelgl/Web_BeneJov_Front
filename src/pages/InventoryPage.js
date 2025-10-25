import React, { useEffect, useMemo, useState } from "react";
import { useAuth } from "../auth";
import { API_URL } from "../config/api";
import { authFetch } from "../utils/http";

// ---- Helpers de formato ----
const fmtMXN = new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN" });
const toPesos = (centavos) => (Number(centavos || 0) / 100).toFixed(2);
const toCentavos = (pesos) => Math.round(Number(pesos || 0) * 100);

// Entrada de precio en pesos (solo UI)
function PriceInput({ value, onChange, ...props }) {
  // value llega en pesos (string o number)
  return (
    <input
      className="input"
      inputMode="decimal"
      placeholder="0.00"
      value={value}
      onChange={(e) => {
        // permitimos 2 decimales
        const v = e.target.value.replace(/[^0-9.,]/g, "").replace(",", ".");
        if (/^\d*\.?\d{0,2}$/.test(v) || v === "") onChange(v);
      }}
      {...props}
    />
  );
}

export default function InventoryPage() {
  const { user } = useAuth();
  const idNegocio = user?.id_negocio ?? user?.idNegocio ?? null;

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  // ---- Crear producto (form superior simple) ----
  const [nuevoNombre, setNuevoNombre] = useState("");
  const [nuevoPrecioPesos, setNuevoPrecioPesos] = useState("");
  const [nuevoStock, setNuevoStock] = useState("");
  const [nuevoActivo, setNuevoActivo] = useState(true);
  const [creating, setCreating] = useState(false);

  // ---- Edición en línea por fila ----
  const [editingId, setEditingId] = useState(null);
  const [editNombre, setEditNombre] = useState("");
  const [editPrecioPesos, setEditPrecioPesos] = useState("");
  const [editStock, setEditStock] = useState("");
  const [editActivo, setEditActivo] = useState(true);
  const [saving, setSaving] = useState(false);

  // ---- Agregar descuento en línea por fila ----
  const [discountRow, setDiscountRow] = useState(null);
  const [dTitulo, setDTitulo] = useState("");
  const [dTipo, setDTipo] = useState("porcentaje"); // "porcentaje" | "fijo"
  const [dValor, setDValor] = useState("");
  const [dStart, setDStart] = useState("");
  const [dEnd, setDEnd] = useState("");
  const [dActivo, setDActivo] = useState(true);
  const [postingDiscount, setPostingDiscount] = useState(false);

  const canUse = useMemo(() => Boolean(idNegocio), [idNegocio]);

  useEffect(() => {
    if (!canUse) {
      setLoading(false);
      return;
    }
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [canUse]);

  async function load() {
    setErr("");
    setLoading(true);
    try {
      const res = await authFetch(`${API_URL}/productos/negocio/${idNegocio}`);
      if (!res.ok) {
        let m = "No se pudieron cargar los productos.";
        try {
          const j = await res.json();
          m = j?.mensaje || j?.error || m;
        } catch {}
        throw new Error(m);
      }
      const data = await res.json();
      setItems(Array.isArray(data) ? data : []);
    } catch (e) {
      setErr(e.message || "Error al cargar inventario.");
    } finally {
      setLoading(false);
    }
  }

  // ---- Crear producto (precio en pesos → centavos) ----
  async function createProduct(e) {
    e.preventDefault();
    if (!nuevoNombre.trim()) return alert("Nombre requerido");
    if (!nuevoPrecioPesos) return alert("Precio en pesos requerido");

    setCreating(true);
    try {
      const payload = {
        id_negocio: idNegocio,                                  // <- lo pone el backend
        nombre: nuevoNombre.trim(),
        precio_centavos: toCentavos(nuevoPrecioPesos),          // <- convertir
        stock_cantidad: Number(nuevoStock || 0),
        esta_activo: Boolean(nuevoActivo),
      };
      const res = await authFetch(`${API_URL}/productos`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        let m = "No se pudo crear el producto.";
        try {
          const j = await res.json();
          m = j?.mensaje || m;
        } catch {}
        throw new Error(m);
      }
      // recargar
      setNuevoNombre("");
      setNuevoPrecioPesos("");
      setNuevoStock("");
      setNuevoActivo(true);
      load();
    } catch (e) {
      alert(e.message || "Error al crear producto.");
    } finally {
      setCreating(false);
    }
  }

  // ---- Iniciar edición para una fila ----
  function startEdit(row) {
    setEditingId(row.id);
    setEditNombre(row.nombre || "");
    setEditPrecioPesos(toPesos(row.precio_centavos || 0));
    setEditStock(String(row.stock_cantidad ?? ""));
    setEditActivo(Boolean(row.esta_activo));
  }
  function cancelEdit() {
    setEditingId(null);
    setEditNombre("");
    setEditPrecioPesos("");
    setEditStock("");
    setEditActivo(true);
  }

  // ---- Guardar edición (PUT) ----
  async function saveEdit(id) {
    if (!editNombre.trim()) return alert("Nombre requerido");
    if (!editPrecioPesos) return alert("Precio requerido");

    setSaving(true);
    try {
      const payload = {
        id_negocio: idNegocio,                             // ← el backend lo requiere en PUT
        nombre: editNombre.trim(),
        precio_centavos: toCentavos(editPrecioPesos),      // ← convertir a centavos
        stock_cantidad: Number(editStock || 0),
        esta_activo: Boolean(editActivo),
      };
      const res = await authFetch(`${API_URL}/productos/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        let m = "No se pudo guardar.";
        try {
          const j = await res.json();
          m = j?.mensaje || m;
        } catch {}
        throw new Error(m);
      }
      cancelEdit();
      load();
    } catch (e) {
      alert(e.message || "Error al guardar.");
    } finally {
      setSaving(false);
    }
  }

  // ---- Borrar (DELETE) ----
  async function removeProduct(id) {
    if (!window.confirm("¿Borrar este producto?")) return;
    try {
      const res = await authFetch(`${API_URL}/productos/${id}`, { method: "DELETE" });
      if (!res.ok) {
        let m = "No se pudo borrar.";
        try {
          const j = await res.json();
          m = j?.mensaje || m;
        } catch {}
        throw new Error(m);
      }
      load();
    } catch (e) {
      alert(e.message || "Error al borrar.");
    }
  }

  // ---- Descuento: abrir/cerrar form por fila ----
  function openDiscountForm(row) {
    setDiscountRow(row.id);
    setDTitulo("");
    setDTipo("porcentaje");
    setDValor("");
    setDStart("");
    setDEnd("");
    setDActivo(true);
  }
  function cancelDiscount() {
    setDiscountRow(null);
    setDTitulo("");
    setDTipo("porcentaje");
    setDValor("");
    setDStart("");
    setDEnd("");
    setDActivo(true);
  }

  // ---- Enviar descuento ----
  async function submitDiscount(e) {
    e.preventDefault();
    if (!discountRow) return;
    if (!dTitulo.trim()) return alert("Título de descuento requerido.");
    if (!dValor) return alert("Valor de descuento requerido.");

    setPostingDiscount(true);
    try {
      const payload = {
        id_negocio: null,                 // ← O puedes enviar null si quieres “general”
        id_producto: discountRow,              // ← descuento para el producto de la fila
        titulo: dTitulo.trim(),
        tipo_descuento: dTipo,                 // "porcentaje" o "fijo" (si tu backend soporta)
        valor_descuento: Number(dValor),
        inicia_en: dStart ? new Date(dStart).toISOString() : null,
        termina_en: dEnd ? new Date(dEnd).toISOString() : null,
        esta_activo: Boolean(dActivo),
      };
      const res = await authFetch(`${API_URL}/descuentos`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        let m = "No se pudo crear el descuento.";
        try {
          const j = await res.json();
          m = j?.mensaje || m;
        } catch {}
        throw new Error(m);
      }
      cancelDiscount();
      // Si después quieres recargar una lista de descuentos, hazlo aquí.
      alert("Descuento agregado.");
    } catch (e) {
      alert(e.message || "Error al agregar descuento.");
    } finally {
      setPostingDiscount(false);
    }
  }

  // ---- UI ----
  if (!canUse) {
    return (
      <section className="section">
        <div className="container">
          <h1 className="h2">Inventario</h1>
          <p className="muted">No tienes un negocio enlazado a tu cuenta todavía.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="section">
      <div className="container">
        <h1 className="h2">Inventario</h1>

        {/* Crear producto */}
        <form className="form" onSubmit={createProduct} style={{ margin: "16px 0 24px" }}>
          <div className="grid3">
            <div>
              <label className="label">Nombre</label>
              <input className="input" value={nuevoNombre} onChange={(e)=>setNuevoNombre(e.target.value)} />
            </div>
            <div>
              <label className="label">Precio (MXN)</label>
              <PriceInput value={nuevoPrecioPesos} onChange={setNuevoPrecioPesos} />
            </div>
            <div>
              <label className="label">Stock</label>
              <input className="input" inputMode="numeric" value={nuevoStock}
                     onChange={(e)=> setNuevoStock(e.target.value.replace(/\D/g,""))} />
            </div>
          </div>
          <div className="formRow">
            <label>
              <input type="checkbox" checked={nuevoActivo} onChange={(e)=> setNuevoActivo(e.target.checked)} />
              {" "}Activo
            </label>
            <button className="btn btn-primary" type="submit" disabled={creating}>
              {creating ? "Agregando..." : "Agregar producto"}
            </button>
          </div>
        </form>

        {/* Tabla de productos */}
        <div style={{ overflowX:"auto" }}>
          <table style={{ width:"100%", borderCollapse:"collapse", background:"#fff", borderRadius:12, overflow:"hidden", border:"1px solid #eee" }}>
            <thead style={{ background:"#f3f4f6" }}>
              <tr>
                <th style={th}>ID</th>
                <th style={th}>Nombre</th>
                <th style={th}>Precio</th>
                <th style={th}>Stock</th>
                <th style={th}>Activo</th>
                <th style={th}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {loading && (
                <tr><td style={td} colSpan={6}>Cargando...</td></tr>
              )}
              {err && !loading && (
                <tr><td style={td} colSpan={6} className="err">{err}</td></tr>
              )}
              {!loading && !err && items.length === 0 && (
                <tr><td style={td} colSpan={6}>Sin productos aún.</td></tr>
              )}

              {!loading && !err && items.map(row => {
                const isEditing = editingId === row.id;
                const showDiscountForm = discountRow === row.id;

                return (
                  <React.Fragment key={row.id}>
                    <tr>
                      <td style={td}>{row.id}</td>
                      <td style={td}>
                        {isEditing ? (
                          <input className="input" value={editNombre} onChange={(e)=> setEditNombre(e.target.value)} />
                        ) : (
                          row.nombre
                        )}
                      </td>
                      <td style={td}>
                        {isEditing ? (
                          <PriceInput value={editPrecioPesos} onChange={setEditPrecioPesos} />
                        ) : (
                          fmtMXN.format(Number(row.precio_centavos || 0) / 100)
                        )}
                      </td>
                      <td style={td}>
                        {isEditing ? (
                          <input className="input" inputMode="numeric" value={editStock}
                                 onChange={(e)=> setEditStock(e.target.value.replace(/\D/g,""))} />
                        ) : (
                          row.stock_cantidad ?? 0
                        )}
                      </td>
                      <td style={td}>
                        {isEditing ? (
                          <input type="checkbox" checked={editActivo} onChange={(e)=> setEditActivo(e.target.checked)} />
                        ) : (
                          row.esta_activo ? "Sí" : "No"
                        )}
                      </td>
                      <td style={td}>
                        {!isEditing ? (
                          <div className="formRow">
                            <button className="btn btn-sm" onClick={()=> startEdit(row)}>Editar</button>
                            <button className="btn btn-sm" onClick={()=> removeProduct(row.id)}>Borrar</button>
                            <button className="btn btn-sm" onClick={()=> openDiscountForm(row)}>Agregar descuento</button>
                          </div>
                        ) : (
                          <div className="formRow">
                            <button className="btn btn-sm btn-primary" disabled={saving} onClick={()=> saveEdit(row.id)}>
                              {saving ? "Guardando..." : "Guardar"}
                            </button>
                            <button className="btn btn-sm" type="button" onClick={cancelEdit}>Cancelar</button>
                          </div>
                        )}
                      </td>
                    </tr>

                    {/* Fila extra de formulario de descuento para ESTA fila */}
                    {showDiscountForm && (
                      <tr>
                        <td style={td} colSpan={6}>
                          <form className="form" onSubmit={submitDiscount}>
                            <div className="grid3">
                              <div>
                                <label className="label">Título</label>
                                <input className="input" value={dTitulo} onChange={(e)=> setDTitulo(e.target.value)} />
                              </div>
                              <div>
                                <label className="label">Tipo</label>
                                <select className="input" value={dTipo} onChange={(e)=> setDTipo(e.target.value)}>
                                  <option value="porcentaje">Porcentaje (%)</option>
                                  <option value="fijo">Fijo (MXN)</option>
                                </select>
                              </div>
                              <div>
                                <label className="label">Valor</label>
                                <input className="input" inputMode="decimal" placeholder={dTipo === "porcentaje" ? "Ej. 10" : "Ej. 50"}
                                       value={dValor}
                                       onChange={(e)=> {
                                         const v = e.target.value.replace(/[^0-9.]/g, "");
                                         if (/^\d*\.?\d{0,2}$/.test(v) || v==="") setDValor(v);
                                       }} />
                              </div>
                            </div>

                            <div className="grid3">
                              <div>
                                <label className="label">Inicia (opcional)</label>
                                <input className="input" type="datetime-local" value={dStart} onChange={(e)=> setDStart(e.target.value)} />
                              </div>
                              <div>
                                <label className="label">Termina (opcional)</label>
                                <input className="input" type="datetime-local" value={dEnd} onChange={(e)=> setDEnd(e.target.value)} />
                              </div>
                              <div style={{ display:"flex", alignItems:"flex-end" }}>
                                <label>
                                  <input type="checkbox" checked={dActivo} onChange={(e)=> setDActivo(e.target.checked)} />
                                  {" "}Activo
                                </label>
                              </div>
                            </div>

                            <div className="formRow">
                              <button className="btn btn-primary" type="submit" disabled={postingDiscount}>
                                {postingDiscount ? "Agregando..." : "Agregar descuento"}
                              </button>
                              <button className="btn" type="button" onClick={cancelDiscount}>Cancelar</button>
                            </div>
                          </form>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

const th = { textAlign:"left", padding:"10px 12px", fontWeight:700, borderBottom:"1px solid #e5e7eb", color:"#111827" };
const td = { padding:"10px 12px", borderBottom:"1px solid #f1f5f9", verticalAlign:"top" };
