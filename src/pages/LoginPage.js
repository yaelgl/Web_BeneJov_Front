// src/pages/LoginPage.jsx
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../auth";
import { API_URL } from "../config/api";

export default function LoginPage(){
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    if (isSubmitting) return;
    if (!email || !pass) { setErrorMsg("Ingresa tu correo y contraseña."); return; }

    setIsSubmitting(true);
    const controller = new AbortController();
    const to = setTimeout(() => controller.abort(), 10000);

    try {
      const res = await fetch(`${API_URL}/auth/login-token`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ correo: email.trim().toLowerCase(), contrasena: pass }),
        signal: controller.signal,
      });
      clearTimeout(to);

      let data = null; try { data = await res.json(); } catch {}
      if (!res.ok) {
        setErrorMsg(data?.message || data?.mensaje || "Credenciales inválidas.");
        return;
      }

      const { token, usuario, id_negocio } = data || {};
      if (!token) { setErrorMsg("Respuesta sin token. Intenta más tarde."); return; }

      const userWithBiz = usuario ? { ...usuario, id_negocio } : null;

      login(token, userWithBiz);

      // Usamos la misma lógica flexible para leer el tipo de usuario
      const tipo = userWithBiz?.tipoUsuario || userWithBiz?.TipoUsuario || userWithBiz?.tipo_usuario;
      const userType = (tipo || "").toUpperCase();

      if (userType === "ADMIN") {
        navigate("/admin-dashboard"); // <-- O como se llame tu ruta de admin
      } else if (userType === "NEGOCIO") {
        navigate("/dashboard");
      } else {
        navigate("/catalogo"); // Para usuarios normales
      }
      
      
    } catch (err) {
      setErrorMsg(err.name === "AbortError" ? "Tiempo de espera agotado." : "No se pudo conectar con el servidor.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="section">
      <div className="container formGrid">
        <div className="formIntro">
          <h1 className="h2">Inicia sesión</h1>
          <p className="muted">Bienvenido de vuelta. Ingresa tus credenciales para continuar.</p>
        </div>
        <form className="form" onSubmit={submit} noValidate>
          <label className="label" htmlFor="email">Correo</label>
          <input id="email" type="email" className="input" placeholder="tucorreo@email.com"
                 value={email} onChange={(e)=> setEmail(e.target.value)} required />
          <label className="label" htmlFor="password">Contraseña</label>
          <input id="password" type="password" className="input" placeholder="••••••••"
                 value={pass} onChange={(e)=> setPass(e.target.value)} required />
          {errorMsg && <p className="err" role="alert">{errorMsg}</p>}
          <div className="formRow">
            <button className="btn btn-primary" type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Ingresando..." : "Ingresar"}
            </button>
            <Link className="link" to="/registro">¿No tienes cuenta? Regístrate</Link>
          </div>
        </form>
      </div>
    </section>
  );
}
