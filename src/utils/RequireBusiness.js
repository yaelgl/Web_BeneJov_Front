import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../auth";

export default function RequireBusiness({ children }) {
  const { user, token } = useAuth();

  // Si no hay sesión
  if (!token) return <Navigate to="/login" replace />;

  // tipoUsuario puede venir como "NEGOCIO"
  const tipo = user?.tipoUsuario || user?.TipoUsuario || user?.tipo_usuario;
  const isBusiness = (tipo || "").toUpperCase() === "NEGOCIO";

  // También valida que exista id_negocio
  const idNegocio =
    user?.id_negocio ??
    user?.idNegocio ??
    (localStorage.getItem("id_negocio") != null
      ? Number(localStorage.getItem("id_negocio"))
      : null);

  if (!isBusiness || !idNegocio) {
    return <Navigate to="/" replace />;
  }

  return children;
}
