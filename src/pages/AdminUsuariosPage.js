// // src/pages/AdminUsuariosPage.jsx
// import React, { useEffect, useState, useMemo, useCallback } from "react";
// import { API_URL, HOST_URL } from "../config/api";
// import { authFetch } from "../utils/http";

// // --- Componente del Formulario de Edición ---
// function EditUserForm({ user, numeroTarjeta, onSave, onCancel, onDelete }) {
//   const [formData, setFormData] = useState({
//     nombre: user.nombre || '',
//     apellidos: user.apellidos || '',
//     correo: user.correo || '',
//     telefono: user.telefono || '',
//     curp: user.curp || '',
//     direccion: user.direccion || '', // Asume que la API devuelve 'direccion'
//   });
//   const [isSaving, setIsSaving] = useState(false);
//   const [formError, setFormError] = useState('');

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setFormError('');
//     setIsSaving(true);
//     try {
//       await onSave(user.id, formData); // Llama a la prop onSave
//     } catch (error) {
//       setFormError(error.message || 'Error al guardar.');
//     } finally {
//       setIsSaving(false);
//     }
//   };

//   const handleDeleteClick = () => {
//     onDelete(user.id); // Llama a la prop onDelete
//   };

//   return (
//     <tr style={{ backgroundColor: '#f0f0f0' }}>
//       <td colSpan="8" style={{ padding: '1.5rem', borderBottom: '2px solid #ddd' }}> {/* Ajustado a 8 columnas */}
//         <form onSubmit={handleSubmit}>
//           <h4 style={{ marginTop: 0, marginBottom: '1rem', borderBottom: '1px solid #ccc', paddingBottom: '0.5rem' }}>
//             Editando Usuario ID: {user.id} ({user.tipoUsuario || 'Rol desconocido'})
//           </h4>
//           {formError && <p className="err" role="alert">{formError}</p>}
//           <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
//             {/* Campos del formulario */}
//             <div>
//               <label className="label" htmlFor={`nombre-${user.id}`}>Nombre</label>
//               <input id={`nombre-${user.id}`} name="nombre" className="input" value={formData.nombre} onChange={handleChange} />
//             </div>
//             <div>
//               <label className="label" htmlFor={`apellidos-${user.id}`}>Apellidos</label>
//               <input id={`apellidos-${user.id}`} name="apellidos" className="input" value={formData.apellidos} onChange={handleChange} />
//             </div>
//             <div>
//               <label className="label" htmlFor={`correo-${user.id}`}>Correo</label>
//               <input id={`correo-${user.id}`} name="correo" type="email" className="input" value={formData.correo} onChange={handleChange} />
//             </div>
//             <div>
//               <label className="label" htmlFor={`telefono-${user.id}`}>Teléfono</label>
//               <input id={`telefono-${user.id}`} name="telefono" className="input" value={formData.telefono} onChange={handleChange} />
//             </div>
//             <div>
//               <label className="label" htmlFor={`curp-${user.id}`}>CURP</label>
//               <input id={`curp-${user.id}`} name="curp" className="input" value={formData.curp} onChange={handleChange} maxLength="18" />
//             </div>
//             <div>
//               <label className="label" htmlFor={`direccion-${user.id}`}>Dirección</label>
//               <input id={`direccion-${user.id}`} name="direccion" className="input" value={formData.direccion} onChange={handleChange} />
//             </div>
//             <div>
//                 <label className="label">No. Tarjeta (No editable)</label>
//                 <input className="input" value={numeroTarjeta || 'N/A'} disabled readOnly/>
//             </div>
//           </div>
//           {/* Botones de acción del formulario */}
//           <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
//             <div>
//               <button className="btn btn-primary" type="submit" disabled={isSaving}>
//                 {isSaving ? 'Guardando...' : 'Guardar Cambios'}
//               </button>
//               <button className="btn" type="button" onClick={onCancel} style={{ marginLeft: '0.5rem' }} disabled={isSaving}>
//                 Cancelar
//               </button>
//             </div>
//             <button
//               className="btn btn-danger"
//               type="button"
//               onClick={handleDeleteClick}
//               disabled={isSaving}
//               style={{ background: '#dc3545', color: 'white', border: 'none' }}
//             >
//               Borrar Usuario
//             </button>
//           </div>
//         </form>
//       </td>
//     </tr>
//   );
// }

// // --- Componente del Formulario de Registro ---
// function RegisterUserForm({ onRegister, onCancel }) {
//   const [formData, setFormData] = useState({
//     nombre: '', apellidos: '', correo: '', telefono: '', curp: '', direccion: '', tipo_usuario: 'ADMIN',
//   });
//   const [isRegistering, setIsRegistering] = useState(false);
//   const [formError, setFormError] = useState('');

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setFormError('');
//     if (!formData.correo || !formData.nombre || !formData.apellidos || !formData.curp) {
//         setFormError('Por favor, completa Nombre, Apellidos, Correo y CURP.'); return;
//     }
//     setIsRegistering(true);
//     try {
//       await onRegister(formData); // Llama a la prop onRegister
//     } catch (error) {
//       setFormError(error.message || 'Error al registrar.');
//     } finally {
//       setIsRegistering(false);
//     }
//   };

//   return (
//     <div style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '1.5rem', marginBottom: '1rem', backgroundColor: '#f8f9fa' }}>
//       <h3 className="h2" style={{ marginTop: 0, fontSize: '1.2rem' }}>Registrar Nuevo Usuario</h3>
//       {formError && <p className="err" role="alert">{formError}</p>}
//       <form onSubmit={handleSubmit}>
//         <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
//           {/* Campos del formulario de registro */}
//           <div>
//             <label className="label" htmlFor="reg-nombre">Nombre *</label>
//             <input id="reg-nombre" name="nombre" className="input" value={formData.nombre} onChange={handleChange} required />
//           </div>
//           <div>
//             <label className="label" htmlFor="reg-apellidos">Apellidos *</label>
//             <input id="reg-apellidos" name="apellidos" className="input" value={formData.apellidos} onChange={handleChange} required />
//           </div>
//           <div>
//             <label className="label" htmlFor="reg-correo">Correo *</label>
//             <input id="reg-correo" name="correo" type="email" className="input" value={formData.correo} onChange={handleChange} required />
//           </div>
//           <div>
//             <label className="label" htmlFor="reg-telefono">Teléfono</label>
//             <input id="reg-telefono" name="telefono" className="input" value={formData.telefono} onChange={handleChange} />
//           </div>
//           <div>
//             <label className="label" htmlFor="reg-curp">CURP *</label>
//             <input id="reg-curp" name="curp" className="input" value={formData.curp} onChange={handleChange} maxLength="18" required />
//           </div>
//           <div>
//             <label className="label" htmlFor="reg-direccion">Dirección</label>
//             <input id="reg-direccion" name="direccion" className="input" value={formData.direccion} onChange={handleChange} />
//           </div>
//           <div>
//             <label className="label" htmlFor="reg-tipo_usuario">Tipo de Usuario *</label>
//             <select id="reg-tipo_usuario" name="tipo_usuario" className="input" value={formData.tipo_usuario} onChange={handleChange} required>
//               <option value="ADMIN">Administrador</option>
//               <option value="NEGOCIO">Negocio</option>
//               {/* <option value="JOVEN">Joven</option> */}
//             </select>
//           </div>
//         </div>
//         <p className="muted" style={{ fontSize: '0.9em', marginTop: '0.5rem' }}>
//           La contraseña predeterminada será: `BeneJoven2025!`
//         </p>
//         <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem' }}>
//           <button className="btn btn-primary" type="submit" disabled={isRegistering}>
//             {isRegistering ? 'Registrando...' : 'Registrar Usuario'}
//           </button>
//           <button className="btn" type="button" onClick={onCancel} disabled={isRegistering}>
//             Cancelar
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// }

// // Función auxiliar para formatear fecha
// function formatBirthDate(isoDateString) {
//   if (!isoDateString) return "N/A";
//   try {
//     const date = new Date(isoDateString);
//     if (isNaN(date.getTime())) return "Fecha inválida";
//     return date.toLocaleDateString('es-MX', { year: 'numeric', month: '2-digit', day: '2-digit' });
//   } catch (e) { return "Fecha inválida"; }
// }

// // --- Componente Principal de la Página ---
// export default function AdminUsuariosPage() {
//   const [loading, setLoading] = useState(true);
//   const [usuarios, setUsuarios] = useState([]); // Lista completa original
//   const [tarjetas, setTarjetas] = useState([]);
//   const [error, setError] = useState("");
//   const [editingUser, setEditingUser] = useState(null); // Usuario en edición
//   const [showRegisterForm, setShowRegisterForm] = useState(false); // Visibilidad form registro
//   const [searchTerm, setSearchTerm] = useState(""); // Término de búsqueda
//   const [currentPage, setCurrentPage] = useState(1); // Página actual
//   const itemsPerPage = 10; // Elementos por página

//   // Cargar datos iniciales
//   const loadData = useCallback(async () => {
//     setLoading(true); setError("");
//     try {
//       const [resUsuarios, resTarjetas] = await Promise.all([
//         authFetch(`${HOST_URL}/usuarios/lista`), // Asegúrate que devuelva 'tipoUsuario' y 'direccion'
//         authFetch(`${HOST_URL}/tarjetas/lista`),
//       ]);
//       if (!resUsuarios.ok) throw new Error(`Error usuarios: ${resUsuarios.statusText}`);
//       const dataUsuarios = await resUsuarios.json();
//       setUsuarios(Array.isArray(dataUsuarios) ? dataUsuarios : []);
//       if (!resTarjetas.ok) throw new Error(`Error tarjetas: ${resTarjetas.statusText}`);
//       const dataTarjetas = await resTarjetas.json();
//       setTarjetas(Array.isArray(dataTarjetas) ? dataTarjetas : []);
//     } catch (e) { setError(e.message || "No se pudieron cargar los datos."); setUsuarios([]); setTarjetas([]); }
//     finally { setLoading(false); }
//   }, []);

//   useEffect(() => { loadData(); }, [loadData]);

//   // Mapa para buscar tarjetas por id_usuario
//   const tarjetaMap = useMemo(() => {
//     const map = new Map();
//     tarjetas.forEach(tarjeta => {
//       if (tarjeta.id_usuario && tarjeta.numero_tarjeta) {
//         map.set(tarjeta.id_usuario, tarjeta.numero_tarjeta);
//       }
//     }); return map;
//   }, [tarjetas]);

//   // Filtrar usuarios según el término de búsqueda
//   const filteredUsers = useMemo(() => {
//     if (!searchTerm) return usuarios;
//     const lowerSearchTerm = searchTerm.toLowerCase();
//     return usuarios.filter(user =>
//       Object.values(user).some(val =>
//         String(val).toLowerCase().includes(lowerSearchTerm)
//       )
//     );
//   }, [usuarios, searchTerm]);

//   // Calcular usuarios para la página actual
//   const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
//   const paginatedUsers = useMemo(() => {
//     const startIndex = (currentPage - 1) * itemsPerPage;
//     return filteredUsers.slice(startIndex, startIndex + itemsPerPage);
//   }, [filteredUsers, currentPage, itemsPerPage]);

//   // Manejadores de eventos para paginación y búsqueda
//   const handlePageChange = (newPage) => {
//     if (newPage >= 1 && newPage <= totalPages) { setCurrentPage(newPage); setEditingUser(null); } // Cancela edición al cambiar página
//   };
//   const handleSearchChange = (event) => { setSearchTerm(event.target.value); setCurrentPage(1); setEditingUser(null); }; // Resetea página y edición al buscar

//   // Funciones para CRUD de usuarios
//   const startEditing = (user) => { setEditingUser(user); setShowRegisterForm(false); setError(''); }; // Inicia edición
//   const cancelEditing = () => { setEditingUser(null); setError(''); }; // Cancela edición

//   const handleSave = async (userId, updatedData) => { // Guarda cambios de edición
//     setError('');
//     try {
//       // Prepara payload para PUT /api/usuarios/{id}
//       const payload = {
//         Nombre: updatedData.nombre, Apellidos: updatedData.apellidos, Correo: updatedData.correo,
//         Telefono: updatedData.telefono, Curp: updatedData.curp, Direccion: updatedData.direccion,
//       };
//       const res = await authFetch(`${API_URL}/usuarios/${userId}`, {
//         method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload),
//       });
//       if (!res.ok) { const errorData = await res.json().catch(() => ({})); throw new Error(errorData.mensaje || `Error: ${res.statusText}`); }
//       alert("Usuario actualizado.");
//       setEditingUser(null); // Cierra form
//       // Actualiza estado local para reflejar cambios sin recargar todo
//       setUsuarios(prevUsuarios => prevUsuarios.map(u =>
//         u.id === userId ? { ...u, ...updatedData, /* Mantener campos no editables como tipoUsuario */ tipoUsuario: u.tipoUsuario } : u
//       ));
//     } catch (e) { setError(`Error al guardar: ${e.message}`); throw e; } // Lanza error para EditUserForm
//   };

//   const handleDelete = async (userId) => { // Borra usuario
//     if (!window.confirm(`¿Eliminar usuario ID ${userId}?`)) return;
//     try {
//       const res = await authFetch(`${API_URL}/auth/usuario/${userId}`, { method: 'DELETE' }); // Usa /api/auth/usuario
//       if (!res.ok) { const data = await res.json().catch(() => ({})); throw new Error(data.mensaje || `Error: ${res.statusText}`); }
//       alert("Usuario eliminado.");
//       setEditingUser(null); // Cierra form si estaba abierto
//       // Quita del estado local
//       setUsuarios(prevUsuarios => prevUsuarios.filter(u => u.id !== userId));
//     } catch (e) { setError(e.message || "No se pudo eliminar."); alert(`Error: ${e.message}`); }
//   };

//   const handleRegister = async (newUserData) => { // Registra nuevo usuario
//     setError('');
//     const defaultPassword = "BeneJoven2025!"; // Contraseña predeterminada
//     try {
//       const payload = { ...newUserData, contrasena: defaultPassword };
//       const res = await authFetch(`${API_URL}/auth/registrar`, { // Usa /api/auth/registrar
//         method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload),
//       });
//       if (!res.ok) {
//         const errorData = await res.json().catch(() => ({}));
//         if (res.status === 400 && errorData.mensaje?.includes('correo ya existe')) { throw new Error("El correo ya está registrado."); }
//         throw new Error(errorData.mensaje || `Error: ${res.statusText}`);
//       }
//       alert(`Usuario ${newUserData.tipo_usuario} registrado.`);
//       setShowRegisterForm(false); // Oculta form
//       await loadData(); // Recarga lista
//     } catch (e) { setError(`Error al registrar: ${e.message}`); throw e; } // Lanza error para RegisterUserForm
//   };

//   // --- Renderizado Principal ---
//   if (loading) return <section className="section"><div className="container">Cargando usuarios...</div></section>;
//   // Muestra error general solo si no está editando ni registrando
//   if (error && !editingUser && !showRegisterForm) return <section className="section"><div className="container err">{error}</div></section>;

//   return (
//     <section className="section">
//       <div className="container">
//         <h1 className="h2">Administración de Usuarios</h1>
//         {/* Muestra error de guardado/registro si aplica */}
//         {error && (editingUser || showRegisterForm) && <p className="err" role="alert">{error}</p>}

//         {/* --- Botón y Formulario de Registro --- */}
//         <div style={{ margin: '1rem 0' }}>
//           {!showRegisterForm && (
//             <button className="btn btn-primary" onClick={() => { setShowRegisterForm(true); setEditingUser(null); setError(''); }}>
//               + Registrar Nuevo Usuario
//             </button>
//           )}
//           {showRegisterForm && (
//             <RegisterUserForm
//               onRegister={handleRegister}
//               onCancel={() => { setShowRegisterForm(false); setError(''); }}
//             />
//           )}
//         </div>

//         {/* --- Búsqueda --- */}
//         <div style={{ margin: '1rem 0' }}>
//           <input type="text" placeholder="Buscar por nombre, correo, rol..." className="input" value={searchTerm} onChange={handleSearchChange} style={{ maxWidth: '400px', padding: '0.75rem' }} />
//         </div>

//         {/* --- Tabla --- */}
//         {paginatedUsers.length === 0 && !loading ? (
//           <p className="muted">{searchTerm ? 'No se encontraron usuarios.' : 'No hay usuarios registrados.'}</p>
//         ) : (
//           <div style={{ overflowX: 'auto', border: '1px solid #eee', borderRadius: '8px', marginBottom: '1rem' }}>
//             <table className="table" style={{ width: '100%', borderCollapse: 'collapse' }}>
//               <thead>
//                 <tr style={{ backgroundColor: '#f8f9fa' }}>
//                   <th style={tableHeaderStyle}>Rol</th>
//                   <th style={tableHeaderStyle}>Nombre</th>
//                   <th style={tableHeaderStyle}>Correo</th>
//                   <th style={tableHeaderStyle}>Celular</th>
//                   <th style={tableHeaderStyle}>Nacimiento</th>
//                   <th style={tableHeaderStyle}>Dirección</th>
//                   <th style={tableHeaderStyle}>No. Tarjeta</th>
//                   <th style={tableHeaderStyle}>Acciones</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {paginatedUsers.map((user) => (
//                   <React.Fragment key={user.id}>
//                     {/* Fila normal del usuario */}
//                     <tr style={{ borderTop: '1px solid #eee' }}>
//                       <td style={{ ...tableCellStyle, textAlign: 'center', fontSize: '1.2em' }}>
//                         {user.tipoUsuario?.toUpperCase() === 'ADMIN' && <span title="Administrador">👑</span>}
//                         {user.tipoUsuario?.toUpperCase() === 'NEGOCIO' && <span title="Negocio">💼</span>}
//                         {user.tipoUsuario?.toUpperCase() === 'JOVEN' && <span title="Joven">👤</span>}
//                       </td>
//                       <td style={tableCellStyle}>{`${user.nombre || ''} ${user.apellidos || ''}`}</td>
//                       <td style={tableCellStyle}>{user.correo || 'N/A'}</td>
//                       <td style={tableCellStyle}>{user.telefono || 'N/A'}</td>
//                       <td style={tableCellStyle}>{formatBirthDate(user.fechaNacimiento)}</td>
//                       <td style={tableCellStyle}>{user.direccion || 'N/A'}</td>
//                       <td style={tableCellStyle}>{tarjetaMap.get(user.id) || 'S/T'}</td>
//                       <td style={tableCellStyle}>
//                         <button className="btn btn-sm" onClick={() => startEditing(user)} disabled={!!editingUser || showRegisterForm}> {/* Deshabilita si edita o registra */}
//                           {editingUser?.id === user.id ? 'Editando...' : 'Modificar'}
//                         </button>
//                       </td>
//                     </tr>
//                     {/* Formulario de edición (si está editando este usuario) */}
//                     {editingUser && editingUser.id === user.id && (
//                       <EditUserForm
//                         user={editingUser}
//                         numeroTarjeta={tarjetaMap.get(user.id)}
//                         onSave={handleSave}
//                         onCancel={cancelEditing}
//                         onDelete={handleDelete}
//                       />
//                     )}
//                   </React.Fragment>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         )}

//         {/* --- Paginación --- */}
//         {totalPages > 1 && (
//           <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', marginTop: '1rem', flexWrap: 'wrap' }}>
//             <button className="btn btn-sm" onClick={() => handlePageChange(1)} disabled={currentPage === 1}>{'<<'}</button>
//             <button className="btn btn-sm" onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1}>{'<'}</button>
//             <span style={{ margin: '0 0.5rem' }}>Página {currentPage} de {totalPages}</span>
//             <button className="btn btn-sm" onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === totalPages}>{'>'}</button>
//             <button className="btn btn-sm" onClick={() => handlePageChange(totalPages)} disabled={currentPage === totalPages}>{'>>'}</button>
//           </div>
//         )}

//       </div>
//     </section>
//   );
// }

// // Estilos para la tabla
// const tableHeaderStyle = {
//   borderBottom: '2px solid #dee2e6', padding: '0.8rem 1rem', textAlign: 'left',
//   fontWeight: 600, color: '#495057', whiteSpace: 'nowrap', backgroundColor: '#f8f9fa', // Fondo explícito
// };
// const tableCellStyle = {
//   borderTop: '1px solid #eee', padding: '0.8rem 1rem', verticalAlign: 'middle',
//   color: '#212529', whiteSpace: 'nowrap', overflow: 'hidden',
//   textOverflow: 'ellipsis', maxWidth: '200px', // Limitar ancho ayuda a la legibilidad
// };

// src/pages/AdminUsuariosPage.jsx
import React, { useEffect, useState, useMemo, useCallback } from "react";
import { API_URL, HOST_URL } from "../config/api";
import { useAuth } from "../auth";

/* =========================
   Helpers de red
========================= */
// build headers con token
const buildHeaders = (token) => ({
  Accept: "application/json",
  "Content-Type": "application/json",
  ...(token ? { Authorization: `Bearer ${token}` } : {}),
});

// intenta primero HOST (sin /api) y si falla prueba HOST + /api
async function getWithAuth(token, relPath) {
  const headers = buildHeaders(token);

  // 1) HOST_URL + relPath (ej: /usuarios/lista)
  let res = await fetch(`${HOST_URL}${relPath}`, { headers });

  // 2) fallback: HOST_URL + /api + relPath (ej: /api/usuarios/lista)
  if (!res.ok) {
    const alt = await fetch(`${HOST_URL}/api${relPath}`, { headers });
    if (alt.ok) res = alt;
  }

  return res;
}

// para endpoints que sí van bajo /api
async function apiWithAuth(token, method, relApiPath, body) {
  const headers = buildHeaders(token);
  const res = await fetch(`${API_URL}${relApiPath}`, {
    method,
    headers,
    ...(body ? { body: JSON.stringify(body) } : {}),
  });
  return res;
}

/* =========================
   Form de edición
========================= */
function EditUserForm({ user, numeroTarjeta, onSave, onCancel, onDelete }) {
  const [formData, setFormData] = useState({
    nombre: user.nombre || "",
    apellidos: user.apellidos || "",
    correo: user.correo || "",
    telefono: user.telefono || "",
    curp: user.curp || "",
    direccion: user.direccion || "",
  });
  const [isSaving, setIsSaving] = useState(false);
  const [formError, setFormError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError("");
    setIsSaving(true);
    try {
      await onSave(user.id, formData);
    } catch (error) {
      setFormError(error.message || "Error al guardar.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <tr style={{ backgroundColor: "#f0f0f0" }}>
      <td colSpan="8" style={{ padding: "1.5rem", borderBottom: "2px solid #ddd" }}>
        <form onSubmit={handleSubmit}>
          <h4 style={{ marginTop: 0, marginBottom: "1rem", borderBottom: "1px solid #ccc", paddingBottom: "0.5rem" }}>
            Editando Usuario ID: {user.id} ({user.tipoUsuario || "Rol desconocido"})
          </h4>
          {formError && <p className="err" role="alert">{formError}</p>}

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1rem" }}>
            <div>
              <label className="label" htmlFor={`nombre-${user.id}`}>Nombre</label>
              <input id={`nombre-${user.id}`} name="nombre" className="input" value={formData.nombre} onChange={handleChange} />
            </div>
            <div>
              <label className="label" htmlFor={`apellidos-${user.id}`}>Apellidos</label>
              <input id={`apellidos-${user.id}`} name="apellidos" className="input" value={formData.apellidos} onChange={handleChange} />
            </div>
            <div>
              <label className="label" htmlFor={`correo-${user.id}`}>Correo</label>
              <input id={`correo-${user.id}`} name="correo" type="email" className="input" value={formData.correo} onChange={handleChange} />
            </div>
            <div>
              <label className="label" htmlFor={`telefono-${user.id}`}>Teléfono</label>
              <input id={`telefono-${user.id}`} name="telefono" className="input" value={formData.telefono} onChange={handleChange} />
            </div>
            <div>
              <label className="label" htmlFor={`curp-${user.id}`}>CURP</label>
              <input id={`curp-${user.id}`} name="curp" className="input" value={formData.curp} onChange={handleChange} maxLength="18" />
            </div>
            <div>
              <label className="label" htmlFor={`direccion-${user.id}`}>Dirección</label>
              <input id={`direccion-${user.id}`} name="direccion" className="input" value={formData.direccion} onChange={handleChange} />
            </div>
            <div>
              <label className="label">No. Tarjeta (No editable)</label>
              <input className="input" value={numeroTarjeta || "N/A"} disabled readOnly />
            </div>
          </div>

          <div style={{ marginTop: "1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
            <div>
              <button className="btn btn-primary" type="submit" disabled={isSaving}>
                {isSaving ? "Guardando..." : "Guardar Cambios"}
              </button>
              <button className="btn" type="button" onClick={onCancel} style={{ marginLeft: "0.5rem" }} disabled={isSaving}>
                Cancelar
              </button>
            </div>
            <button
              className="btn btn-danger"
              type="button"
              onClick={() => onDelete(user.id)}
              disabled={isSaving}
              style={{ background: "#dc3545", color: "white", border: "none" }}
            >
              Borrar Usuario
            </button>
          </div>
        </form>
      </td>
    </tr>
  );
}

/* =========================
   Form de registro
========================= */
function RegisterUserForm({ onRegister, onCancel }) {
  const [formData, setFormData] = useState({
    nombre: "", apellidos: "", correo: "", telefono: "", curp: "", direccion: "", tipo_usuario: "ADMIN",
  });
  const [isRegistering, setIsRegistering] = useState(false);
  const [formError, setFormError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError("");
    if (!formData.correo || !formData.nombre || !formData.apellidos || !formData.curp) {
      setFormError("Por favor, completa Nombre, Apellidos, Correo y CURP.");
      return;
    }
    setIsRegistering(true);
    try {
      await onRegister(formData);
    } catch (error) {
      setFormError(error.message || "Error al registrar.");
    } finally {
      setIsRegistering(false);
    }
  };

  return (
    <div style={{ border: "1px solid #ccc", borderRadius: "8px", padding: "1.5rem", marginBottom: "1rem", backgroundColor: "#f8f9fa" }}>
      <h3 className="h2" style={{ marginTop: 0, fontSize: "1.2rem" }}>Registrar Nuevo Usuario</h3>
      {formError && <p className="err" role="alert">{formError}</p>}
      <form onSubmit={handleSubmit}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1rem" }}>
          <div>
            <label className="label" htmlFor="reg-nombre">Nombre *</label>
            <input id="reg-nombre" name="nombre" className="input" value={formData.nombre} onChange={handleChange} required />
          </div>
          <div>
            <label className="label" htmlFor="reg-apellidos">Apellidos *</label>
            <input id="reg-apellidos" name="apellidos" className="input" value={formData.apellidos} onChange={handleChange} required />
          </div>
          <div>
            <label className="label" htmlFor="reg-correo">Correo *</label>
            <input id="reg-correo" name="correo" type="email" className="input" value={formData.correo} onChange={handleChange} required />
          </div>
          <div>
            <label className="label" htmlFor="reg-telefono">Teléfono</label>
            <input id="reg-telefono" name="telefono" className="input" value={formData.telefono} onChange={handleChange} />
          </div>
          <div>
            <label className="label" htmlFor="reg-curp">CURP *</label>
            <input id="reg-curp" name="curp" className="input" value={formData.curp} onChange={handleChange} maxLength="18" required />
          </div>
          <div>
            <label className="label" htmlFor="reg-direccion">Dirección</label>
            <input id="reg-direccion" name="direccion" className="input" value={formData.direccion} onChange={handleChange} />
          </div>
          <div>
            <label className="label" htmlFor="reg-tipo_usuario">Tipo de Usuario *</label>
            <select id="reg-tipo_usuario" name="tipo_usuario" className="input" value={formData.tipo_usuario} onChange={handleChange} required>
              <option value="ADMIN">Administrador</option>
              <option value="NEGOCIO">Negocio</option>
              {/* <option value="JOVEN">Joven</option> */}
            </select>
          </div>
        </div>
        <p className="muted" style={{ fontSize: "0.9em", marginTop: "0.5rem" }}>
          La contraseña predeterminada será: <code>BeneJoven2025!</code>
        </p>
        <div style={{ marginTop: "1rem", display: "flex", gap: "0.5rem" }}>
          <button className="btn btn-primary" type="submit" disabled={isRegistering}>
            {isRegistering ? "Registrando..." : "Registrar Usuario"}
          </button>
          <button className="btn" type="button" onClick={onCancel} disabled={isRegistering}>
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
}

/* =========================
   Utilidad UI
========================= */
function formatBirthDate(isoDateString) {
  if (!isoDateString) return "N/A";
  try {
    const date = new Date(isoDateString);
    if (isNaN(date.getTime())) return "Fecha inválida";
    return date.toLocaleDateString("es-MX", { year: "numeric", month: "2-digit", day: "2-digit" });
  } catch {
    return "Fecha inválida";
  }
}

/* =========================
   Página principal
========================= */
export default function AdminUsuariosPage() {
  const { token } = useAuth();
  const [loading, setLoading] = useState(true);
  const [usuarios, setUsuarios] = useState([]);
  const [tarjetas, setTarjetas] = useState([]);
  const [error, setError] = useState("");
  const [editingUser, setEditingUser] = useState(null);
  const [showRegisterForm, setShowRegisterForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const loadData = useCallback(async () => {
    setLoading(true);
    setError("");

    if (!token) {
      setError("Necesitas iniciar sesión como administrador.");
      setLoading(false);
      return;
    }

    try {
      // estas dos rutas están sin /api en tu backend
      const [resUsuarios, resTarjetas] = await Promise.all([
        getWithAuth(token, "/usuarios/lista"),
        getWithAuth(token, "/tarjetas/lista"),
      ]);

      if (!resUsuarios.ok) {
        if (resUsuarios.status === 401) throw new Error("No autorizado (usuarios). Revisa tu token o rol.");
        if (resUsuarios.status === 403) throw new Error("Prohibido (usuarios). Requiere rol de admin.");
        throw new Error(`Error usuarios: ${resUsuarios.statusText}`);
      }
      if (!resTarjetas.ok) {
        if (resTarjetas.status === 401) throw new Error("No autorizado (tarjetas). Revisa tu token o rol.");
        if (resTarjetas.status === 403) throw new Error("Prohibido (tarjetas). Requiere rol de admin.");
        throw new Error(`Error tarjetas: ${resTarjetas.statusText}`);
      }

      const dataUsuarios = await resUsuarios.json().catch(() => []);
      const dataTarjetas = await resTarjetas.json().catch(() => []);
      setUsuarios(Array.isArray(dataUsuarios) ? dataUsuarios : []);
      setTarjetas(Array.isArray(dataTarjetas) ? dataTarjetas : []);
    } catch (e) {
      setError(e.message || "No se pudieron cargar los datos.");
      setUsuarios([]);
      setTarjetas([]);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const tarjetaMap = useMemo(() => {
    const map = new Map();
    tarjetas.forEach((t) => {
      if (t.id_usuario && t.numero_tarjeta) {
        map.set(t.id_usuario, t.numero_tarjeta);
      }
    });
    return map;
  }, [tarjetas]);

  const filteredUsers = useMemo(() => {
    if (!searchTerm) return usuarios;
    const q = searchTerm.toLowerCase();
    return usuarios.filter((u) =>
      Object.values(u).some((v) => String(v).toLowerCase().includes(q))
    );
  }, [usuarios, searchTerm]);

  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
  const paginatedUsers = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredUsers.slice(start, start + itemsPerPage);
  }, [filteredUsers, currentPage, itemsPerPage]);

  const handlePageChange = (p) => {
    if (p >= 1 && p <= totalPages) {
      setCurrentPage(p);
      setEditingUser(null);
    }
  };
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
    setEditingUser(null);
  };

  const startEditing = (user) => {
    setEditingUser(user);
    setShowRegisterForm(false);
    setError("");
  };
  const cancelEditing = () => {
    setEditingUser(null);
    setError("");
  };

  // PUT /api/usuarios/{id}
  const handleSave = async (userId, updatedData) => {
    setError("");
    try {
      const payload = {
        Nombre: updatedData.nombre,
        Apellidos: updatedData.apellidos,
        Correo: updatedData.correo,
        Telefono: updatedData.telefono,
        Curp: updatedData.curp,
        Direccion: updatedData.direccion,
      };
      const res = await apiWithAuth(token, "PUT", `/usuarios/${userId}`, payload);
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.mensaje || `Error: ${res.statusText}`);

      alert("Usuario actualizado.");
      setEditingUser(null);
      // actualiza en memoria
      setUsuarios((prev) =>
        prev.map((u) =>
          u.id === userId ? { ...u, ...updatedData, tipoUsuario: u.tipoUsuario } : u
        )
      );
    } catch (e) {
      setError(`Error al guardar: ${e.message}`);
      throw e;
    }
  };

  // DELETE /api/auth/usuario/{id}
  const handleDelete = async (userId) => {
    if (!window.confirm(`¿Eliminar usuario ID ${userId}?`)) return;
    try {
      const res = await apiWithAuth(token, "DELETE", `/auth/usuario/${userId}`);
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.mensaje || `Error: ${res.statusText}`);

      alert("Usuario eliminado.");
      setEditingUser(null);
      setUsuarios((prev) => prev.filter((u) => u.id !== userId));
    } catch (e) {
      setError(e.message || "No se pudo eliminar.");
      alert(`Error: ${e.message}`);
    }
  };

  // POST /api/auth/registrar
  const handleRegister = async (newUserData) => {
    setError("");
    const defaultPassword = "BeneJoven2025!";
    try {
      const payload = { ...newUserData, contrasena: defaultPassword };
      const res = await apiWithAuth(token, "POST", `/auth/registrar`, payload);
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (res.status === 400 && data.mensaje?.includes("correo ya existe")) {
          throw new Error("El correo ya está registrado.");
        }
        throw new Error(data.mensaje || `Error: ${res.statusText}`);
      }
      alert(`Usuario ${newUserData.tipo_usuario} registrado.`);
      setShowRegisterForm(false);
      await loadData();
    } catch (e) {
      setError(`Error al registrar: ${e.message}`);
      throw e;
    }
  };

  if (loading) return <section className="section"><div className="container">Cargando usuarios...</div></section>;
  if (error && !editingUser && !showRegisterForm) return <section className="section"><div className="container err">{error}</div></section>;

  return (
    <section className="section">
      <div className="container">
        <h1 className="h2">Administración de Usuarios</h1>
        {error && (editingUser || showRegisterForm) && <p className="err" role="alert">{error}</p>}

        {/* Registro */}
        <div style={{ margin: "1rem 0" }}>
          {!showRegisterForm && (
            <button className="btn btn-primary" onClick={() => { setShowRegisterForm(true); setEditingUser(null); setError(""); }}>
              + Registrar Nuevo Usuario
            </button>
          )}
          {showRegisterForm && (
            <RegisterUserForm
              onRegister={handleRegister}
              onCancel={() => { setShowRegisterForm(false); setError(""); }}
            />
          )}
        </div>

        {/* Búsqueda */}
        <div style={{ margin: "1rem 0" }}>
          <input
            type="text"
            placeholder="Buscar por nombre, correo, rol..."
            className="input"
            value={searchTerm}
            onChange={handleSearchChange}
            style={{ maxWidth: "400px", padding: "0.75rem" }}
          />
        </div>

        {/* Tabla */}
        {paginatedUsers.length === 0 && !loading ? (
          <p className="muted">{searchTerm ? "No se encontraron usuarios." : "No hay usuarios registrados."}</p>
        ) : (
          <div style={{ overflowX: "auto", border: "1px solid #eee", borderRadius: "8px", marginBottom: "1rem" }}>
            <table className="table" style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ backgroundColor: "#f8f9fa" }}>
                  <th style={tableHeaderStyle}>Rol</th>
                  <th style={tableHeaderStyle}>Nombre</th>
                  <th style={tableHeaderStyle}>Correo</th>
                  <th style={tableHeaderStyle}>Celular</th>
                  <th style={tableHeaderStyle}>Nacimiento</th>
                  <th style={tableHeaderStyle}>Dirección</th>
                  <th style={tableHeaderStyle}>No. Tarjeta</th>
                  <th style={tableHeaderStyle}>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {paginatedUsers.map((user) => (
                  <React.Fragment key={user.id}>
                    <tr style={{ borderTop: "1px solid #eee" }}>
                      <td style={{ ...tableCellStyle, textAlign: "center", fontSize: "1.2em" }}>
                        {user.tipoUsuario?.toUpperCase() === "ADMIN" && <span title="Administrador">👑</span>}
                        {user.tipoUsuario?.toUpperCase() === "NEGOCIO" && <span title="Negocio">💼</span>}
                        {user.tipoUsuario?.toUpperCase() === "JOVEN" && <span title="Joven">👤</span>}
                      </td>
                      <td style={tableCellStyle}>{`${user.nombre || ""} ${user.apellidos || ""}`}</td>
                      <td style={tableCellStyle}>{user.correo || "N/A"}</td>
                      <td style={tableCellStyle}>{user.telefono || "N/A"}</td>
                      <td style={tableCellStyle}>{formatBirthDate(user.fechaNacimiento)}</td>
                      <td style={tableCellStyle}>{user.direccion || "N/A"}</td>
                      <td style={tableCellStyle}>{tarjetaMap.get(user.id) || "S/T"}</td>
                      <td style={tableCellStyle}>
                        <button className="btn btn-sm" onClick={() => startEditing(user)} disabled={!!editingUser || showRegisterForm}>
                          {editingUser?.id === user.id ? "Editando..." : "Modificar"}
                        </button>
                      </td>
                    </tr>

                    {editingUser && editingUser.id === user.id && (
                      <EditUserForm
                        user={editingUser}
                        numeroTarjeta={tarjetaMap.get(user.id)}
                        onSave={handleSave}
                        onCancel={cancelEditing}
                        onDelete={handleDelete}
                      />
                    )}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Paginación */}
        {totalPages > 1 && (
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "0.5rem", marginTop: "1rem", flexWrap: "wrap" }}>
            <button className="btn btn-sm" onClick={() => handlePageChange(1)} disabled={currentPage === 1}>{"<<"}</button>
            <button className="btn btn-sm" onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1}>{"<"}</button>
            <span style={{ margin: "0 0.5rem" }}>Página {currentPage} de {totalPages}</span>
            <button className="btn btn-sm" onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === totalPages}>{">"}</button>
            <button className="btn btn-sm" onClick={() => handlePageChange(totalPages)} disabled={currentPage === totalPages}>{">>"}</button>
          </div>
        )}
      </div>
    </section>
  );
}

/* =========================
   Estilos tabla
========================= */
const tableHeaderStyle = {
  borderBottom: "2px solid #dee2e6",
  padding: "0.8rem 1rem",
  textAlign: "left",
  fontWeight: 600,
  color: "#495057",
  whiteSpace: "nowrap",
  backgroundColor: "#f8f9fa",
};
const tableCellStyle = {
  borderTop: "1px solid #eee",
  padding: "0.8rem 1rem",
  verticalAlign: "middle",
  color: "#212529",
  whiteSpace: "nowrap",
  overflow: "hidden",
  textOverflow: "ellipsis",
  maxWidth: "200px",
};
