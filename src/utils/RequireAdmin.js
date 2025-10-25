// src/utils/RequireAdmin.jsx
import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../auth"; // Asegúrate que la ruta a 'auth' sea correcta

// Función auxiliar para obtener el usuario, priorizando el contexto,
// pero con un fallback a localStorage.
function getAuthUser(contextUser) {
  // 1. Prioridad: El usuario "vivo" del contexto React
  if (contextUser) {
    return contextUser;
  }

  // 2. Plan B: El usuario guardado en localStorage
  //    (Esto nos salva de las race conditions en login/recarga)
  try {
    const storedUser = localStorage.getItem("user"); // Asumo que se guarda como "user"
    if (storedUser) {
      return JSON.parse(storedUser);
    }
  } catch (e) {
    console.error("No se pudo leer el usuario de localStorage", e);
    return null;
  }
  
  return null;
}

export default function RequireAdmin({ children }) {
  // Obtenemos el token y el usuario del contexto
  const { user: contextUser, token: contextToken } = useAuth();

  // 1. Verificamos el Token (Contexto O localStorage)
  //    (Asumo que el token se guarda como "token")
  const token = contextToken || localStorage.getItem("token"); 
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // 2. Obtenemos el usuario de forma segura (con fallback)
  const user = getAuthUser(contextUser);

  // 3. Verificamos el tipo de usuario
  const tipo = user?.tipoUsuario || user?.TipoUsuario || user?.tipo_usuario;
  const isAdmin = (tipo || "").toUpperCase() === "ADMIN";

  // 4. Si no es Admin, lo redirigimos
  if (!isAdmin) {
    // Lo mandamos a la página principal.
    return <Navigate to="/" replace />; 
  }

  // 5. ¡Éxito! Es admin, mostramos la página.
  return children;
}