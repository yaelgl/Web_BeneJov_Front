// src/pages/RegisterPage.js
import React from "react";
import { useNavigate, Link } from "react-router-dom";
import { API_URL } from "../config/api";

export default function RegisterPage() {
  const navigate = useNavigate();

  // --- Estado del formulario ---
  const [form, setForm] = React.useState({
    nombre: "",
    apellido: "",
    email: "",
    pass: "",
    pass2: "",
    telefono: "",
    curp: "",
    calle: "",
    numero: "",
    colonia: "",
    municipio: "",
    cp: "",
  });

  // --- Estado de errores + envío ---
  const [errors, setErrors] = React.useState({});
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  // Helper para actualizar campos controlados
  const setField = (k) => (e) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  // --- Validaciones ---
  const validate = () => {
    const err = {};

    if (!form.nombre.trim()) err.nombre = "Ingresa un nombre";
    if (!form.apellido.trim()) err.apellido = "Ingresa un apellido";

    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email.trim()))
      err.email = "Correo inválido";

    if (form.pass.length < 8) err.pass = "Mínimo 8 caracteres";
    if (form.pass !== form.pass2) err.pass2 = "Las contraseñas no coinciden";

    const tel = form.telefono.replace(/\D/g, "");
    if (!/^[0-9]{10}$/.test(tel)) err.telefono = "Teléfono de 10 dígitos";

    if (!/^[A-Z0-9]{18}$/i.test(form.curp.trim()))
      err.curp = "CURP inválida (18 caracteres)";

    if (!form.calle.trim()) err.calle = "Ingresa la calle";
    if (!form.numero.trim()) err.numero = "Ingresa el número";
    if (!form.colonia.trim()) err.colonia = "Ingresa la colonia";
    if (!form.municipio.trim()) err.municipio = "Ingresa el municipio";
    if (!/^[0-9]{5}$/.test(form.cp.trim())) err.cp = "CP de 5 dígitos";

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  // --- Submit ---
  const submit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    if (isSubmitting) return;

    const direccion = [
      `${form.calle.trim()} ${form.numero.trim()}`,
      form.colonia.trim(),
      form.municipio.trim(),
      `CP ${form.cp}`,
    ].join(", ");

    const payload = {
      nombre: form.nombre.trim(),
      apellidos: form.apellido.trim(),
      correo: form.email.trim().toLowerCase(),
      contrasena: form.pass,
      telefono: form.telefono.replace(/\D/g, ""),
      curp: form.curp.toUpperCase(),
      direccion,
      tipo_usuario: "JOVEN",
    };

    setIsSubmitting(true);

    // timeout opcional (10s)
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);

    try {
      const res = await fetch(`${API_URL}/auth/registrar`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });
      clearTimeout(timeoutId);

      let data = null;
      try { data = await res.json(); } catch {}

      if (!res.ok) {
        const msg =
          data?.message ||
          data?.mensaje ||
          data?.error ||
          `Error ${res.status}. Intenta más tarde.`;
        alert(msg);
        return;
      }

      alert("¡Registro exitoso! Ahora puedes iniciar sesión.");
      navigate("/login");
    } catch (err) {
      if (err.name === "AbortError") {
        alert("Tiempo de espera agotado. Revisa tu conexión e intenta de nuevo.");
      } else {
        alert("No se pudo conectar con el servidor. Intenta más tarde.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  // --- UI ---
  return (
    <section className="section">
      <div className="container formGrid">
        <div className="formIntro">
          <h1 className="h2">Crea tu cuenta</h1>
          <p className="muted">
            Accede a cientos de descuentos y beneficios exclusivos.
          </p>
        </div>

        <form className="form" onSubmit={submit} noValidate>
          <div className="grid2">
            <div>
              <label className="label" htmlFor="nombre">Nombre</label>
              <input
                id="nombre"
                className="input"
                placeholder="Ingresa nombre"
                value={form.nombre}
                onChange={setField("nombre")}
              />
              {errors.nombre && <p className="err">{errors.nombre}</p>}
            </div>

            <div>
              <label className="label" htmlFor="apellido">Apellidos</label>
              <input
                id="apellido"
                className="input"
                placeholder="Ingresa apellidos"
                value={form.apellido}
                onChange={setField("apellido")}
              />
              {errors.apellido && <p className="err">{errors.apellido}</p>}
            </div>
          </div>

          <label className="label" htmlFor="email">Correo</label>
          <input
            id="email"
            type="email"
            className="input"
            placeholder="tucorreo@email.com"
            value={form.email}
            onChange={setField("email")}
          />
          {errors.email && <p className="err">{errors.email}</p>}

          <div className="grid2" style={{ marginTop: 6 }}>
            <div>
              <label className="label" htmlFor="telefono">Teléfono</label>
              <input
                id="telefono"
                className="input"
                placeholder="10 dígitos"
                value={form.telefono}
                onChange={(e) =>
                  setForm((f) => ({
                    ...f,
                    telefono: e.target.value.replace(/[^0-9\s-]/g, ""),
                  }))
                }
                maxLength={14}
              />
              {errors.telefono && <p className="err">{errors.telefono}</p>}
            </div>

            <div>
              <label className="label" htmlFor="curp">CURP</label>
              <input
                id="curp"
                className="input"
                placeholder="CURP"
                value={form.curp}
                onChange={(e) =>
                  setForm((f) => ({ ...f, curp: e.target.value.toUpperCase() }))
                }
                maxLength={18}
              />
              {errors.curp && <p className="err">{errors.curp}</p>}
            </div>
          </div>

          <div className="grid2">
            <div>
              <label className="label" htmlFor="pass">Contraseña</label>
              <input
                id="pass"
                type="password"
                className="input"
                placeholder="••••••••"
                value={form.pass}
                onChange={setField("pass")}
              />
              {errors.pass && <p className="err">{errors.pass}</p>}
            </div>

            <div>
              <label className="label" htmlFor="pass2">Confirmar contraseña</label>
              <input
                id="pass2"
                type="password"
                className="input"
                placeholder="••••••••"
                value={form.pass2}
                onChange={setField("pass2")}
              />
              {errors.pass2 && <p className="err">{errors.pass2}</p>}
            </div>
          </div>

          <hr className="hr" />

          <div className="grid2">
            <div>
              <label className="label" htmlFor="calle">Calle</label>
              <input
                id="calle"
                className="input"
                placeholder="Nombre de la calle"
                value={form.calle}
                onChange={setField("calle")}
              />
              {errors.calle && <p className="err">{errors.calle}</p>}
            </div>

            <div>
              <label className="label" htmlFor="numero">Número</label>
              <input
                id="numero"
                className="input"
                placeholder="No."
                value={form.numero}
                onChange={setField("numero")}
              />
              {errors.numero && <p className="err">{errors.numero}</p>}
            </div>
          </div>

          <div className="grid3">
            <div>
              <label className="label" htmlFor="colonia">Colonia</label>
              <input
                id="colonia"
                className="input"
                placeholder="Colonia"
                value={form.colonia}
                onChange={setField("colonia")}
              />
              {errors.colonia && <p className="err">{errors.colonia}</p>}
            </div>

            <div>
              <label className="label" htmlFor="municipio">Municipio</label>
              <input
                id="municipio"
                className="input"
                placeholder="Municipio"
                value={form.municipio}
                onChange={setField("municipio")}
              />
              {errors.municipio && <p className="err">{errors.municipio}</p>}
            </div>

            <div>
              <label className="label" htmlFor="cp">CP</label>
              <input
                id="cp"
                className="input"
                placeholder="00000"
                value={form.cp}
                onChange={(e) =>
                  setForm((f) => ({
                    ...f,
                    cp: e.target.value.replace(/\D/g, "").slice(0, 5),
                  }))
                }
                maxLength={5}
              />
              {errors.cp && <p className="err">{errors.cp}</p>}
            </div>
          </div>

          <div className="formRow">
            <button className="btn btn-primary" type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Enviando..." : "Registrar"}
            </button>
            <Link className="link" to="/login">
              ¿Ya tienes una cuenta? Inicia sesión
            </Link>
          </div>
        </form>
      </div>
    </section>
  );
}
