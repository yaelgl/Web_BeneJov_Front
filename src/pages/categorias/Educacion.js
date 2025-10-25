// import React from "react";
// import { Link } from "react-router-dom";

// export default function Educacion(){
//   const deals = [
//     { id: 1, titulo: "Cursos -25%", negocio: "Platzi MX", badge:"-25%", colorA:"#0f766e", colorB:"#14b8a6", descripcion:"Plan anual" },
//     { id: 2, titulo: "Libros 3x2", negocio: "Librería Delta", badge:"3x2", colorA:"#2563eb", colorB:"#60a5fa", descripcion:"En títulos seleccionados" },
//   ];

//   return (
//     <section className="section">
//       <div className="container">
//         <header style={{display:"flex",justifyContent:"space-between",alignItems:"baseline",gap:12, marginBottom:16}}>
//           <h1 className="h1" style={{margin:0}}>Educación</h1>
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
export default function Educacion(){ return <CategoryPage catId={6} title="Educación" />; }
