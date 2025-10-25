// src/pages/categorias/CategoryPage.jsx
import React, { useEffect, useState, useMemo, useCallback } from "react";
import { API_URL, HOST_URL } from "../../config/api"; // Use API_URL or HOST_URL as needed

// Helper function to format date
function fmtDate(iso) {
  if (!iso) return "—";
  try { // Added try-catch for robustness
    const d = new Date(iso);
    return Number.isNaN(d.getTime()) ? "Inválido" : d.toLocaleString('es-MX');
  } catch (e) {
    return "Inválido";
  }
}

// Helper function for discount label
function discountLabel(d) {
  if (!d) return "";
  // Ensure valor_descuento is treated as a number
  const value = Number(d.valor_descuento);
  if (isNaN(value)) return "?"; // Handle invalid value
  return d.tipo_descuento === "porcentaje"
    ? `-${value}%`
    : `-$${value.toFixed(0)} MXN`;
}

// Color palettes for cards
const PALETTE = [
  ["#2563eb", "#60a5fa"], // blue
  ["#16a34a", "#86efac"], // green
  ["#f59e0b", "#fde68a"], // amber
  ["#db2777", "#f472b6"], // pink
  ["#6d28d9", "#8b5cf6"], // purple
];

export default function CategoryPage({ catId, title }) {
  const [loading, setLoading] = useState(false);
  const [items, setItems] = useState([]); // Discounts filtered by category AND active status
  const [err, setErr] = useState("");
  const [allBusinesses, setAllBusinesses] = useState([]); // Full list of businesses
  const [allProducts, setAllProducts] = useState([]);     // Full list of products
  const [open, setOpen] = useState(null); // For the modal

  // Checks if a discount is currently active based on its flags and dates
  const isActiveNow = useCallback((d) => {
    if (!d?.esta_activo) return false; // Must be explicitly active
    const now = new Date();
    const ini = d?.inicia_en ? new Date(d.inicia_en) : null;
    const fin = d?.termina_en ? new Date(d.termina_en) : null;
    if (ini && now < ini) return false; // Hasn't started yet
    if (fin && now > fin) return false; // Already ended
    return true; // Is active and within date range (or dates are null)
  }, []);

  useEffect(() => {
    const run = async () => {
      setLoading(true);
      setErr("");
      setItems([]);
      setAllBusinesses([]);
      setAllProducts([]);
      try {
        // --- Fetch all three data sources in parallel ---
        const [resDiscounts, resBusinesses, resProducts] = await Promise.all([
          fetch(`${API_URL}/descuentos/categoria/${catId}`), // 1. Discounts for the category
          fetch(`${API_URL}/negocios/lista`),             // 2. ALL businesses (assumes API_URL)
          fetch(`${API_URL}/productos`)                    // 3. ALL products (assumes API_URL)
        ]);

        // --- Process Discounts ---
        if (!resDiscounts.ok) {
          // Try to get error message from backend if available
          const errorText = await resDiscounts.text().catch(() => `HTTP error ${resDiscounts.status}`);
          throw new Error(`Error ${resDiscounts.status}: No se pudieron cargar los descuentos. ${errorText}`);
        }
        const dataDiscounts = await resDiscounts.json();
        const rawDiscountList = Array.isArray(dataDiscounts) ? dataDiscounts : [];

        // --- Process Businesses ---
        let fetchedBusinesses = [];
        if (!resBusinesses.ok) {
            console.warn(`Warning: Could not load full business list (${resBusinesses.status})`);
        } else {
            const dataBusinesses = await resBusinesses.json().catch(() => []);
            fetchedBusinesses = Array.isArray(dataBusinesses) ? dataBusinesses : [];
        }
        setAllBusinesses(fetchedBusinesses);

        // --- Process Products ---
        let fetchedProducts = [];
        if (!resProducts.ok) {
            console.warn(`Warning: Could not load full product list (${resProducts.status})`);
        } else {
            const dataProducts = await resProducts.json().catch(() => []);
            fetchedProducts = Array.isArray(dataProducts) ? dataProducts : [];
        }
        setAllProducts(fetchedProducts);

        // --- Filter discounts *after* all data is fetched ---
        const activeList = rawDiscountList.filter(isActiveNow);
        setItems(activeList);

        // **DEBUGGING LOG:** Check what discounts are received and which ones pass the filter
        console.log(`Category ${catId} - Raw Discounts Received:`, rawDiscountList);
        console.log(`Category ${catId} - Active Discounts after filter:`, activeList);
        if (rawDiscountList.length > 0 && activeList.length === 0) {
            console.warn("Discounts were received but none are currently active according to isActiveNow filter.");
        }


      } catch (e) {
        console.error("Error loading category data:", e);
        setErr(e.message || "No se pudieron cargar los datos.");
        // Ensure lists are cleared on error
        setItems([]);
        setAllBusinesses([]);
        setAllProducts([]);
      } finally {
        setLoading(false);
      }
    };
    run();
  }, [catId, isActiveNow]); // Dependencies are correct

  // --- Maps for quick lookups (created from full lists) ---
  const businessMapById = useMemo(() =>
    new Map(allBusinesses.map(b => [b.id, b])), // Store the full business object
  [allBusinesses]);

  const productMapById = useMemo(() =>
    new Map(allProducts.map(p => [p.id, p])),   // Store the full product object
  [allProducts]);

  // --- Improved function to get business name ---
  const getBusinessInfo = (discount) => {
    if (!discount) return { id: null, nombre: "Desconocido" };

    // Case 1: Direct business link
    if (discount.id_negocio != null) {
      const negocio = businessMapById.get(discount.id_negocio);
      return negocio ? { id: negocio.id, nombre: negocio.nombre } : { id: discount.id_negocio, nombre: `Negocio #${discount.id_negocio}` };
    }

    // Case 2: Link via product
    if (discount.id_producto != null) {
      const producto = productMapById.get(discount.id_producto);
      // Check if product exists and has a business ID
      if (producto && producto.id_negocio != null) {
        const negocio = businessMapById.get(producto.id_negocio);
        return negocio ? { id: negocio.id, nombre: negocio.nombre } : { id: producto.id_negocio, nombre: `Negocio #${producto.id_negocio}` };
      }
    }

    // Case 3: Could not determine business (should be rare if data is consistent)
    return { id: null, nombre: "General" };
  };

  // Function to get product name (uses map)
  const getProdName = (id_producto) =>
    id_producto != null ? (productMapById.get(id_producto)?.nombre ?? `Producto #${id_producto}`) : "N/A";


  return (
    <section className="section">
      <div className="container">
        {/* Header */}
        <header style={{display:"flex",justifyContent:"space-between",alignItems:"baseline",gap:12, marginBottom:16}}>
          <h1 className="h1" style={{margin:0}}>{title}</h1>
          <a className="link" href="#/catalogo">← Volver al catálogo</a>
        </header>

        {/* Error Message */}
        {err && <p className="err" role="alert">{err}</p>}

        {/* Loading / No Items / Grid */}
        {loading ? (
          <p className="muted">Cargando…</p>
        ) : items.length === 0 && !err ? ( // Show 'no items' only if there wasn't an error during fetch
          <p className="muted">No hay descuentos activos en esta categoría por el momento.</p>
        ) : items.length > 0 ? ( // Only render grid if items exist
          <div className="dealGrid">
            {items.map((d, i) => { // 'd' is the original discount object
              const [c1, c2] = PALETTE[i % PALETTE.length];
              const businessInfo = getBusinessInfo(d); // Get { id, nombre } of the relevant business
              return (
                <article key={d.id} className="dealCard">
                  <div className="dealTop" style={{ background: `linear-gradient(90deg, ${c1}, ${c2})` }}>
                    <span className="dealBadge">Oferta</span>
                  </div>
                  <div className="dealBody">
                    <h4 className="dealTitle">{d.titulo || "Descuento"}</h4>
                    {/* Display the determined business name */}
                    <p className="dealBiz" style={{marginTop:6}}>
                      {businessInfo.nombre}
                    </p>
                    {/* Display product name if applicable */}
                    {d.id_producto != null && (
                      <p className="muted" style={{marginTop:2, fontSize: '0.9em'}}>
                        <i>{getProdName(d.id_producto)}</i>
                      </p>
                    )}
                    <button className="btn btn-block" style={{marginTop:10}} onClick={() => setOpen(d)}>
                      Ver más
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        ) : null /* Render nothing if loading is false, no error, but items is still empty (shouldn't happen often) */ }
      </div>

      {/* Modal (uses getBusinessInfo and getProdName) */}
      {open && (() => { // Use IIFE to calculate modal info once
          const businessInfoModal = getBusinessInfo(open);
          const isActive = isActiveNow(open); // Check current status for modal
          return (
            <div onClick={() => setOpen(null)} style={{position:"fixed", inset:0, background:"rgba(0,0,0,.5)", display:"flex", alignItems:"center", justifyContent:"center", padding:16, zIndex:50, backdropFilter: 'blur(3px)'}}>
              <div onClick={(e)=>e.stopPropagation()} style={{width:"min(500px, 90vw)", background:"#fff", borderRadius:12, padding:"1.5rem", boxShadow:"0 8px 25px rgba(0,0,0,.15)"}}>
                 {/* Modal Header */}
                 <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #eee', paddingBottom: '0.5rem', marginBottom: '1rem'}}>
                     <h3 style={{marginTop:0, marginBottom:0}}>{open.titulo}</h3>
                     <span className="dealBadge" style={{position: 'static', transform: 'none', fontSize: '1em', padding: '0.3rem 0.6rem'}}>
                        {discountLabel(open)}
                     </span>
                 </div>
                 {/* Modal Body */}
                 <div>
                   <div style={{display:"grid", gridTemplateColumns:"120px 1fr", rowGap:8, alignItems: 'center'}}>
                      <span className="muted">Negocio:</span>
                      <strong>{businessInfoModal.nombre}</strong>

                      {open.id_producto != null && ( <> <span className="muted">Producto:</span> <span>{getProdName(open.id_producto)}</span> </> )}

                      <span className="muted">Tipo:</span>
                      <span>{open.tipo_descuento === "PORCENTAJE" ? "PORCENTAJE" : "Monto fijo"}</span>

                      <span className="muted">Vigencia:</span>
                      <span>{fmtDate(open.inicia_en)} al {fmtDate(open.termina_en)}</span>

                      <span className="muted">Estado:</span>
                      {/* Show more detailed status */}
                      <span>{isActive ? "Activo ahora ✅" : (open.esta_activo ? "Activo (programado o expirado)" : "Inactivo ❌")}</span>
                   </div>
                 </div>
                 {/* Modal Footer */}
                 <div style={{display:"flex", justifyContent:"flex-end", marginTop: '1.5rem', borderTop: '1px solid #eee', paddingTop: '1rem'}}>
                   <button className="btn" onClick={()=>setOpen(null)}>Cerrar</button>
                 </div>
              </div>
            </div>
          );
      })()} {/* End IIFE */}
    </section>
  );
}

// Styles (No changes)
const tableHeaderStyle = { /* ... */ };
const tableCellStyle = { /* ... */ };