// import React from "react";
// import { Link } from "react-router-dom";

// export default function Servicios(){
//   const deals = [
//     { id: 1, titulo: "Clases de manejo -20%", negocio: "AutoEscuela Pro", badge:"-20%", colorA:"#0ea5e9", colorB:"#22d3ee", descripcion:"Paquete 10 hrs" },
//     { id: 2, titulo: "Reparación laptops", negocio: "TechFix", badge:"$299 diag.", colorA:"#6d28d9", colorB:"#8b5cf6", descripcion:"Diagnóstico estudiante" },
//   ];

//   return (
//     <section className="section">
//       <div className="container">
//         <header style={{display:"flex",justifyContent:"space-between",alignItems:"baseline",gap:12, marginBottom:16}}>
//           <h1 className="h1" style={{margin:0}}>Servicios</h1>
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
import CategoryPage from "./CategoryPage";
export default function Servicios(){ return <CategoryPage catId={3} title="Servicios" />; }
