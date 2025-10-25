import React, { useRef, useState } from "react";

export default function TwoStepPage(){
  const [emailMask] = useState("XXXXX@example.com");
  const [code, setCode] = useState(["","","",""]);
  const inputsRef = useRef([]);

  const onChange = (i,val)=>{ if(!/^[0-9]?$/.test(val)) return; const next=[...code]; next[i]=val; setCode(next); if(val && i<3) inputsRef.current[i+1]?.focus(); };
  const onKeyDown = (i,e)=>{ if(e.key==='Backspace' && !code[i] && i>0) inputsRef.current[i-1]?.focus(); };
  const onPaste = (e)=>{ const txt=e.clipboardData.getData('text').replace(/\D/g,'').slice(0,4); if(!txt) return; const arr=txt.split(''); setCode([arr[0]||'',arr[1]||'',arr[2]||'',arr[3]||'']); inputsRef.current[Math.min(txt.length-1,3)]?.focus(); e.preventDefault(); };
  const confirmar = (e)=>{ e.preventDefault(); const pin = code.join(''); if(pin.length!==4) return alert('Ingresa el código completo'); alert('Código enviado: '+pin); };

  return (
    <section className="section">
      <div className="container formGrid">
        <div className="formIntro">
          <h1 className="h2">Verificación de 2 pasos</h1>
          <p className="muted">Enviamos un código al correo <b>{emailMask}</b>.</p>
        </div>
        <form className="form" onSubmit={confirmar}>
          <div className="otpRow" onPaste={onPaste}>
            {code.map((v,i)=> (
              <input key={i} ref={(el)=> (inputsRef.current[i]=el)} className="otpInput" inputMode="numeric" maxLength={1}
                     value={v} onChange={(e)=> onChange(i, e.target.value)} onKeyDown={(e)=> onKeyDown(i,e)} aria-label={`Dígito ${i+1}`}/>
            ))}
          </div>
          <div className="formRow">
            <button className="btn btn-primary" type="submit">Confirmar</button>
            <button className="link asButton" type="button" onClick={()=> alert('Reenviado (demo)')}>Reenviar código</button>
          </div>
        </form>
      </div>
    </section>
  );
}
