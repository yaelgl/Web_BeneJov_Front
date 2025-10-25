// import React from "react";
// import { Link } from "react-router-dom";

// export default function Entretenimiento(){
//   const deals = [
//     { id: 1, titulo: "2x1 en cine", negocio: "Cinépolis", badge:"2x1", colorA:"#1d4ed8", colorB:"#60a5fa", descripcion:"Lunes y miércoles" },
//     { id: 2, titulo: "30% en boliche", negocio: "StrikeZone", badge:"-30%", colorA:"#7c3aed", colorB:"#a78bfa", descripcion:"Antes de las 6pm" },
//     { id: 3, titulo: "10% en conciertos", negocio: "TicketLive", badge:"-10%", colorA:"#0ea5e9", colorB:"#22d3ee", descripcion:"Evento seleccionado" },
//   ];

//   return (
//     <section className="section">
//       <div className="container">
//         <header style={{display:"flex",justifyContent:"space-between",alignItems:"baseline",gap:12, marginBottom:16}}>
//           <h1 className="h1" style={{margin:0}}>Entretenimiento</h1>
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
export default function Entretenimiento(){ return <CategoryPage catId={2} title="Entretenimiento" />; }
