import{n as e}from"./rolldown-runtime-Bh1tDfsg.js";import{i as t,r as n}from"./index-stB6R4tz.js";import{t as r}from"./ScienceModel-Dy4Nt9LC.js";var i=e(t(),1),a=n(),o=()=>{let[e,t]=(0,i.useState)(`convex`),[n,o]=(0,i.useState)(-120),[s,c]=(0,i.useState)(60),[l,u]=(0,i.useState)(0),d=n,f=e===`convex`?s:-s,p=(()=>{let e=f+d;return Math.abs(e)<.001?9999:f*d/e})(),m=p===9999?1:p/d,h=40*m,g=250+d,_=p===9999?9999:250+p,v=150+h,y=e=>{o(e),u(e=>Math.min(e+10,100))};return(0,a.jsxs)(`div`,{style:{color:`#fff`,fontFamily:`"Outfit", "Inter", system-ui, sans-serif`,background:`radial-gradient(ellipse at top, #151b2e 0%, #0b0f19 100%)`,padding:`24px`,borderRadius:`16px`,border:`1px solid rgba(255, 255, 255, 0.08)`,boxShadow:`0 12px 45px rgba(0, 0, 0, 0.6)`,maxWidth:`900px`,margin:`0 auto`,boxSizing:`border-box`},children:[(0,a.jsx)(r,{kind:`optics`,title:`Lens image formation · 3D`,description:`Lens shape, object position and image orientation follow the controls. Distances and magnification are compressed to fit; use the ray diagram for precise geometry.`,state:{convex:e===`convex`,objectDistance:d,imageDistance:p,magnification:m}}),(0,a.jsx)(`style`,{children:`
        .lens-tab {
          padding: 8px 16px;
          border-radius: 8px;
          border: 1px solid rgba(255,255,255,0.08);
          background: rgba(255,255,255,0.02);
          color: rgba(255,255,255,0.6);
          cursor: pointer;
          font-weight: 600;
          transition: all 0.3s;
        }
        .lens-tab.active {
          background: linear-gradient(135deg, rgba(96, 176, 255, 0.2) 0%, rgba(92, 232, 122, 0.2) 100%);
          border-color: #60b0ff;
          color: #fff;
          box-shadow: 0 4px 15px rgba(96, 176, 255, 0.2);
        }
        .info-badge {
          background: rgba(255, 255, 255, 0.05);
          padding: 4px 8px;
          border-radius: 4px;
          font-size: 11px;
          font-weight: 600;
          font-family: monospace;
          border: 1px solid rgba(255,255,255,0.08);
        }
      
        .responsive-grid {
          display: grid;
          grid-template-columns: 1fr 300px;
          gap: 20px;
        }
        .responsive-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 1px solid rgba(255,255,255,0.08);
          padding-bottom: 16px;
          margin-bottom: 20px;
        }
        .responsive-tabs {
          display: flex;
          gap: 8px;
          margin-bottom: 20px;
          overflow-x: auto;
          padding-bottom: 4px;
        }
        @media (max-width: 768px) {
          .responsive-grid {
            grid-template-columns: 1fr;
          }
          .responsive-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 12px;
          }
        }
  `}),(0,a.jsxs)(`div`,{className:`responsive-header`,children:[(0,a.jsxs)(`div`,{children:[(0,a.jsx)(`h2`,{style:{margin:0,fontSize:`22px`,background:`linear-gradient(90deg, #60b0ff 0%, #5ce87a 100%)`,WebkitBackgroundClip:`text`,WebkitTextFillColor:`transparent`,fontWeight:800},children:`Lens Ray Diagram Sandbox`}),(0,a.jsx)(`p`,{style:{margin:`4px 0 0 0`,color:`rgba(255,255,255,0.5)`,fontSize:`13px`},children:`Section 2.6 • Real-Time Image Formation through Convex and Concave Lenses`})]}),(0,a.jsxs)(`div`,{style:{background:`rgba(255,255,255,0.04)`,padding:`6px 12px`,borderRadius:`8px`,fontSize:`13px`,fontWeight:600},children:[`⚡ Score: `,(0,a.jsxs)(`span`,{style:{color:`#5ce87a`},children:[l,` XP`]})]})]}),(0,a.jsxs)(`div`,{className:`responsive-tabs`,children:[(0,a.jsx)(`button`,{className:`lens-tab ${e===`convex`?`active`:``}`,onClick:()=>t(`convex`),children:`🔍 Convex Lens (Converging)`}),(0,a.jsx)(`button`,{className:`lens-tab ${e===`concave`?`active`:``}`,onClick:()=>t(`concave`),children:`🔍 Concave Lens (Diverging)`})]}),(0,a.jsxs)(`div`,{className:`responsive-grid`,children:[(0,a.jsx)(`div`,{style:{background:`rgba(0,0,0,0.3)`,border:`1px solid rgba(255,255,255,0.05)`,borderRadius:`12px`,height:`320px`,position:`relative`,overflow:`hidden`,display:`flex`,alignItems:`center`,justifyContent:`center`},children:(0,a.jsxs)(`svg`,{width:`100%`,height:`100%`,viewBox:`0 0 500 300`,style:{overflow:`visible`},children:[(0,a.jsx)(`line`,{x1:`10`,y1:150,x2:`490`,y2:150,stroke:`rgba(255,255,255,0.2)`,strokeWidth:`1.5`}),(0,a.jsx)(`line`,{x1:250,y1:`40`,x2:250,y2:`260`,stroke:`rgba(255,255,255,0.3)`,strokeWidth:`1.5`,strokeDasharray:`3,3`}),e===`convex`?(0,a.jsx)(`path`,{d:`M 238,80 Q 250,40 262,80 L 262,220 Q 250,260 238,220 Z`,fill:`rgba(96, 176, 255, 0.12)`,stroke:`rgba(96, 176, 255, 0.4)`,strokeWidth:`2`}):(0,a.jsx)(`path`,{d:`M 234,40 L 266,40 Q 250,150 266,260 L 234,260 Q 250,150 234,40 Z`,fill:`rgba(96, 176, 255, 0.12)`,stroke:`rgba(96, 176, 255, 0.4)`,strokeWidth:`2`}),(0,a.jsx)(`circle`,{cx:250-s,cy:150,r:`3`,fill:`#60b0ff`}),(0,a.jsx)(`text`,{x:250-s-5,y:165,fill:`rgba(255,255,255,0.5)`,fontSize:`9`,children:`F`}),(0,a.jsx)(`circle`,{cx:250-2*s,cy:150,r:`3`,fill:`#60b0ff`}),(0,a.jsx)(`text`,{x:250-2*s-8,y:165,fill:`rgba(255,255,255,0.5)`,fontSize:`9`,children:`2F`}),(0,a.jsx)(`circle`,{cx:250+s,cy:150,r:`3`,fill:`#60b0ff`}),(0,a.jsx)(`text`,{x:250+s-5,y:165,fill:`rgba(255,255,255,0.5)`,fontSize:`9`,children:`F`}),(0,a.jsx)(`circle`,{cx:250+2*s,cy:150,r:`3`,fill:`#60b0ff`}),(0,a.jsx)(`text`,{x:250+2*s-8,y:165,fill:`rgba(255,255,255,0.5)`,fontSize:`9`,children:`2F`}),(0,a.jsxs)(`g`,{children:[(0,a.jsx)(`line`,{x1:g,y1:150,x2:g,y2:110,stroke:`#60b0ff`,strokeWidth:`3`}),(0,a.jsx)(`polygon`,{points:`${g-5},116 ${g},110 ${g+5},116`,fill:`#60b0ff`}),(0,a.jsx)(`text`,{x:g-10,y:104,fill:`#60b0ff`,fontSize:`10`,fontWeight:`bold`,children:`Object`})]}),p!==9999&&_>=10&&_<=490&&(0,a.jsxs)(`g`,{style:{transition:`all 0.1s ease-out`},children:[(0,a.jsx)(`line`,{x1:_,y1:150,x2:_,y2:v,stroke:`#5ce87a`,strokeWidth:`2.5`}),h>0?(0,a.jsx)(`polygon`,{points:`${_-4},${v-6} ${_},${v} ${_+4},${v-6}`,fill:`#5ce87a`}):(0,a.jsx)(`polygon`,{points:`${_-4},${v+6} ${_},${v} ${_+4},${v+6}`,fill:`#5ce87a`}),(0,a.jsx)(`text`,{x:_-10,y:h>0?v+14:v-6,fill:`#5ce87a`,fontSize:`10`,fontWeight:`bold`,children:`Image`})]}),p!==9999&&(0,a.jsxs)(`g`,{children:[(0,a.jsx)(`line`,{x1:g,y1:110,x2:250,y2:110,stroke:`#ff375f`,strokeWidth:`1.5`}),e===`convex`?(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(`line`,{x1:250,y1:110,x2:_,y2:v,stroke:`#ff375f`,strokeWidth:`1.5`}),(0,a.jsx)(`line`,{x1:_,y1:v,x2:500,y2:150+40/s*250,stroke:`#ff375f`,strokeWidth:`1.5`,strokeDasharray:`3,3`,opacity:`0.3`})]}):(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(`line`,{x1:250,y1:110,x2:500,y2:110+40/s*250,stroke:`#ff375f`,strokeWidth:`1.5`}),(0,a.jsx)(`line`,{x1:250,y1:110,x2:_,y2:v,stroke:`#ff375f`,strokeWidth:`1.2`,strokeDasharray:`3,3`})]})]}),p!==9999&&(0,a.jsxs)(`g`,{children:[(0,a.jsx)(`line`,{x1:g,y1:110,x2:250,y2:150,stroke:`#ff9500`,strokeWidth:`1.5`}),(0,a.jsx)(`line`,{x1:250,y1:150,x2:_,y2:v,stroke:`#ff9500`,strokeWidth:`1.5`}),p<0&&(0,a.jsx)(`line`,{x1:250,y1:150,x2:_,y2:v,stroke:`#ff9500`,strokeWidth:`1.2`,strokeDasharray:`3,3`})]})]})}),(0,a.jsxs)(`div`,{className:`glass-panel`,style:{display:`flex`,flexDirection:`column`,gap:`15px`,justifyContent:`space-between`},children:[(0,a.jsxs)(`div`,{children:[(0,a.jsxs)(`div`,{style:{marginBottom:`14px`},children:[(0,a.jsxs)(`label`,{style:{fontSize:`11px`,textTransform:`uppercase`,color:`rgba(255,255,255,0.5)`,fontWeight:700,display:`flex`,justifyContent:`space-between`},children:[(0,a.jsx)(`span`,{children:`Object Distance (u)`}),(0,a.jsxs)(`span`,{style:{color:`#60b0ff`,fontFamily:`monospace`},children:[Math.abs(n),` cm`]})]}),(0,a.jsx)(`input`,{type:`range`,min:`-220`,max:`-10`,value:n,onChange:e=>y(parseInt(e.target.value)),style:{width:`100%`,marginTop:`6px`,accentColor:`#60b0ff`}})]}),(0,a.jsxs)(`div`,{style:{marginBottom:`16px`},children:[(0,a.jsxs)(`label`,{style:{fontSize:`11px`,textTransform:`uppercase`,color:`rgba(255,255,255,0.5)`,fontWeight:700,display:`flex`,justifyContent:`space-between`},children:[(0,a.jsx)(`span`,{children:`Focal Length (f)`}),(0,a.jsxs)(`span`,{style:{color:`#5ce87a`,fontFamily:`monospace`},children:[s,` cm`]})]}),(0,a.jsx)(`input`,{type:`range`,min:`35`,max:`100`,value:s,onChange:e=>c(parseInt(e.target.value)),style:{width:`100%`,marginTop:`6px`,accentColor:`#5ce87a`}})]}),(0,a.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`8px`,background:`rgba(0,0,0,0.2)`,padding:`12px`,borderRadius:`8px`,border:`1px solid rgba(255,255,255,0.04)`,fontSize:`12.5px`},children:[(0,a.jsxs)(`div`,{style:{display:`flex`,justifyContent:`space-between`},children:[(0,a.jsx)(`span`,{style:{color:`rgba(255,255,255,0.5)`},children:`Image Pos (v):`}),(0,a.jsx)(`span`,{style:{fontWeight:`bold`,color:`#5ce87a`,fontFamily:`monospace`},children:p===9999?`Infinity`:`${Math.abs(p).toFixed(1)} cm (${p>0?`Right`:`Left`})`})]}),(0,a.jsxs)(`div`,{style:{display:`flex`,justifyContent:`space-between`},children:[(0,a.jsx)(`span`,{style:{color:`rgba(255,255,255,0.5)`},children:`Magnification (m):`}),(0,a.jsx)(`span`,{style:{fontWeight:`bold`,fontFamily:`monospace`},children:p===9999?`N/A`:m.toFixed(2)})]})]})]}),(0,a.jsxs)(`div`,{style:{background:`rgba(96,176,255,0.05)`,border:`1px solid rgba(96,176,255,0.15)`,padding:`12px`,borderRadius:`8px`,fontSize:`12.5px`,lineHeight:1.45},children:[(0,a.jsx)(`strong`,{style:{color:`#60b0ff`,display:`block`,marginBottom:`4px`},children:`Image Characteristics:`}),p===9999?(0,a.jsx)(`span`,{children:`Rays emerge parallel. No image is formed (or formed at infinity).`}):(0,a.jsxs)(`ul`,{style:{margin:0,paddingLeft:`16px`},children:[(0,a.jsxs)(`li`,{children:[`Nature: `,(0,a.jsx)(`strong`,{children:p>0?`Real & Inverted`:`Virtual & Erect`})]}),(0,a.jsxs)(`li`,{children:[`Size: `,(0,a.jsx)(`strong`,{children:Math.abs(m)>1.05?`Magnified`:Math.abs(m)<.95?`Diminished`:`Same Size`})]}),(0,a.jsxs)(`li`,{children:[`Position: `,(0,a.jsx)(`strong`,{children:p>0?`Opposite side of Object`:`Same side as Object`})]})]})]})]})]})]})};export{o as LensRayDiagramSandbox,o as default};