import React from "react";

export default function StaticPage({
  title = "Información legal y soporte",
  lastUpdated = "Octubre 2025",
  supportEmail = "soporte@beneficiojoven.mx",
}) {
  return (
    <section className="section">
      <div className="container">
        {/* Título general */}
        <h1 className="h2" style={{ marginBottom: 6 }}>{title}</h1>
        <p className="muted" style={{ marginTop: 0 }}>Última actualización: {lastUpdated}</p>

        {/* Índice */}
        <nav
          aria-label="Índice"
          style={{
            background: "#f7f7fb",
            border: "1px solid #eee",
            borderRadius: 10,
            padding: "12px 16px",
            margin: "16px 0 24px",
          }}
        >
          <strong style={{ display: "block", marginBottom: 8 }}>Contenido</strong>
          <ul style={{ margin: 0, paddingLeft: 18, lineHeight: 1.7 }}>
            <li><a className="link" href="#terminos">Términos y Condiciones</a></li>
            <li><a className="link" href="#privacidad">Aviso de Privacidad</a></li>
            <li><a className="link" href="#soporte">Soporte</a></li>
          </ul>
        </nav>

        {/* TÉRMINOS */}
        <article id="terminos" style={{ scrollMarginTop: 80 }}>
          <h2 className="h2" style={{ fontSize: 22, marginTop: 0 }}>Términos y Condiciones</h2>
          <p>
            Estos Términos y Condiciones regulan el uso de la plataforma Beneficio Joven
            (en adelante, la “Plataforma”). Al registrarte o utilizar la Plataforma,
            aceptas íntegramente estos Términos. Si no estás de acuerdo, por favor
            no utilices nuestros servicios.
          </p>
          <h3 className="h2" style={{ fontSize: 18, marginTop: 16 }}>1. Uso permitido</h3>
          <ul>
            <li>Debes proporcionar información veraz y mantener actualizada tu cuenta.</li>
            <li>No está permitido el uso para fines fraudulentos o que afecten a terceros.</li>
            <li>Podemos suspender o cancelar cuentas que incumplan estos Términos.</li>
          </ul>

          <h3 className="h2" style={{ fontSize: 18, marginTop: 16 }}>2. Contenidos y descuentos</h3>
          <p>
            Los descuentos, condiciones y vigencias son determinados por los negocios
            aliados y pueden modificarse sin previo aviso. La Plataforma muestra
            información de buena fe, pero no garantiza disponibilidad o equivalencias.
          </p>

          <h3 className="h2" style={{ fontSize: 18, marginTop: 16 }}>3. Responsabilidad</h3>
          <p>
            La Plataforma se ofrece “tal cual”. No garantizamos ausencia de errores,
            disponibilidad continua ni adecuación para un fin particular. En la medida
            permitida por la ley, no somos responsables por daños indirectos o
            consecuenciales derivados del uso del servicio.
          </p>

          <h3 className="h2" style={{ fontSize: 18, marginTop: 16 }}>4. Cambios a los Términos</h3>
          <p>
            Podemos actualizar estos Términos en cualquier momento. La versión vigente
            será la publicada en esta página, con su fecha de actualización.
          </p>
        </article>

        <hr className="hr" style={{ margin: "24px 0" }} />

        {/* PRIVACIDAD */}
        <article id="privacidad" style={{ scrollMarginTop: 80 }}>
          <h2 className="h2" style={{ fontSize: 22, marginTop: 0 }}>Aviso de Privacidad</h2>
          <p>
            En Beneficio Joven cuidamos tu información personal. Este Aviso describe
            qué datos recopilamos, con qué fines y cómo puedes ejercer tus derechos.
          </p>

          <h3 className="h2" style={{ fontSize: 18, marginTop: 16 }}>1. Datos que recolectamos</h3>
          <ul>
            <li>Datos de registro: nombre, correo electrónico, contraseña.</li>
            <li>Datos de uso: páginas visitadas, acciones dentro de la app y estadísticas.</li>
            <li>Datos técnicos: IP, dispositivo, sistema operativo y navegador.</li>
          </ul>

          <h3 className="h2" style={{ fontSize: 18, marginTop: 16 }}>2. Finalidades</h3>
          <ul>
            <li>Prestar y mejorar los servicios de la Plataforma.</li>
            <li>Mostrar descuentos relevantes y métricas de uso.</li>
            <li>Prevención de fraude, seguridad y cumplimiento legal.</li>
          </ul>

          <h3 className="h2" style={{ fontSize: 18, marginTop: 16 }}>3. Conservación y seguridad</h3>
          <p>
            Conservamos los datos el tiempo necesario para las finalidades descritas
            y aplicamos medidas razonables de seguridad. Ningún método es infalible,
            pero trabajamos para proteger tu información.
          </p>

          <h3 className="h2" style={{ fontSize: 18, marginTop: 16 }}>4. Tus derechos</h3>
          <p>
            Puedes solicitar acceso, rectificación o eliminación de tus datos,
            así como oponerte o limitar su tratamiento, escribiendo a{" "}
            <a className="link" href={`mailto:${supportEmail}`}>{supportEmail}</a>.
          </p>
        </article>

        <hr className="hr" style={{ margin: "24px 0" }} />

        {/* SOPORTE */}
        <article id="soporte" style={{ scrollMarginTop: 80 }}>
          <h2 className="h2" style={{ fontSize: 22, marginTop: 0 }}>Soporte</h2>
          <p>
            ¿Tienes dudas, sugerencias o necesitas ayuda con tu cuenta?
            Nuestro equipo está para apoyarte.
          </p>

          <h3 className="h2" style={{ fontSize: 18, marginTop: 16 }}>Canales de contacto</h3>
          <ul>
            <li>Correo: <a className="link" href={`mailto:${supportEmail}`}>{supportEmail}</a></li>
            <li>Horario de atención: L–V de 9:00 a 18:00 (hora local).</li>
          </ul>

          <h3 className="h2" style={{ fontSize: 18, marginTop: 16 }}>Guía rápida</h3>
          <ol>
            <li>Verifica que tu app esté actualizada y tu sesión activa.</li>
            <li>Revisa la vigencia del descuento y las condiciones del negocio.</li>
            <li>Si el problema persiste, envíanos captura y descripción del error.</li>
          </ol>

          <p className="muted" style={{ marginTop: 12 }}>
            Responderemos lo antes posible. Agradecemos tu paciencia.
          </p>
        </article>
      </div>
    </section>
  );
}
