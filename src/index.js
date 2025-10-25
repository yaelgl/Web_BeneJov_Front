import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

ReactDOM.createRoot(document.getElementById("root")).render(<App />);



// import React, { useRef, useState } from "react";
// import ReactDOM from "react-dom/client";
// import {
//   HashRouter,
//   Routes,
//   Route,
//   Link,
//   Outlet,
//   useNavigate
// } from "react-router-dom";
// import Header from "./Header";
// import { AuthProvider, useAuth } from "./auth";

// // =====================
// //  App Root
// // =====================
// const root = ReactDOM.createRoot(document.getElementById("root"));
// const API_URL = "http://54.144.192.111:8080/api";

// function App(){
//   return (
//     <>
//       <StyleTag/>
//       <AuthProvider>                           {/* 👈 Provider arriba */}
//         <HashRouter>                           {/* 👈 HashRouter (no BrowserRouter) */}
//           <Routes>
//             <Route element={<Layout/>}>
//               <Route path="/" element={<HomePage/>} />
//               <Route path="/login" element={<LoginPage/>} />
//               <Route path="/verificacion" element={<TwoStepPage/>} />
//               <Route path="/registro" element={<RegisterPage/>} />
//               <Route path="/catalogo" element={<CatalogPage/>} />

//               {/* páginas estáticas */}
//               <Route path="/terminos" element={<StaticPage title="Términos" />} />
//               <Route path="/privacidad" element={<StaticPage title="Privacidad" />} />
//               <Route path="/soporte" element={<StaticPage title="Soporte" />} />
//             </Route>
//           </Routes>
//         </HashRouter>
//       </AuthProvider>
//     </>
//   );
// }

// //-----------
// function StaticPage({ title }) {
//   return (
//     <section className="section">
//       <div className="container">
//         <h1 className="h2">{title}</h1>
//         <p className="muted">Contenido próximamente.</p>
//       </div>
//     </section>
//   );
// }

// //------------
// // =====================
// //  Layout (cabecera + pie)
// // =====================
// function Layout() {
//   return (
//     <div className="site">
//       {/* Usa el Header importado y tu logo desde /public */}
//       <Header logoSrc="/logo-bj.png" brand="BENEFICIO JOVEN" />
//       <main id="main" className="main">
//         <Outlet />
//       </main>
//       <Footer />
//     </div>
//   );
// }

// // =====================
// //  Footer
// // =====================
// function Footer() {
//   return (
//     <footer className="footer">
//       <div className="container footerGrid">
//         <div>
//           <div className="brandRow">
//             <img
//               src="/logo-bj.png"
//               alt="Beneficio Joven"
//               className="brandLogo"
//             />
//             <strong>Beneficio Joven</strong>
//           </div>
//           <p className="muted">
//             Descuentos y beneficios para estudiantes y negocios aliados.
//           </p>
//         </div>
//         <nav className="footerNav">
//   <Link to="/terminos" className="footLink">Términos</Link>
//   <Link to="/privacidad" className="footLink">Privacidad</Link>
//   <Link to="/soporte" className="footLink">Soporte</Link>
// </nav>
//         <p className="copyright">
//           © {new Date().getFullYear()} Beneficio Joven
//         </p>
//       </div>
//     </footer>
//   );
// }

// // =====================
// //  Home (landing)
// // =====================
// function HomePage() {
//   return (
//     <>
//       {/* HERO */}
//       <section className="hero">
//         <div className="container heroGrid">
//           <div className="heroCopy">
//             <h1 className="h1">
//               Tu tarjeta de beneficios,{" "}
//               <span className="grad">en un solo lugar</span>.
//             </h1>
//             <p className="lead">
//               Regístrate gratis y descubre descuentos verificados en comida,
//               entretenimiento, salud y más.
//             </p>
//             <div className="ctaRow">
//               <Link to="/registro" className="btn btn-primary">
//                 Crear cuenta
//               </Link>
//               <Link to="/catalogo" className="btn">
//                 Ver catálogo
//               </Link>
//             </div>
//             <ul className="bullets">
//               <li>Sin costo de registro</li>
//               <li>Ofertas actualizadas semanalmente</li>
//               <li>Canje con código QR</li>
//             </ul>
//           </div>
//           <div
//             className="heroCard"
//             role="img"
//             aria-label="Vista previa de descuentos"
//           >
//             <div className="heroBadge">-30%</div>
//             <div className="heroBadge b2">2x1</div>
//             <h3>Descuentos cerca de ti</h3>
//             <p className="muted">Explora beneficios por categoría o negocio.</p>
//           </div>
//         </div>
//       </section>

//       {/* SECCIÓN BENEFICIOS */}
//       <section id="beneficios" className="section">
//         <div className="container">
//           <h2 className="h2">¿Por qué usar Beneficio Joven?</h2>
//           <div className="features">
//             <article className="feature">
//               <div className="featIcon" aria-hidden>
//                 🎟️
//               </div>
//               <h3>Descuentos reales</h3>
//               <p className="muted">
//                 Alianzas verificadas con negocios locales y marcas conocidas.
//               </p>
//             </article>
//             <article className="feature">
//               <div className="featIcon" aria-hidden>
//                 ⚡
//               </div>
//               <h3>Canje rápido</h3>
//               <p className="muted">
//                 Usa tu QR para validar redenciones en segundos.
//               </p>
//             </article>
//             <article className="feature">
//               <div className="featIcon" aria-hidden>
//                 🔒
//               </div>
//               <h3>Seguro</h3>
//               <p className="muted">
//                 Tus datos viajan cifrados y cumplen buenas prácticas.
//               </p>
//             </article>
//           </div>
//         </div>
//       </section>

//       {/* CTA INTERMEDIA */}
//       <section className="ctaStrip">
//         <div className="container ctaStripRow">
//           <h3>¿Listo para empezar?</h3>
//           <div className="ctaRow">
//             <Link to="/registro" className="btn btn-primary">
//               Crear cuenta
//             </Link>
//             <Link to="/login" className="btn">
//               Ya tengo cuenta
//             </Link>
//           </div>
//         </div>
//       </section>

//       {/* FAQ */}
//       <section id="faq" className="section">
//         <div className="container">
//           <h2 className="h2">Preguntas frecuentes</h2>
//         </div>
//       </section>
//     </>
//   );
// }

// // =====================
// //  Login + 2FA + Registro
// // =====================
// // function LoginPage() {
// //   const navigate = useNavigate();
// //   return (
// //     <section className="section">
// //       <div className="container formGrid">
// //         <div className="formIntro">
// //           <h1 className="h2">Inicia sesión</h1>
// //           <p className="muted">
// //             Bienvenido de vuelta. Ingresa tus credenciales para continuar.
// //           </p>
// //         </div>
// //         <form
// //           className="form"
// //           onSubmit={(e) => {
// //             e.preventDefault();
// //             navigate("/verificacion");
// //           }}
// //         >
// //           <label className="label" htmlFor="email">
// //             Correo
// //           </label>
// //           <input
// //             id="email"
// //             type="email"
// //             className="input"
// //             placeholder="tucorreo@email.com"
// //             required
// //           />
// //           <label className="label" htmlFor="password">
// //             Contraseña
// //           </label>
// //           <input
// //             id="password"
// //             type="password"
// //             className="input"
// //             placeholder="••••••••"
// //             required
// //           />
// //           <div className="formRow">
// //             <button className="btn btn-primary" type="submit">
// //               Continuar
// //             </button>
// //             <Link className="link" to="/registro">
// //               ¿No tienes cuenta? Regístrate
// //             </Link>
// //           </div>
// //         </form>
// //       </div>
// //     </section>
// //   );
// // }
// //----------------------------- intneto de lgoin



// function LoginPage(){
//   const navigate = useNavigate();
//   const { login } = useAuth();
//   const [email, setEmail] = useState("");
//   const [pass, setPass] = useState("");
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [errorMsg, setErrorMsg] = useState("");

//   const submit = async (e) => {
//     e.preventDefault();
//     setErrorMsg("");
//     if (isSubmitting) return;

//     // validación mínima
//     if (!email || !pass) {
//       setErrorMsg("Ingresa tu correo y contraseña.");
//       return;
//     }

//     setIsSubmitting(true);

//     // timeout opcional (10s)
//     const controller = new AbortController();
//     const to = setTimeout(() => controller.abort(), 10000);

//     try {
//       const res = await fetch(`${API_URL}/auth/login-token`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           correo: email.trim().toLowerCase(),
//           contrasena: pass,
//         }),
//         signal: controller.signal,
//       });

//       clearTimeout(to);

//       let data = null;
//       try { data = await res.json(); } catch {}

//       if (!res.ok) {
//         // mensaje del backend si existe; maneja 401/400
//         const msg = data?.message || data?.mensaje || "Credenciales inválidas.";
//         setErrorMsg(msg);
//         return;
//       }

//       // ÉXITO: guarda token y usuario
//       const { token, usuario } = data || {};
//       if (!token) {
//         setErrorMsg("Respuesta sin token. Intenta más tarde.");
//         return;
//       }

//       localStorage.setItem("token", token);
//       if (usuario) localStorage.setItem("user", JSON.stringify(usuario));
//       login(token, usuario);
//       // (Opcional) muestra un toast/alert breve
//       // alert("Inicio de sesión exitoso");

//       // Redirige a donde quieras (ej. catálogo o dashboard)
//       navigate("/catalogo");
//     } catch (err) {
//       if (err.name === "AbortError") {
//         setErrorMsg("Tiempo de espera agotado. Intenta de nuevo.");
//       } else {
//         setErrorMsg("No se pudo conectar con el servidor.");
//       }
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   return (
//     <section className="section">
//       <div className="container formGrid">
//         <div className="formIntro">
//           <h1 className="h2">Inicia sesión</h1>
//           <p className="muted">Bienvenido de vuelta. Ingresa tus credenciales para continuar.</p>
//         </div>

//         <form className="form" onSubmit={submit} noValidate>
//           <label className="label" htmlFor="email">Correo</label>
//           <input
//             id="email"
//             type="email"
//             className="input"
//             placeholder="tucorreo@email.com"
//             value={email}
//             onChange={(e)=> setEmail(e.target.value)}
//             required
//           />

//           <label className="label" htmlFor="password">Contraseña</label>
//           <input
//             id="password"
//             type="password"
//             className="input"
//             placeholder="••••••••"
//             value={pass}
//             onChange={(e)=> setPass(e.target.value)}
//             required
//           />

//           {errorMsg && <p className="err" role="alert">{errorMsg}</p>}

//           <div className="formRow">
//             <button className="btn btn-primary" type="submit" disabled={isSubmitting}>
//               {isSubmitting ? "Ingresando..." : "Ingresar"}
//             </button>
//             <Link className="link" to="/registro">¿No tienes cuenta? Regístrate</Link>
//           </div>
//         </form>
//       </div>
//     </section>
//   );
// }


// export async function authFetch(url, options = {}) {
//   const token = localStorage.getItem("token");
//   const headers = {
//     ...(options.headers || {}),
//     ...(token ? { Authorization: `Bearer ${token}` } : {}),
//   };
//   return fetch(url, { ...options, headers });
// }

// // function logout(navigate) {
// //   localStorage.removeItem("token");
// //   localStorage.removeItem("user");
// //   navigate("/login");
// // }


// //-----------------------------
// function TwoStepPage() {
//   const [emailMask] = useState("XXXXX@example.com");
//   const [code, setCode] = useState(["", "", "", ""]);
//   const inputsRef = useRef([]);

//   const onChange = (i, val) => {
//     if (!/^[0-9]?$/.test(val)) return;
//     const next = [...code];
//     next[i] = val;
//     setCode(next);
//     if (val && i < 3) inputsRef.current[i + 1]?.focus();
//   };
//   const onKeyDown = (i, e) => {
//     if (e.key === "Backspace" && !code[i] && i > 0)
//       inputsRef.current[i - 1]?.focus();
//   };
//   const onPaste = (e) => {
//     const txt = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 4);
//     if (!txt) return;
//     const arr = txt.split("");
//     setCode([arr[0] || "", arr[1] || "", arr[2] || "", arr[3] || ""]);
//     inputsRef.current[Math.min(txt.length - 1, 3)]?.focus();
//     e.preventDefault();
//   };
//   const confirmar = (e) => {
//     e.preventDefault();
//     const pin = code.join("");
//     if (pin.length !== 4) return alert("Ingresa el código completo");
//     alert("Código enviado: " + pin);
//   };

//   return (
//     <section className="section">
//       <div className="container formGrid">
//         <div className="formIntro">
//           <h1 className="h2">Verificación de 2 pasos</h1>
//           <p className="muted">
//             Enviamos un código al correo <b>{emailMask}</b>.
//           </p>
//         </div>
//         <form className="form" onSubmit={confirmar}>
//           <div className="otpRow" onPaste={onPaste}>
//             {code.map((v, i) => (
//               <input
//                 key={i}
//                 ref={(el) => (inputsRef.current[i] = el)}
//                 className="otpInput"
//                 inputMode="numeric"
//                 maxLength={1}
//                 value={v}
//                 onChange={(e) => onChange(i, e.target.value)}
//                 onKeyDown={(e) => onKeyDown(i, e)}
//                 aria-label={`Dígito ${i + 1}`}
//               />
//             ))}
//           </div>
//           <div className="formRow">
//             <button className="btn btn-primary" type="submit">
//               Confirmar
//             </button>
//             <button
//               className="link asButton"
//               type="button"
//               onClick={() => alert("Reenviado (demo)")}
//             >
//               Reenviar código
//             </button>
//           </div>
//         </form>
//       </div>
//     </section>
//   );
// }

// function RegisterPage() {
//   const navigate = useNavigate();
//   const [form, setForm] = useState({
//     nombre: "",
//     apellido: "",
//     email: "",
//     pass: "",
//     pass2: "",
//     telefono: "",
//     curp: "",
//     calle: "",
//     numero: "",
//     colonia: "",
//     municipio: "",
//     cp: "",
//   });
//   const [errors, setErrors] = useState({});
//   const setField = (k) => (e) =>
//     setForm((f) => ({ ...f, [k]: e.target.value }));

//   const validate = () => {
//     const err = {};
//     if (!form.nombre.trim()) err.nombre = "Ingresa un nombre";
//     if (!form.apellido.trim()) err.apellido = "Ingresa un apellido";
//     if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email))
//       err.email = "Correo inválido";
//     if (form.pass.length < 8) err.pass = "Mínimo 8 caracteres";
//     if (form.pass !== form.pass2) err.pass2 = "Las contraseñas no coinciden";
//     const tel = form.telefono.replace(/\D/g, "");
//     if (!/^[0-9]{10}$/.test(tel)) err.telefono = "Teléfono de 10 dígitos";
//     if (!/^[A-Z0-9]{18}$/i.test(form.curp))
//       err.curp = "CURP inválida (18 caracteres)";
//     if (!form.calle.trim()) err.calle = "Ingresa la calle";
//     if (!form.numero.trim()) err.numero = "Ingresa el número";
//     if (!form.colonia.trim()) err.colonia = "Ingresa la colonia";
//     if (!form.municipio.trim()) err.municipio = "Ingresa el municipio";
//     if (!/^[0-9]{5}$/.test(form.cp)) err.cp = "CP de 5 dígitos";
//     setErrors(err);
//     return Object.keys(err).length === 0;
//   };

//   // API URL (ajusta según tu entorno)

//   // arriba del componente (estado y URL base)
//   const [isSubmitting, setIsSubmitting] = useState(false);

//   const submit = async (e) => {
//     e.preventDefault();
//     if (!validate()) return;

//     const direccion = [
//       `${form.calle.trim()} ${form.numero.trim()}`,
//       form.colonia.trim(),
//       form.municipio.trim(),
//       `CP ${form.cp}`,
//     ].join(", ");

//     const payload = {
//       nombre: form.nombre.trim(),
//       apellidos: form.apellido.trim(),
//       correo: form.email.trim().toLowerCase(),
//       contrasena: form.pass,
//       telefono: form.telefono.replace(/\D/g, ""),
//       curp: form.curp.toUpperCase(),
//       direccion,
//       tipo_usuario: "JOVEN",
//     };

//     if (isSubmitting) return;
//     setIsSubmitting(true);

//     const controller = new AbortController();
//     const timeoutId = setTimeout(() => controller.abort(), 10000); // 10s

//     try {
//       const res = await fetch(`${API_URL}/auth/registrar`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(payload),
//         signal: controller.signal,
//       });
//       clearTimeout(timeoutId);

//       let data = null;
//       try {
//         data = await res.json();
//       } catch {}

//       if (!res.ok) {
//         const msg =
//           data?.message ||
//           data?.error ||
//           `Error ${res.status}. Intenta más tarde.`;
//         alert(msg);
//         return;
//       }

//       alert("¡Registro exitoso!");
//       navigate("/login");
//     } catch (err) {
//       if (err.name === "AbortError") {
//         alert(
//           "Tiempo de espera agotado. Revisa tu conexión e intenta de nuevo."
//         );
//       } else {
//         alert("No se pudo conectar con el servidor. Intenta más tarde.");
//       }
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   return (
//     <section className="section">
//       <div className="container formGrid">
//         <div className="formIntro">
//           <h1 className="h2">Crea tu cuenta</h1>
//           <p className="muted">
//             Accede a cientos de descuentos y beneficios exclusivos.
//           </p>
//         </div>
//         <form className="form" onSubmit={submit} noValidate>
//           <div className="grid2">
//             <div>
//               <label className="label" htmlFor="nombre">
//                 Nombre
//               </label>
//               <input
//                 id="nombre"
//                 className="input"
//                 placeholder="Ingresa nombre"
//                 value={form.nombre}
//                 onChange={setField("nombre")}
//               />
//               {errors.nombre && <p className="err">{errors.nombre}</p>}
//             </div>
//             <div>
//               <label className="label" htmlFor="apellido">
//                 Apellidos
//               </label>
//               <input
//                 id="apellido"
//                 className="input"
//                 placeholder="Ingresa apellidos"
//                 value={form.apellido}
//                 onChange={setField("apellido")}
//               />
//               {errors.apellido && <p className="err">{errors.apellido}</p>}
//             </div>
//           </div>

//           <label className="label" htmlFor="email">
//             Correo
//           </label>
//           <input
//             id="email"
//             type="email"
//             className="input"
//             placeholder="tucorreo@email.com"
//             value={form.email}
//             onChange={setField("email")}
//           />
//           {errors.email && <p className="err">{errors.email}</p>}

//           <div className="grid2" style={{ marginTop: 6 }}>
//             <div>
//               <label className="label" htmlFor="telefono">
//                 Teléfono
//               </label>
//               <input
//                 id="telefono"
//                 className="input"
//                 placeholder="10 dígitos"
//                 value={form.telefono}
//                 onChange={(e) =>
//                   setForm((f) => ({
//                     ...f,
//                     telefono: e.target.value.replace(/[^0-9\s-]/g, ""),
//                   }))
//                 }
//                 maxLength={14}
//               />
//               {errors.telefono && <p className="err">{errors.telefono}</p>}
//             </div>
//             <div>
//               <label className="label" htmlFor="curp">
//                 CURP
//               </label>
//               <input
//                 id="curp"
//                 className="input"
//                 placeholder="CURP"
//                 value={form.curp}
//                 onChange={(e) =>
//                   setForm((f) => ({ ...f, curp: e.target.value.toUpperCase() }))
//                 }
//                 maxLength={18}
//               />
//               {errors.curp && <p className="err">{errors.curp}</p>}
//             </div>
//           </div>

//           <div className="grid2">
//             <div>
//               <label className="label" htmlFor="pass">
//                 Contraseña
//               </label>
//               <input
//                 id="pass"
//                 type="password"
//                 className="input"
//                 placeholder="••••••••"
//                 value={form.pass}
//                 onChange={setField("pass")}
//               />
//               {errors.pass && <p className="err">{errors.pass}</p>}
//             </div>
//             <div>
//               <label className="label" htmlFor="pass2">
//                 Confirmar contraseña
//               </label>
//               <input
//                 id="pass2"
//                 type="password"
//                 className="input"
//                 placeholder="••••••••"
//                 value={form.pass2}
//                 onChange={setField("pass2")}
//               />
//               {errors.pass2 && <p className="err">{errors.pass2}</p>}
//             </div>
//           </div>

//           <hr className="hr" />

//           <div className="grid2">
//             <div>
//               <label className="label" htmlFor="calle">
//                 Calle
//               </label>
//               <input
//                 id="calle"
//                 className="input"
//                 placeholder="Nombre de la calle"
//                 value={form.calle}
//                 onChange={setField("calle")}
//               />
//               {errors.calle && <p className="err">{errors.calle}</p>}
//             </div>
//             <div>
//               <label className="label" htmlFor="numero">
//                 Número
//               </label>
//               <input
//                 id="numero"
//                 className="input"
//                 placeholder="No."
//                 value={form.numero}
//                 onChange={setField("numero")}
//               />
//               {errors.numero && <p className="err">{errors.numero}</p>}
//             </div>
//           </div>

//           <div className="grid3">
//             <div>
//               <label className="label" htmlFor="colonia">
//                 Colonia
//               </label>
//               <input
//                 id="colonia"
//                 className="input"
//                 placeholder="Colonia"
//                 value={form.colonia}
//                 onChange={setField("colonia")}
//               />
//               {errors.colonia && <p className="err">{errors.colonia}</p>}
//             </div>
//             <div>
//               <label className="label" htmlFor="municipio">
//                 Municipio
//               </label>
//               <input
//                 id="municipio"
//                 className="input"
//                 placeholder="Municipio"
//                 value={form.municipio}
//                 onChange={setField("municipio")}
//               />
//               {errors.municipio && <p className="err">{errors.municipio}</p>}
//             </div>
//             <div>
//               <label className="label" htmlFor="cp">
//                 CP
//               </label>
//               <input
//                 id="cp"
//                 className="input"
//                 placeholder="00000"
//                 value={form.cp}
//                 onChange={(e) =>
//                   setForm((f) => ({
//                     ...f,
//                     cp: e.target.value.replace(/\D/g, "").slice(0, 5),
//                   }))
//                 }
//                 maxLength={5}
//               />
//               {errors.cp && <p className="err">{errors.cp}</p>}
//             </div>
//           </div>

//           <div className="formRow">
//             <button
//               className="btn btn-primary"
//               type="submit"
//               disabled={isSubmitting}
//             >
//               {isSubmitting ? "Enviando..." : "Registrar"}
//             </button>
//             <Link className="link" to="/login">
//               ¿Ya tienes una cuenta? Inicia sesión
//             </Link>
//           </div>
//         </form>
//       </div>
//     </section>
//   );
// }

// // =====================
// //  Catálogo
// // =====================
// function CatalogPage() {
//   const categorias = [
//     { id: 1, nombre: "Entretenimiento", emoji: "🎬" },
//     { id: 2, nombre: "Comida", emoji: "🍔" },
//     { id: 3, nombre: "Salud", emoji: "💊" },
//     { id: 4, nombre: "Belleza", emoji: "💅" },
//     { id: 5, nombre: "Educación", emoji: "📚" },
//     { id: 6, nombre: "Moda y Accesorios", emoji: "👗" },
//     { id: 7, nombre: "Servicios", emoji: "🛠️" },
//   ];

//   const ofertas = [
//     {
//       id: 101,
//       titulo: "30% en cafeteras",
//       negocio: "Café Luna",
//       descripcion: "Modelos seleccionados",
//       badge: "-30%",
//       colorA: "#6d28d9",
//       colorB: "#8b5cf6",
//     },
//     {
//       id: 102,
//       titulo: "2x1 en pizzas",
//       negocio: "Pizza Nova",
//       descripcion: "Lunes y martes",
//       badge: "2x1",
//       colorA: "#b91c1c",
//       colorB: "#ef4444",
//     },
//     {
//       id: 103,
//       titulo: "15% en tenis",
//       negocio: "Sportix",
//       descripcion: "Solo running",
//       badge: "-15%",
//       colorA: "#047857",
//       colorB: "#10b981",
//     },
//   ];

//   const [index, setIndex] = useState(0);
//   const total = ofertas.length;
//   React.useEffect(() => {
//     const t = setInterval(() => setIndex((i) => (i + 1) % total), 4200);
//     return () => clearInterval(t);
//   }, [total]);
//   const prev = () => setIndex((i) => (i - 1 + total) % total);
//   const next = () => setIndex((i) => (i + 1) % total);

//   return (
//     <>
//       <section className="subHero">
//         <div className="container subHeroRow">
//           <h1 className="h1">Descubre descuentos</h1>
//           <p className="muted">
//             Explora por categoría o navega ofertas destacadas.
//           </p>
//         </div>
//       </section>

//       <section className="section">
//         <div className="container">
//           {/* Carrusel */}
//           <div className="carousel">
//             <div
//               className="track"
//               style={{ transform: `translateX(-${index * 100}%)` }}
//             >
//               {ofertas.map((o) => (
//                 <article
//                   key={o.id}
//                   className="slide"
//                   style={{
//                     background: `linear-gradient(90deg, ${o.colorA}, ${o.colorB})`,
//                   }}
//                 >
//                   <div className="slideBadge">{o.badge}</div>
//                   <div className="slideBody">
//                     <h3 className="slideTitle">{o.titulo}</h3>
//                     <p className="slideBiz">{o.negocio}</p>
//                     <p className="slideDesc">{o.descripcion}</p>
//                     <button className="btn btn-light">Ver productos</button>
//                   </div>
//                 </article>
//               ))}
//             </div>
//             <button
//               className="navBtn left"
//               onClick={prev}
//               aria-label="Anterior"
//             >
//               ‹
//             </button>
//             <button
//               className="navBtn right"
//               onClick={next}
//               aria-label="Siguiente"
//             >
//               ›
//             </button>
//             <div className="dots">
//               {ofertas.map((_, i) => (
//                 <button
//                   key={i}
//                   className={`dot ${i === index ? "active" : ""}`}
//                   onClick={() => setIndex(i)}
//                   aria-label={`Ir al slide ${i + 1}`}
//                 />
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>

//       <section className="section">
//         <div className="container">
//           <h2 className="h2">Categorías</h2>
//           <div className="catGrid">
//             {categorias.map((c) => (
//               <button key={c.id} className="catCard">
//                 <span className="catEmoji">{c.emoji}</span>
//                 <span className="catName">{c.nombre}</span>
//               </button>
//             ))}
//           </div>
//         </div>
//       </section>

//       <section className="section">
//         <div className="container">
//           <h2 className="h2">Destacados</h2>
//           <div className="dealGrid">
//             {ofertas.map((o) => (
//               <article key={`card-${o.id}`} className="dealCard">
//                 <div
//                   className="dealTop"
//                   style={{
//                     background: `linear-gradient(90deg, ${o.colorA}, ${o.colorB})`,
//                   }}
//                 >
//                   <span className="dealBadge">{o.badge}</span>
//                 </div>
//                 <div className="dealBody">
//                   <h4 className="dealTitle">{o.titulo}</h4>
//                   <p className="dealBiz">{o.negocio}</p>
//                   <button className="btn btn-block">Ver más</button>
//                 </div>
//               </article>
//             ))}
//           </div>
//         </div>
//       </section>
//     </>
//   );
// }

// // =====================
// //  Estilos (look web moderno)
// // =====================
// function StyleTag() {
//   const css = `
// `;
//   return <style dangerouslySetInnerHTML={{ __html: css }} />;
// }

// // =====================
// //  Render
// // =====================
// root.render(<App />);
