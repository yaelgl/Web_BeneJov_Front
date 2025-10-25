// // src/pages/AdminDashboard.js
// import React, { useEffect, useState } from "react";
// import { HOST_URL } from "../config/api";
// import { authFetch } from "../utils/http";
// // No necesitamos 'useAuth' aquí, ya que el Admin no está atado a un 'idNegocio'

// export default function AdminDashboard(){
//   const [loading, setLoading] = useState(true);
//   const [usuarios, setUsuarios] = useState([]); // Empezamos con un array vacío
//   const [error, setError] = useState("");

//   useEffect(() => {
//     // Esta función se llama sola al cargar el componente
//     (async () => {
//       try {
//         // Usamos el endpoint que me diste.
//         // authFetch es vital porque esta ruta está protegida.
//         const res = await authFetch(`${HOST_URL}/usuarios/lista`);
//         const data = await res.json();
        
//         if (!res.ok) {
//             // Esto capturará errores si el token es inválido o no es Admin (401/403)
//             throw new Error(data?.mensaje || "No tienes permiso para ver esta información");
//         }
        
//         // Guardamos la lista completa de usuarios
//         setUsuarios(data);

//       } catch (e) {
//         setError(e.message);
//       } finally { 
//         setLoading(false); 
//       }
//     })();
//   }, []); // El array vacío '[]' asegura que esto se ejecute solo una vez

//   if (loading) return <section className="section"><div className="container">Cargando…</div></section>;
//   if (error)   return <section className="section"><div className="container err">{error}</div></section>;

//   return (
//     <section className="section">
//       <div className="container">
//         <h1 className="h2">Dashboard de Administrador</h1>
//         <p className="muted">Bienvenido. Aquí tienes un resumen del sistema.</p>
        
//         <div className="dealGrid" style={{marginTop:12}}>
//           <article className="dealCard">
//             {/* Reutilizamos el mismo estilo de tarjeta */}
//             <div className="dealTop" style={{background:"linear-gradient(90deg,#6d28d9,#8b5cf6)"}} />
//             <div className="dealBody">
//               <h4 className="dealTitle">Total de Usuarios Registrados:</h4>
              
//               {/* La métrica clave: el largo del array de usuarios */}
//               <p className="h2" style={{margin:0}}>{usuarios.length}</p>
//             </div>
//           </article>

//           {/* Puedes agregar más tarjetas aquí (ej. Total de Negocios)
//           <article className="dealCard">
//             ...
//           </article>
//           */}

//         </div>
//       </div>
//     </section>
//   );
// }


// src/pages/AdminDashboard.js
import React, { useEffect, useState } from "react";
import { HOST_URL, API_URL } from "../config/api";
import { useAuth } from "../auth";

export default function AdminDashboard(){
  const { token } = useAuth();
  const [loading, setLoading] = useState(true);
  const [usuarios, setUsuarios] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!token) {
      setError("Necesitas iniciar sesión como administrador.");
      setLoading(false);
      return;
    }

    const headers = {
      "Accept": "application/json",
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`,
    };

    (async () => {
      setLoading(true);
      setError("");

      // 1) Primero prueba la ruta sin /api (HOST_URL)
      let res = await fetch(`${HOST_URL}/usuarios/lista`, { headers });
      // 2) Si falla (401/404), intenta versión con /api por si el servidor la movió
      if (!res.ok) {
        const backup = await fetch(`${API_URL.replace("/api","")}/usuarios/lista`, { headers });
        if (backup.ok) {
          res = backup;
        }
      }

      try {
        const data = await res.json().catch(() => null);
        if (!res.ok) {
          // Mensaje más claro según status
          if (res.status === 401) {
            throw new Error("No autorizado. Verifica que tu token siga vigente o que tu usuario tenga rol de administrador.");
          }
          if (res.status === 403) {
            throw new Error("Prohibido. Este endpoint requiere permisos de administrador.");
          }
          throw new Error(data?.mensaje || "No se pudo cargar la lista de usuarios.");
        }
        setUsuarios(Array.isArray(data) ? data : []);
      } catch (e) {
        setError(e.message || "Error al cargar usuarios.");
      } finally {
        setLoading(false);
      }
    })();
  }, [token]);

  if (loading) return <section className="section"><div className="container">Cargando…</div></section>;
  if (error)   return <section className="section"><div className="container err">{error}</div></section>;

  return (
    <section className="section">
      <div className="container">
        <h1 className="h2">Dashboard de Administrador</h1>
        <p className="muted">Resumen del sistema.</p>

        <div className="dealGrid" style={{marginTop:12}}>
          <article className="dealCard">
            <div className="dealTop" style={{background:"linear-gradient(90deg,#6d28d9,#8b5cf6)"}} />
            <div className="dealBody">
              <h4 className="dealTitle">Total de usuarios</h4>
              <p className="h2" style={{margin:0}}>{usuarios.length}</p>
            </div>
          </article>
        </div>

        {/* Lista simple (opcional) */}
        {usuarios.length > 0 && (
          <div style={{marginTop:16}}>
            <h3 className="h2" style={{fontSize:18}}>Usuarios</h3>
            <div style={{display:"grid", gap:8}}>
              {usuarios.map((u, i) => (
                <div key={i} style={{display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:8, padding:"8px 12px", border:"1px solid #eee", borderRadius:8}}>
                  <div><b>Nombre:</b> {u?.Nombre || u?.nombre || "—"} {u?.Apellidos || u?.apellidos || ""}</div>
                  <div><b>Correo:</b> {u?.Correo || u?.correo || "—"}</div>
                  <div><b>Tel:</b> {u?.Telefono || u?.telefono || "—"}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
