// import React from "react";
// import { Link } from "react-router-dom";

// export default function Moda(){
//   const deals = [
//     { id: 1, titulo: "15% en sneakers", negocio: "Sportix", badge:"-15%", colorA:"#047857", colorB:"#10b981", descripcion:"Línea running" },
//     { id: 2, titulo: "2x1 playeras", negocio: "UrbanWear", badge:"2x1", colorA:"#7c3aed", colorB:"#a78bfa", descripcion:"Todo el mes" },
//   ];

//   return (
//     <section className="section">
//       <div className="container">
//         <header style={{display:"flex",justifyContent:"space-between",alignItems:"baseline",gap:12, marginBottom:16}}>
//           <h1 className="h1" style={{margin:0}}>Moda y Accesorios</h1>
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
export default function Moda(){ return <CategoryPage catId={7} title="Moda y Accesorios" />; }
