import React from "react";

export default function StyleTag(){
  const css = `
/* =========================================================
   VARIABLES (AJUSTA COLORES Y LOOK & FEEL AQUÍ)
   ---------------------------------------------------------
   - --bg:        Fondo general de la página (body)
   - --surface:   Fondo de tarjetas/sections (blanco)
   - --ink:       Color principal de texto
   - --ink-2:     Texto secundario / muted
   - --primary:   Color de marca (botones, links, gradientes)
   - --primary-600: Tono más oscuro del primario (hover)
   - --ring:      Color del foco/“focus ring”
   - --container: Anchura máxima del contenido
   - --radius:    Radio de bordes redondeados
   ========================================================= */
:root{
  --bg:#f6f7fb;
  --surface:#ffffff;
  --ink:#0f172a;
  --ink-2:#334155;
  --primary:#6d28d9;
  --primary-600:#5b21b6;
  --ring:rgba(109,40,217,.25);
  --container:1160px;
  --radius:14px;
}

/* =========================================================
   RESET BÁSICO Y TIPOGRAFÍA
   ========================================================= */
*{ box-sizing:border-box }
html, body, #root{ height:100% }
body{
  margin:0;
  font-family:Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Arial, sans-serif;
  background:var(--bg);          /* ← cambia el fondo general */
  color:var(--ink);              /* ← color de texto por defecto */
}

/* =========================================================
   UTILIDADES / TIPOS / LINKS / BOTONES
   ========================================================= */
.container{ max-width:var(--container); margin:0 auto; padding:0 24px }   /* ancho del contenido */
.h1{ font-size:clamp(28px,4.5vw,48px); line-height:1.1; margin:0 0 12px; color:#111827 } /* títulos grandes */
.h2{ font-size:clamp(22px,3vw,32px); margin:0 0 10px; color:#111827 }     /* títulos medianos */
.muted{ color:var(--ink-2) }                                              /* texto suave */
.lead{ color:#374151; font-size:18px; line-height:1.55 }                   /* párrafo de introducción */
.hr{ border:none; height:1px; background:#eee; margin:18px 0 }             /* línea divisora */

.link{ color:var(--primary); text-decoration:underline; text-underline-offset:3px } /* enlaces */
.btn{
  display:inline-flex; align-items:center; justify-content:center; gap:8px;
  border:1.5px solid #e5e7eb; background:#fff; color:#111827;
  border-radius:10px; padding:10px 14px; font-weight:700; cursor:pointer;
}
.btn:hover{ border-color:#d1d5db }
.btn-sm{ padding:8px 12px; font-weight:700 }
.btn-block{ width:100% }
.btn-primary{ background:var(--primary); border-color:var(--primary); color:#fff } /* botón principal (marca) */
.btn-primary:hover{ background:var(--primary-600); border-color:var(--primary-600) }
.btn-light{ background:#fff; color:var(--primary); border-color:#fff }               /* botón claro sobre fondos oscuros */
.asButton{ background:none; border:none; padding:0; cursor:pointer }                /* convierte un link en “botón” */

/* =========================================================
   LAYOUT GENERAL (CABECERA, MAIN, SECCIONES)
   ========================================================= */
.site{ display:flex; flex-direction:column; min-height:100dvh }   /* estructura de toda la página */
.main{ flex:1; display:block; background:#f8fafc }                /* fondo del área de contenido */
.section{ padding:48px 0 }                                        /* espaciado vertical por sección */

/* =========================================================
   HEADER / NAVBAR
   ========================================================= */
.header{
  position:sticky; top:0; z-index:50;
  background:rgba(255,255,255,.85);
  backdrop-filter:saturate(180%) blur(8px);                       /* efecto frosted */
  border-bottom:1px solid #eef2ff;
}
.navbar{ display:flex; align-items:center; gap:18px; height:64px }
.brand{ display:flex; align-items:center; gap:10px; text-decoration:none; color:#111827; font-weight:800 } /* marca */
.brandText{ letter-spacing:.2px }
.brandLogo{ height:36px; width:auto; display:block }              /* altura del logo */
.nav{ display:flex; align-items:center; gap:14px; margin-left:auto } /* links a la derecha */
.navLink{ color:#111827; text-decoration:none; padding:6px 8px; border-radius:8px }
.navLink.active{ background:#eef2ff }                             /* estado activo */
.hamb{ display:none; background:none; border:none; width:36px; height:36px; border-radius:10px } /* botón hamburguesa */
.hamb span{ display:block; height:2px; background:#111827; margin:6px 7px }

@media (max-width:860px){
  .nav{ position:fixed; inset:64px 0 auto 0; background:#fff;
        display:none; flex-direction:column; padding:16px; border-bottom:1px solid #eee }
  .nav.open{ display:flex }                                       /* menú abierto en móvil */
  .hamb{ display:block; margin-left:auto }                        /* muestra hamburguesa en móvil */
}

/* =========================================================
   HERO / TEXTOS CON GRADIENTE DE MARCA
   ========================================================= */
.hero{
  /* fondo suave debajo del hero; ajústalo o quítalo si quieres plano */
  background:linear-gradient(180deg, color-mix(in srgb, var(--primary) 35%, transparent), rgba(255,255,255,0));
  padding:56px 0 24px;
}
.hero2{
  /* fondo suave debajo del hero; ajústalo o quítalo si quieres plano */
  background:linear-gradient(0deg, color-mix(in srgb, var(--primary) 15%, transparent), rgba(255,255,255,0));
  padding:56px 0 24px;
}
.hero3{
  /* fondo suave debajo del hero; ajústalo o quítalo si quieres plano */
  background:linear-gradient(65deg, color-mix(in srgb, var(--primary) 15%, transparent), rgba(255,255,255,0));
  padding:56px 0 24px;
}
.heroGrid{ display:grid; grid-template-columns:1.2fr .8fr; align-items:center; gap:32px }
.grad{
  /* el texto con gradiente sigue tus variables de marca */
  background:linear-gradient(90deg, var(--primary), var(--primary-600));
  -webkit-background-clip:text; background-clip:text; color:transparent;
}
.heroCopy .ctaRow{ display:flex; gap:10px; margin:16px 0 10px }
.bullets{ display:grid; grid-auto-rows:min-content; gap:6px; margin:10px 0 0; padding:0 0 0 18px }
.heroCard{
  border-radius:18px; border:1px solid #e5e7eb; background:#fff;
  min-height:220px; padding:22px; position:relative; box-shadow:0 10px 30px rgba(0,0,0,0.6);
}
.heroBadge{
  position:absolute; top:14px; right:14px;
  background:color-mix(in srgb, var(--primary) 12%, transparent);
  color:var(--primary); border:1px solid color-mix(in srgb, var(--primary) 25%, transparent);
  padding:6px 10px; border-radius:9999px; font-weight:800;
}
.heroBadge.b2{ right:auto; left:14px; top:auto; bottom:14px }

@media (max-width:980px){ .heroGrid{ grid-template-columns:1fr } } /* apila columnas en tablet/móvil */

/* =========================================================
   SUB-HERO CATÁLOGO
   ========================================================= */
.subHero{ background:#fff; border-bottom:1px solid #eee; padding:28px 0 }
.subHeroRow{ display:flex; align-items:baseline; justify-content:space-between; gap:12px }

/* =========================================================
   FORMULARIOS / INPUTS / ERRORES
   ========================================================= */
.formGrid{ display:grid; grid-template-columns:.9fr 1.1fr; gap:34px; align-items:start }
.formIntro{ position:sticky; top:88px }                               /* fija el panel izquierdo */
.form{ display:grid; gap:10px }
.label{ font-size:13px; color:#6b7280; padding-left:10px }
.input, select.input{
  width:100%; border:1.8px solid #e5e7eb; border-radius:10px; padding:12px 14px;
  font-size:16px; outline:none; background:#fff; transition:border .15s, box-shadow .15s;
}
.input:focus{ border-color:#c7b7ff; box-shadow:0 0 0 4px var(--ring) }   /* foco accesible */
.formRow{ display:flex; gap:12px; align-items:center; flex-wrap:wrap; margin-top:6px }
.err{ color:#b91c1c; font-size:12px; margin:2px 10px 0 }                 /* mensajes de error */

.grid2{ display:grid; grid-template-columns:1fr 1fr; gap:10px }
.grid3{ display:grid; grid-template-columns:2fr 2fr 1fr; gap:10px }

@media (max-width:980px){ .formGrid{ grid-template-columns:1fr } .formIntro{ position:static } } /* form a 1 col. en tablet */
@media (max-width:640px){ .grid2{ grid-template-columns:1fr } .grid3{ grid-template-columns:1fr } } /* grids a 1 col. en móvil */

/* OTP (inputs de código) */
.otpRow{ display:flex; gap:10px }
.otpInput{
  width:58px; height:56px; border:1.8px solid #d1d5db; border-radius:10px;
  text-align:center; font-size:22px; outline:none;
}
.otpInput:focus{ border-color:#c7b7ff; box-shadow:0 0 0 4px var(--ring) }

/* =========================================================
   CARRUSEL DE OFERTAS
   ========================================================= */
.carousel{ position:relative; width:100%; overflow:hidden; border-radius:16px; box-shadow:0 10px 24px rgba(0,0,0,.08); background:#fff }
.track{ display:flex; transition:transform .45s ease; width:100% }
.slide{ min-width:100%; display:flex; align-items:center; justify-content:center; padding:28px; color:#fff; position:relative }
.slideBadge{ position:absolute; top:14px; left:14px; background:rgba(255,255,255,.2); border:1px solid rgba(255,255,255,.35); padding:6px 10px; border-radius:9999px; font-weight:700 }
.slideBody{ max-width:520px }
.slideTitle{ font-size:clamp(22px,3vw,36px); margin:0 0 6px }
.slideBiz{ margin:0 0 6px; font-weight:700 }
.slideDesc{ margin:0 0 12px; opacity:.95 }
.navBtn{ position:absolute; top:50%; transform:translateY(-50%); width:36px; height:36px; border:none; border-radius:9999px; background:#fff; color:#4b1d9a; font-size:22px; font-weight:700; box-shadow:0 8px 20px rgba(0,0,0,.2); cursor:pointer; opacity:.96 }
.navBtn.left{ left:20px } .navBtn.right{ right:20px }
.dots{ position:absolute; bottom:10px; left:0; right:0; display:flex; justify-content:center; gap:6px }
.dot{ width:8px; height:8px; border-radius:9999px; border:none; background:rgba(255,255,255,.6); cursor:pointer }
.dot.active{ background:#fff }

/* =========================================================
   CATEGORÍAS Y TARJETAS
   ========================================================= */
.catGrid{ display:grid; grid-template-columns:repeat(6,minmax(0,1fr)); gap:12px }
.catCard{
  display:flex; flex-direction:column; align-items:center; gap:8px;
  background:#fff; border:1.8px solid #eee; border-radius:12px; padding:14px 8px;
  cursor:pointer; transition:box-shadow .2s, transform .08s;
}
.catCard:hover{ box-shadow:0 8px 20px rgba(0,0,0,.08); transform:translateY(-1px) }
.catEmoji{ font-size:26px }
.catName{ font-weight:700; color:#4b1d9a }

@media (max-width:980px){ .catGrid{ grid-template-columns:repeat(4,minmax(0,1fr))} }
@media (max-width:640px){ .catGrid{ grid-template-columns:repeat(2,minmax(0,1fr))} }

.dealGrid{ display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:12px }
@media (max-width:980px){ .dealGrid{ grid-template-columns:repeat(2,minmax(0,1fr))} }
@media (max-width:640px){ .dealGrid{ grid-template-columns:1fr } }
.dealCard{ background:#fff; border-radius:14px; overflow:hidden; border:1.8px solid #eee }
.dealTop{ height:90px; position:relative }
.dealBadge{ position:absolute; top:10px; left:10px; background:rgba(255,255,255,.2); border:1px solid rgba(255,255,255,.35); padding:6px 10px; border-radius:9999px; color:#fff; font-weight:700 }
.dealBody{ padding:14px }
.dealTitle{ margin:0 0 4px; color:#111827; font-size:16px; font-weight:800 }
.dealBiz{ margin:0 0 10px; color:#6b7280 }

/* =========================================================
   CTA STRIP (FRANJA DE LLAMADO A LA ACCIÓN)
   - usa el color de marca automáticamente
   ========================================================= */
.ctaStrip{
  background:linear-gradient(90deg, var(--primary), var(--primary-600)); /* ← colores de marca */
  color:#fff;
  padding:28px 0;    /* altura de la franja */
}
.ctaStripRow{
  display:flex; align-items:center; justify-content:center; gap:16px; text-align:center; /* separación y centrado */
}
.ctaRow{ display:flex; align-items:center; gap:12px; flex-wrap:wrap } /* separación entre botones */
@media (max-width:640px){ .ctaStripRow{ flex-direction:column } }      /* apila título/botones en móvil */

/* =========================================================
   FOOTER
   ========================================================= */
.footer{ background:#5b21b6; color:#cbd5e1; padding:32px 0; margin-top:24px }
.footerGrid{ display:grid; grid-template-columns:2fr 1.2fr; gap:18px; align-items:center }
.brandRow{ display:flex; align-items:center; gap:10px; margin-bottom:6px }
.footerNav{ display:flex; gap:14px; flex-wrap:wrap }
.footLink{ color:#cbd5e1; text-decoration:none }
.footLink:hover{ text-decoration:underline }
.copyright{ grid-column:1/-1; margin:0; color:#94a3b8 }
@media (max-width:760px){ .footerGrid{ grid-template-columns:1fr } }


/* Quitar subrayado y heredar color en las tarjetas de categoría */
.catGrid a.catCard{
  text-decoration: none;
  color: inherit;
}

/* Por si algún hijo lo hereda */
.catGrid a.catCard *{
  text-decoration: none;
}

/* (Opcional) Estilo de foco accesible pero discreto */
.catGrid a.catCard:focus-visible{
  outline: none;
  box-shadow: 0 0 0 3px var(--ring);
}
xxx


/* Saludo en el header */
.greetPill{
  display:inline-flex;
  align-items:center;
  gap:6px;
  padding:6px 10px;
  border-radius:9999px;
  background:#eef2ff;
  color:#312e81;
  font-weight:600;
}
/* Saludo en el header */
.greetPill{
  display:inline-flex;
  align-items:center;
  gap:6px;
  padding:6px 10px;
  border-radius:9999px;
  background:#eef2ff;
  color:#312e81;
  font-weight:600;
}




`;
  return <style dangerouslySetInnerHTML={{ __html: css }} />;
}
