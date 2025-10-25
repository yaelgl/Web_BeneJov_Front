import React from "react";
import { Link } from "react-router-dom";

export default function Footer(){
  return (
    <footer className="footer">
      <div className="container footerGrid">
        <div>
          <div className="brandRow">
            <img src="/logo-bj.png" alt="Beneficio Joven" className="brandLogo" />
            <strong>Beneficio Joven</strong>
          </div>
          <p className="footLink">Descuentos y beneficios para estudiantes y negocios aliados.</p>
        </div>
        <nav className="footerNav">
          <Link to="/terminos" className="footLink">Términos</Link>
          <Link to="/privacidad" className="footLink">Privacidad</Link>
          <Link to="/soporte" className="footLink">Soporte</Link>
        </nav>
        <p className="copyright">© {new Date().getFullYear()} Beneficio Joven</p>
      </div>
    </footer>
  );
}
