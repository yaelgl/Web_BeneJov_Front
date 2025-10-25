// import React from "react";
// import { Link } from "react-router-dom";

// export default function Belleza(){
//   const deals = [
//     { id: 1, titulo: "Manicure 2x1", negocio: "Nails&Co", badge:"2x1", colorA:"#db2777", colorB:"#f472b6", descripcion:"Martes y jueves" },
//     { id: 2, titulo: "Corte + lavado", negocio: "Studio Hair", badge:"$199", colorA:"#8b5cf6", colorB:"#a78bfa", descripcion:"Paquete estudiante" },
//   ];

//   return (
//     <section className="section">
//       <div className="container">
//         <header style={{display:"flex",justifyContent:"space-between",alignItems:"baseline",gap:12, marginBottom:16}}>
//           <h1 className="h1" style={{margin:0}}>Belleza</h1>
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
export default function Belleza(){ return <CategoryPage catId={5} title="Belleza" />; }

