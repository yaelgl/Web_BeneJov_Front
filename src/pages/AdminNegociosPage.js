// src/pages/AdminNegociosPage.jsx
import React, { useEffect, useState, useMemo, useCallback } from "react";
import { API_URL, HOST_URL } from "../config/api"; // Adjust if necessary
import { authFetch } from "../utils/http";

// --- Formulario Edición Negocio (Filters owner dropdown) ---
function EditNegocioForm({ negocio, onSave, onCancel, onDelete, categorias, usuarios, ownerIdSet }) {
  const [formData, setFormData] = useState({
    nombre: negocio.nombre || '',
    direccion: negocio.direccion || '',
    id_categoria: negocio.id_categoria || '',
    id_propietario_usuario: negocio.id_propietario_usuario || '',
  });
  const [isSaving, setIsSaving] = useState(false);
  const [formError, setFormError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    if (!formData.nombre || !formData.direccion || !formData.id_categoria || !formData.id_propietario_usuario) {
      setFormError('Todos los campos son obligatorios.'); return;
    }
    setIsSaving(true);
    try {
      const payload = {
        ...formData,
        id_categoria: Number(formData.id_categoria),
        id_propietario_usuario: Number(formData.id_propietario_usuario),
      };
      await onSave(negocio.id, payload);
    } catch (error) {
      setFormError(error.message || 'Error al guardar.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteClick = () => { onDelete(negocio.id); };

  return (
    <tr style={{ backgroundColor: '#f0f0f0' }}>
      <td colSpan="7" style={{ padding: '1.5rem', borderBottom: '2px solid #ddd' }}> {/* Adjusted colSpan */}
        <form onSubmit={handleSubmit}>
          <h4 style={{ marginTop: 0, marginBottom: '1rem', borderBottom: '1px solid #ccc', paddingBottom: '0.5rem' }}>Editando Negocio ID: {negocio.id}</h4>
          {formError && <p className="err" role="alert">{formError}</p>}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
            {/* Fields */}
            <div>
              <label className="label" htmlFor={`edit-nombre-${negocio.id}`}>Nombre *</label>
              <input id={`edit-nombre-${negocio.id}`} name="nombre" className="input" value={formData.nombre} onChange={handleChange} required />
            </div>
            <div>
              <label className="label" htmlFor={`edit-direccion-${negocio.id}`}>Dirección *</label>
              <input id={`edit-direccion-${negocio.id}`} name="direccion" className="input" value={formData.direccion} onChange={handleChange} required />
            </div>
            <div>
              <label className="label" htmlFor={`edit-id_categoria-${negocio.id}`}>Categoría *</label>
              <select id={`edit-id_categoria-${negocio.id}`} name="id_categoria" className="input" value={formData.id_categoria} onChange={handleChange} required>
                <option value="">Selecciona...</option>
                {categorias.map(cat => <option key={cat.id} value={cat.id}>{cat.nombre}</option>)}
              </select>
            </div>
            <div>
              <label className="label" htmlFor={`edit-id_propietario-${negocio.id}`}>Propietario (Usuario) *</label>
              <select id={`edit-id_propietario-${negocio.id}`} name="id_propietario_usuario" className="input" value={formData.id_propietario_usuario} onChange={handleChange} required>
                <option value="">Selecciona...</option>
                {/* --- FILTER LOGIC ---
                  Show users who are 'NEGOCIO' AND (
                    are not in the ownerIdSet OR
                    are the current owner of THIS negocio
                  )
                */}
                {usuarios
                  .filter(u =>
                    u.tipoUsuario?.toUpperCase() === 'NEGOCIO' &&
                    (!ownerIdSet.has(u.id) || u.id === negocio.id_propietario_usuario)
                  )
                  .map(u => (
                    <option key={u.id} value={u.id}>
                      {u.nombre} {u.apellidos} {u.id === negocio.id_propietario_usuario ? "(Actual)" : ""}
                    </option>
                ))}
              </select>
            </div>
          </div>
          {/* Buttons */}
          <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
             <div style={{ display: 'flex', gap: '0.5rem' }}>
               <button className="btn btn-primary" type="submit" disabled={isSaving}>{isSaving ? 'Guardando...' : 'Guardar Cambios'}</button>
               <button className="btn" type="button" onClick={onCancel} disabled={isSaving}>Cancelar</button>
             </div>
             <button className="btn btn-danger" type="button" onClick={handleDeleteClick} disabled={isSaving} style={{ background: '#dc3545', color: 'white', border: 'none' }}>Borrar Negocio</button>
          </div>
        </form>
      </td>
    </tr>
  );
} // End EditNegocioForm

// --- Formulario Crear Propietario (No changes needed here) ---
function NewOwnerForm({ onSaveOwner, onCancelOwner }) {
    const [ownerData, setOwnerData] = useState({
        nombre: '', apellidos: '', correo: '', telefono: '', curp: '', direccion: ''
    });
    const [isSaving, setIsSaving] = useState(false);
    const [ownerError, setOwnerError] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setOwnerData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setOwnerError('');
        if (!ownerData.correo || !ownerData.nombre || !ownerData.apellidos || !ownerData.curp) {
            setOwnerError('Nombre, Apellidos, Correo y CURP son obligatorios.'); return;
        }
        setIsSaving(true);
        try {
            await onSaveOwner({ ...ownerData, tipo_usuario: 'NEGOCIO' }); // Force NEGOCIO type
        } catch (error) {
            setOwnerError(error.message || 'Error al crear propietario.');
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div style={{ border: '1px dashed #0d6efd', padding: '1rem', marginTop: '1rem', borderRadius: '8px', backgroundColor: '#e7f1ff' }}>
            <h5 style={{ marginTop: 0, color: '#0d6efd' }}>Crear Nuevo Propietario (Tipo Negocio)</h5>
            {ownerError && <p className="err" role="alert">{ownerError}</p>}
            <form onSubmit={handleSubmit}>
                 <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                    <div><label className="label">Nombre *</label><input name="nombre" className="input input-sm" value={ownerData.nombre} onChange={handleChange} required /></div>
                    <div><label className="label">Apellidos *</label><input name="apellidos" className="input input-sm" value={ownerData.apellidos} onChange={handleChange} required /></div>
                    <div><label className="label">Correo *</label><input name="correo" type="email" className="input input-sm" value={ownerData.correo} onChange={handleChange} required /></div>
                    <div><label className="label">Teléfono</label><input name="telefono" className="input input-sm" value={ownerData.telefono} onChange={handleChange} /></div>
                    <div><label className="label">CURP *</label><input name="curp" className="input input-sm" value={ownerData.curp} onChange={handleChange} maxLength="18" required /></div>
                    <div><label className="label">Dirección</label><input name="direccion" className="input input-sm" value={ownerData.direccion} onChange={handleChange} /></div>
                 </div>
                 <p className="muted" style={{ fontSize: '0.8em', marginTop: '0.5rem' }}>Contraseña predeterminada: `BeneJoven2025!`</p>
                 <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem' }}>
                    <button className="btn btn-primary btn-sm" type="submit" disabled={isSaving}>{isSaving ? 'Creando...' : 'Crear Propietario'}</button>
                    <button className="btn btn-sm" type="button" onClick={onCancelOwner} disabled={isSaving}>Cancelar</button>
                 </div>
            </form>
        </div>
    );
} // End NewOwnerForm

// --- Formulario Registro Negocio (Filters owner dropdown) ---
function RegisterNegocioForm({ onRegister, onCancel, categorias, usuarios, onRegisterOwner, onReloadUsers, ownerIdSet }) {
  const [formData, setFormData] = useState({ nombre: '', direccion: '', id_categoria: '', id_propietario_usuario: '' });
  const [isRegistering, setIsRegistering] = useState(false);
  const [formError, setFormError] = useState('');
  const [showNewOwnerForm, setShowNewOwnerForm] = useState(false);

  const handleChange = (e) => {
     const { name, value } = e.target; setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSaveOwner = async (newOwnerData) => {
      try {
          const newlyCreatedUser = await onRegisterOwner(newOwnerData);
          if (newlyCreatedUser && newlyCreatedUser.id) {
              await onReloadUsers();
              // Auto-select the newly created user
              setFormData(prev => ({ ...prev, id_propietario_usuario: newlyCreatedUser.id.toString() }));
              setShowNewOwnerForm(false);
              setFormError('');
          } else {
              throw new Error("No se recibió confirmación del usuario creado.");
          }
      } catch (error) {
          console.error("Error saving owner from RegisterNegocioForm:", error);
          throw error; // Re-throw for NewOwnerForm to display
      }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    if (!formData.nombre || !formData.direccion || !formData.id_categoria || !formData.id_propietario_usuario) {
      setFormError('Todos los campos son obligatorios.'); return;
    }
    setIsRegistering(true);
    try {
      const payload = {
        ...formData,
        id_categoria: Number(formData.id_categoria),
        id_propietario_usuario: Number(formData.id_propietario_usuario),
      };
      await onRegister(payload);
    } catch (error) {
      setFormError(error.message || 'Error al registrar.');
    } finally {
      setIsRegistering(false);
    }
  };

  return (
    <div style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '1.5rem', marginBottom: '1rem', backgroundColor: '#f8f9fa' }}>
      <h3 className="h2" style={{ marginTop: 0, fontSize: '1.2rem' }}>Registrar Nuevo Negocio</h3>
      {formError && <p className="err" role="alert">{formError}</p>}
      <form onSubmit={handleSubmit}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
           <div>
              <label className="label" htmlFor="reg-nombre">Nombre *</label>
              <input id="reg-nombre" name="nombre" className="input" value={formData.nombre} onChange={handleChange} required />
            </div>
            <div>
              <label className="label" htmlFor="reg-direccion">Dirección *</label>
              <input id="reg-direccion" name="direccion" className="input" value={formData.direccion} onChange={handleChange} required />
            </div>
            <div>
              <label className="label" htmlFor="reg-id_categoria">Categoría *</label>
              <select id="reg-id_categoria" name="id_categoria" className="input" value={formData.id_categoria} onChange={handleChange} required>
                <option value="">Selecciona...</option>
                {categorias.map(cat => <option key={`cat-${cat.id}`} value={cat.id}>{cat.nombre}</option>)}
              </select>
            </div>
            <div>
              <label className="label" htmlFor="reg-id_propietario">Propietario (Usuario) *</label>
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <select id="reg-id_propietario" name="id_propietario_usuario" className="input" value={formData.id_propietario_usuario} onChange={handleChange} required style={{ flexGrow: 1 }}>
                   <option value="">Selecciona un propietario disponible...</option>
                   {/* --- FILTER LOGIC ---
                     Show only 'NEGOCIO' users who are
                     NOT in the ownerIdSet
                   */}
                   {usuarios
                      .filter(u => u.tipoUsuario?.toUpperCase() === 'NEGOCIO' && !ownerIdSet.has(u.id))
                      .map(u => (
                          <option key={`user-${u.id}`} value={u.id}>
                              {u.nombre} {u.apellidos} ({u.correo})
                          </option>
                      ))
                   }
                </select>
                <button type="button" className="btn btn-sm" onClick={() => setShowNewOwnerForm(prev => !prev)} title="Crear nuevo propietario">
                   {showNewOwnerForm ? 'Ocultar' : '+ Nuevo'}
                </button>
              </div>
            </div>
        </div>

        {showNewOwnerForm && (
            <NewOwnerForm
                onSaveOwner={handleSaveOwner}
                onCancelOwner={() => setShowNewOwnerForm(false)}
            />
        )}

        <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem' }}>
          <button className="btn btn-primary" type="submit" disabled={isRegistering || showNewOwnerForm}>
            {isRegistering ? 'Registrando...' : 'Registrar Negocio'}
          </button>
          <button className="btn" type="button" onClick={onCancel} disabled={isRegistering}>Cancelar</button>
        </div>
      </form>
    </div>
  );
} // End RegisterNegocioForm

// Format date
function formatDateTime(isoString) {
  if (!isoString) return "N/A";
  try { const date = new Date(isoString); return isNaN(date.getTime()) ? "Inválido" : date.toLocaleString('es-MX'); }
  catch (e) { return "Inválido"; }
}

// --- Main Page Component ---
export default function AdminNegociosPage() {
  const [loading, setLoading] = useState(true);
  const [negocios, setNegocios] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [usuarios, setUsuarios] = useState([]); // Full user list
  const [error, setError] = useState("");
  const [editingNegocio, setEditingNegocio] = useState(null);
  const [showRegisterForm, setShowRegisterForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Load initial data (negocios, categories, users)
  const loadData = useCallback(async () => {
    setLoading(true); setError("");
    try {
      const [resNegocios, resCategorias, resUsuarios] = await Promise.all([
        authFetch(`${API_URL}/negocios/lista`), // Assumes /api/
        authFetch(`${HOST_URL}/categorias/lista`), // Assumes no /api/
        authFetch(`${HOST_URL}/usuarios/lista`),    // Assumes no /api/, returns tipoUsuario
      ]);

      if (!resNegocios.ok) throw new Error(`Error negocios: ${resNegocios.statusText}`);
      const dataNegocios = await resNegocios.json();
      setNegocios(Array.isArray(dataNegocios) ? dataNegocios : []);

      if (!resCategorias.ok) console.warn(`Error loading categories: ${resCategorias.statusText}`);
      const dataCategorias = await resCategorias.json().catch(() => []);
      setCategorias(Array.isArray(dataCategorias) ? dataCategorias : []);

      if (!resUsuarios.ok) console.warn(`Error loading users: ${resUsuarios.statusText}`);
      const dataUsuarios = await resUsuarios.json().catch(() => []);
      // Store the full user list; filtering happens in the forms
      setUsuarios(Array.isArray(dataUsuarios) ? dataUsuarios : []);

    } catch (e) { setError(e.message || "Could not load data."); setNegocios([]); setCategorias([]); setUsuarios([]); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { loadData(); }, [loadData]); // Initial load

  // Maps for display names in the table
  const categoryMap = useMemo(() => new Map(categorias.map(c => [c.id, c.nombre])), [categorias]);
  const userMap = useMemo(() => new Map(usuarios.map(u => [u.id, `${u.nombre} ${u.apellidos}`])), [usuarios]);

  // Set of owner IDs already assigned to a negocio
  const ownerIdSet = useMemo(() =>
    new Set(negocios.map(n => n.id_propietario_usuario)),
  [negocios]);

  // Filter negocios based on search term
  const filteredNegocios = useMemo(() => {
    if (!searchTerm) return negocios;
    const lowerSearch = searchTerm.toLowerCase();
    return negocios.filter(n =>
      (n.nombre?.toLowerCase() || '').includes(lowerSearch) ||
      (n.direccion?.toLowerCase() || '').includes(lowerSearch) ||
      (categoryMap.get(n.id_categoria)?.toLowerCase() || '').includes(lowerSearch) ||
      (userMap.get(n.id_propietario_usuario)?.toLowerCase() || '').includes(lowerSearch)
    );
  }, [negocios, searchTerm, categoryMap, userMap]);

  // Paginate filtered negocios
  const totalPages = Math.ceil(filteredNegocios.length / itemsPerPage);
  const paginatedNegocios = useMemo(() => {
     const startIndex = (currentPage - 1) * itemsPerPage;
     return filteredNegocios.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredNegocios, currentPage, itemsPerPage]);

  // Handlers for pagination and search
  const handlePageChange = (newPage) => {
     if (newPage >= 1 && newPage <= totalPages) { setCurrentPage(newPage); setEditingNegocio(null); }
  };
  const handleSearchChange = (event) => {
     setSearchTerm(event.target.value); setCurrentPage(1); setEditingNegocio(null);
  };

  // CRUD Functions
  const startEditing = (negocio) => { setEditingNegocio(negocio); setShowRegisterForm(false); setError(''); };
  const cancelEditing = () => { setEditingNegocio(null); setError(''); };

  const handleSave = async (negocioId, updatedData) => { // PUT /api/negocios/{id}
    setError('');
    try {
      const res = await authFetch(`${API_URL}/negocios/${negocioId}`, { // Needs PUT endpoint
        method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(updatedData),
      });
      if (!res.ok) { const errorData = await res.json().catch(() => ({})); throw new Error(errorData.mensaje || `Error: ${res.statusText}`); }
      alert("Negocio updated.");
      setEditingNegocio(null);
      // Update local state instead of reloading everything
      setNegocios(prev => prev.map(n => n.id === negocioId ? { ...n, ...updatedData } : n));
    } catch (e) { setError(`Save error: ${e.message}`); throw e; } // Re-throw for EditNegocioForm
  };

  const handleDelete = async (negocioId) => { // DELETE /api/negocios/{id}
    if (!window.confirm(`Delete negocio ID ${negocioId}?`)) return;
    try {
      const res = await authFetch(`${API_URL}/negocios/${negocioId}`, { method: 'DELETE' }); // Needs DELETE endpoint
      if (!res.ok) { const data = await res.json().catch(() => ({})); throw new Error(data.mensaje || `Error: ${res.statusText}`); }
      alert("Negocio deleted.");
      setEditingNegocio(null);
      // Update local state
      setNegocios(prev => prev.filter(n => n.id !== negocioId));
    } catch (e) { setError(e.message || "Could not delete."); alert(`Error: ${e.message}`); }
  };

  const handleRegister = async (newNegocioData) => { // POST /api/negocios/agregar
    setError('');
    try {
      const res = await authFetch(`${API_URL}/negocios/agregar`, { // Uses existing endpoint
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(newNegocioData),
      });
      if (!res.ok) { const errorData = await res.json().catch(() => ({})); throw new Error(errorData.mensaje || `Error: ${res.statusText}`); }
      alert(`Negocio registered.`);
      setShowRegisterForm(false);
      await loadData(); // Reload all data to see the new one
    } catch (e) { setError(`Registration error: ${e.message}`); throw e; } // Re-throw for RegisterNegocioForm
  };

  const handleRegisterOwner = async (newOwnerData) => { // POST /api/auth/registrar
    const defaultPassword = "BeneJoven2025!";
    try {
        const payload = { ...newOwnerData, contrasena: defaultPassword, tipo_usuario: 'NEGOCIO' }; // Force NEGOCIO type
        const res = await authFetch(`${API_URL}/auth/registrar`, { // User registration endpoint
            method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload),
        });
        if (!res.ok) {
            const errorData = await res.json().catch(() => ({}));
            if (res.status === 400 && errorData.mensaje?.includes('correo ya existe')) { throw new Error("Email already registered."); }
            throw new Error(errorData.mensaje || `Owner creation error: ${res.statusText}`);
        }
        const createdUser = await res.json();
        alert("New owner registered.");
        return createdUser; // Return created user to auto-select
    } catch (e) {
        console.error("Error in handleRegisterOwner:", e);
        throw e; // Re-throw for NewOwnerForm
    }
  };

  // Function to reload just the user list (called after creating a new owner)
  const reloadUsers = useCallback(async () => {
       try {
            const resUsuarios = await authFetch(`${HOST_URL}/usuarios/lista`);
            if (!resUsuarios.ok) throw new Error(`User list error: ${resUsuarios.statusText}`);
            const dataUsuarios = await resUsuarios.json().catch(() => []);
            setUsuarios(Array.isArray(dataUsuarios) ? dataUsuarios : []);
       } catch (error) {
           console.error("Could not reload user list:", error);
           setError("Could not reload owner list."); // Show general error
       }
  }, []);


  // --- Main Render ---
  if (loading) return <section className="section"><div className="container">Loading data...</div></section>;
  // Show general error only if not editing or registering
  if (error && !editingNegocio && !showRegisterForm) return <section className="section"><div className="container err">{error}</div></section>;

  return (
    <section className="section">
      <div className="container">
        <h1 className="h2">Administración de Negocios</h1>
        {/* Show save/register error if applicable */}
        {error && (editingNegocio || showRegisterForm) && <p className="err" role="alert">{error}</p>}

        {/* --- Register Button/Form --- */}
        <div style={{ margin: '1rem 0' }}>
          {!showRegisterForm && (
            <button className="btn btn-primary" onClick={() => { setShowRegisterForm(true); setEditingNegocio(null); setError(''); }}>
              + Registrar Nuevo Negocio
            </button>
          )}
          {showRegisterForm && (
            <RegisterNegocioForm
              onRegister={handleRegister}
              onCancel={() => { setShowRegisterForm(false); setError(''); }}
              categorias={categorias}
              usuarios={usuarios} // Pass full user list
              onRegisterOwner={handleRegisterOwner} // Pass owner creation function
              onReloadUsers={reloadUsers} // Pass user reload function
              ownerIdSet={ownerIdSet} // Pass the set of used owner IDs
            />
          )}
        </div>

        {/* --- Search --- */}
        <div style={{ margin: '1rem 0' }}>
          <input type="text" placeholder="Buscar por nombre, dirección, categoría..." className="input" value={searchTerm} onChange={handleSearchChange} style={{ maxWidth: '400px', padding: '0.75rem' }} />
        </div>

        {/* --- Table --- */}
        {paginatedNegocios.length === 0 && !loading ? (
          <p className="muted">{searchTerm ? 'No businesses found.' : 'No businesses registered.'}</p>
        ) : (
          <div style={{ overflowX: 'auto', border: '1px solid #eee', borderRadius: '8px', marginBottom: '1rem' }}>
            <table className="table" style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ backgroundColor: '#f8f9fa' }}>
                  <th style={tableHeaderStyle}>ID</th>
                  <th style={tableHeaderStyle}>Nombre</th>
                  <th style={tableHeaderStyle}>Dirección</th>
                  <th style={tableHeaderStyle}>Categoría</th>
                  <th style={tableHeaderStyle}>Propietario</th>
                  <th style={tableHeaderStyle}>Creado</th>
                  <th style={tableHeaderStyle}>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {paginatedNegocios.map((negocio) => (
                  <React.Fragment key={negocio.id}>
                    {/* Normal row */}
                    <tr style={{ borderTop: '1px solid #eee' }}>
                      <td style={tableCellStyle}>{negocio.id}</td>
                      <td style={tableCellStyle}>{negocio.nombre}</td>
                      <td style={tableCellStyle} title={negocio.direccion}>{negocio.direccion}</td>
                      <td style={tableCellStyle}>{categoryMap.get(negocio.id_categoria) || `ID: ${negocio.id_categoria}`}</td>
                      <td style={tableCellStyle}>{userMap.get(negocio.id_propietario_usuario) || `ID: ${negocio.id_propietario_usuario}`}</td>
                      <td style={tableCellStyle}>{formatDateTime(negocio.creado_en)}</td>
                      <td style={tableCellStyle}>
                        <button className="btn btn-sm" onClick={() => startEditing(negocio)} disabled={!!editingNegocio || showRegisterForm}>
                          {editingNegocio?.id === negocio.id ? 'Editando...' : 'Modificar'}
                        </button>
                      </td>
                    </tr>
                    {/* Edit form row (conditional) */}
                    {editingNegocio && editingNegocio.id === negocio.id && (
                      <EditNegocioForm
                        negocio={editingNegocio}
                        onSave={handleSave}
                        onCancel={cancelEditing}
                        onDelete={handleDelete}
                        categorias={categorias}
                        usuarios={usuarios} // Pass full user list
                        ownerIdSet={ownerIdSet} // Pass the set of used owner IDs
                      />
                    )}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* --- Pagination --- */}
        {totalPages > 1 && (
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', marginTop: '1rem', flexWrap: 'wrap' }}>
             <button className="btn btn-sm" onClick={() => handlePageChange(1)} disabled={currentPage === 1}>{'<<'}</button>
             <button className="btn btn-sm" onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1}>{'<'}</button>
             <span style={{ margin: '0 0.5rem' }}>Página {currentPage} de {totalPages}</span>
             <button className="btn btn-sm" onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === totalPages}>{'>'}</button>
             <button className="btn btn-sm" onClick={() => handlePageChange(totalPages)} disabled={currentPage === totalPages}>{'>>'}</button>
           </div>
         )}
      </div>
    </section>
  );
}

// Styles
const tableHeaderStyle = {
  borderBottom: '2px solid #dee2e6', padding: '0.8rem 1rem', textAlign: 'left',
  fontWeight: 600, color: '#495057', whiteSpace: 'nowrap', backgroundColor: '#f8f9fa',
};
const tableCellStyle = {
  borderTop: '1px solid #eee', padding: '0.8rem 1rem', verticalAlign: 'middle',
  color: '#212529', whiteSpace: 'nowrap', overflow: 'hidden',
  textOverflow: 'ellipsis', maxWidth: '250px',
};