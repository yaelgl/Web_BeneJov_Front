import React from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { useAuth } from "../auth";

export default function Header({ logoSrc = "/logo-bj.png", brand = "BENEFICIO JOVEN" }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // --- INICIO DE CAMBIOS ---

  // 1. Determinamos el tipo de usuario (de forma flexible)
  const tipo = user?.tipoUsuario || user?.TipoUsuario || user?.tipo_usuario;
  const userType = (tipo || "").toUpperCase();

  // --- FIN DE CAMBIOS ---

  // Nombre para el saludo (tu código original)
  const firstName =
    (user?.nombre?.trim()?.split(/\s+/)?.[0]) ||
    (user?.apellidos?.trim()?.split(/\s+/)?.[0]) ||
    (user?.correo?.split("@")?.[0]) ||
    "";

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="header">
      <div className="container navbar">
        <Link to="/" className="brand">
          <img className="brandLogo" src={logoSrc} alt={brand} />
          <span className="brandText">{brand}</span>
        </Link>

        <nav className="nav">
          
          {/* --- INICIO DE CAMBIOS ---
            Reemplazamos los enlaces fijos por bloques condicionales
            según el userType.
          */}

          {/* === 1. ENLACES DE ADMIN === */}
          {userType === "ADMIN" && (
            <>
              <NavLink to="/admin-dashboard" className="navLink">Dashboard</NavLink>
              <NavLink to="/admin-usuarios" className="navLink">Lista de Usuarios</NavLink>
              <NavLink to="/admin-negocios" className="navLink">Lista de Negocios</NavLink>
              <NavLink to="/soporte" className="navLink">FAQ</NavLink>
            </>
          )}

          {/* === 2. ENLACES DE NEGOCIO === */}
          {userType === "NEGOCIO" && (
            <>
              <NavLink to="/dashboard" className="navLink">Negocio</NavLink>
             <NavLink to="/catalogo" className="navLink">Catálogo</NavLink>
              <NavLink to="/descuentos" className="navLink">Descuentos</NavLink>
              <NavLink to="/soporte" className="navLink">FAQ</NavLink>
            </>
          )}

          {/* === 3. ENLACES DE USUARIO NORMAL / INVITADO === */}
          {userType !== "ADMIN" && userType !== "NEGOCIO" && (
            <>
              <NavLink to="/catalogo" className="navLink">Catálogo</NavLink>
              <NavLink to="/privacidad" className="navLink">Beneficios</NavLink>
              <NavLink to="/soporte" className="navLink">FAQ</NavLink>
            </>
          )}
          
          {/* --- FIN DE CAMBIOS --- */}


          {/* Saludo cuando hay sesión */}
          {user && (
            <span className="greetPill" aria-label={`Sesión iniciada como ${firstName}`}>
              Hola, <b>{firstName}</b>
            </span>
          )}

          {/* Botón de Login/Logout  */}
          {user ? (
            <button className="btn btn-sm" onClick={handleLogout}>
              Cerrar sesión
            </button>
          ) : (
            <NavLink to="/login" className="btn btn-sm">Iniciar sesión</NavLink>
          )}
        </nav>
      </div>
    </header>
  );
}