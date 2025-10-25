// import React from "react";
// import { Link } from "react-router-dom";

// export default function Comida(){
//   const deals = [
//     { id: 1, titulo: "2x1 en pizzas", negocio: "Pizza Nova", badge:"2x1", colorA:"#b91c1c", colorB:"#ef4444", descripcion:"Lunes y martes" },
//     { id: 2, titulo: "15% en hamburguesas", negocio: "Burger Hub", badge:"-15%", colorA:"#ea580c", colorB:"#f97316", descripcion:"En combo" },
//     { id: 3, titulo: "Café gratis", negocio: "Café Luna", badge:"FREE", colorA:"#6d28d9", colorB:"#8b5cf6", descripcion:"En compras $120+" },
//   ];

//   return (
//     <section className="section">
//       <div className="container">
//         <header style={{display:"flex",justifyContent:"space-between",alignItems:"baseline",gap:12, marginBottom:16}}>
//           <h1 className="h1" style={{margin:0}}>Comida</h1>
//           <Link to="/catalogo" className="link">← Volver al catálogo</Link>
//         </header>

//         <div className="dealGrid">
//           {deals.map(o=>(
//             <article key={o.id} className="dealCard">
//               <div className="dealTop" style={{background:`linear-gradient(90deg, ${o.colorA}, ${o.colorB})`}}>
//                 <span className="dealBadge">{o.badge}</span>
//               </div>
//               <div className="dealBody">
//                 <h4 className="dealTitle">{o.titulo}</h4>
//                 <p className="dealBiz">{o.negocio}</p>
//                 <p className="muted" style={{marginTop:6}}>{o.descripcion}</p>
//                 <button className="btn btn-block" style={{marginTop:10}}>Ver más</button>
//               </div>
//             </article>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }
// src/pages/categorias/Comida.js
import CategoryPage from "./CategoryPage";
export default function Comida(){ 
  return <CategoryPage catId={1} title="Comida" />; 
}
