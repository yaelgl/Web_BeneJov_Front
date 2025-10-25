import React from "react";
import { HashRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./auth";

import StyleTag from "./components/StyleTag";
import Header from "./components/Header";
import Footer from "./components/Footer";

import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import TwoStepPage from "./pages/TwoStepPage";
import RegisterPage from "./pages/RegisterPage";
import CatalogPage from "./pages/CatalogPage";
import StaticPage from "./pages/StaticPage";

import Entretenimiento from "./pages/categorias/Entretenimiento";
import Comida from "./pages/categorias/Comida";
import Salud from "./pages/categorias/Salud";
import Belleza from "./pages/categorias/Belleza";
import Educacion from "./pages/categorias/Educacion";
import Moda from "./pages/categorias/Moda";
import Servicios from "./pages/categorias/Servicios";

import RequireBusiness from "./utils/RequireBusiness";
import RequireAdmin from "./utils/RequireAdmin";
import AnalyticsPage from "./pages/AnalyticsPage";
// import InventoryPage from "./pages/InventoryPage";

import DiscountsPage from "./pages/DiscountsPage";
import AdminDashboard from "./pages/AdminDashboard";
import AdminUsuariosPage from "./pages/AdminUsuariosPage";
import AdminNegociosPage from "./pages/AdminNegociosPage";

function Layout() {
  return (
    <div className="site">
      <Header logoSrc="/logo-bj.png" brand="BENEFICIO JOVEN" />
      <main id="main" className="main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/verificacion" element={<TwoStepPage />} />
          <Route path="/registro" element={<RegisterPage />} />
          <Route path="/catalogo" element={<CatalogPage />} />

          <Route
            path="/dashboard"
            element={
              <RequireBusiness>
                <AnalyticsPage />
              </RequireBusiness>
            }
          />
          <Route 
            path="/admin-dashboard" 
            element={
              <RequireAdmin> 
                <AdminDashboard />
              </RequireAdmin>
            } 
          />
            
          <Route 
            path="/admin-usuarios"  
              element={
              <RequireAdmin><AdminUsuariosPage />
              </RequireAdmin>
            } 
          />
            
          <Route
            path="/admin-negocios"
            element={<RequireAdmin><AdminNegociosPage /></RequireAdmin>} // Era AdminUsuariosPage
          />
         
          
         <Route
            path="/descuentos"
            element={
              <RequireBusiness>
                <DiscountsPage />
              </RequireBusiness>
            }
          />

          <Route path="/terminos" element={<StaticPage title="Términos" />} />
          <Route path="/privacidad" element={<StaticPage title="Privacidad" />} />
          <Route path="/soporte" element={<StaticPage title="Soporte" />} />

          {/* Categorías */}
          <Route path="/categoria/entretenimiento" element={<Entretenimiento/>} />
          <Route path="/categoria/comida" element={<Comida/>} />
          <Route path="/categoria/salud" element={<Salud/>} />
          <Route path="/categoria/belleza" element={<Belleza/>} />
          <Route path="/categoria/educacion" element={<Educacion/>} />
          <Route path="/categoria/moda" element={<Moda/>} />
          <Route path="/categoria/servicios" element={<Servicios/>} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <>
      <StyleTag />
      <AuthProvider>
        <HashRouter>
          <Layout />
        </HashRouter>
      </AuthProvider>
    </>
  );
}
