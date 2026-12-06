import{n as e}from"./rolldown-runtime-Bh1tDfsg.js";import{i as t,r as n}from"./index-stB6R4tz.js";import{t as r}from"./ScienceModel-Dy4Nt9LC.js";var i=e(t(),1),a=n(),o=()=>{let[e,t]=(0,i.useState)(`microscope`),[n,o]=(0,i.useState)(30),[s,c]=(0,i.useState)(55),[l,u]=(0,i.useState)(180),[d,f]=(0,i.useState)(-40),[p,m]=(0,i.useState)(0);(0,i.useEffect)(()=>{e===`microscope`?(o(30),c(65),u(170),f(-38)):(o(80),c(35),u(130),f(-220))},[e]);let h=(e,t)=>{e===`u`&&f(t),e===`L`&&u(t),e===`fo`&&o(t),e===`fe`&&c(t),m(e=>Math.min(e+10,100))},g=120+l,_=(()=>{let e=d,t=n+e;if(Math.abs(t)<.1)return{x:9999,h:0};let r=n*e/t,i=r/e*25;return{x:120+r,h:i}})(),v=_.x-g,y=(()=>{if(_.x===9999)return{x:9999,h:0};let e=s+v;if(Math.abs(e)<.1)return{x:9999,h:0};let t=s*v/e,n=t/v,r=_.h*n;return{x:g+t,h:r}})();return(0,a.jsxs)(`div`,{style:{width:`100%`,minWidth:0,color:`#fff`,fontFamily:`"Outfit", "Inter", system-ui, sans-serif`,background:`radial-gradient(ellipse at top, #141c2c 0%, #0a0e16 100%)`,padding:`24px`,borderRadius:`16px`,border:`1px solid rgba(255, 255, 255, 0.08)`,boxShadow:`0 12px 45px rgba(0, 0, 0, 0.6)`,maxWidth:`900px`,margin:`0 auto`,boxSizing:`border-box`},children:[(0,a.jsx)(r,{kind:`instrument`,asset:`compound-optical-bench`,title:`Two-lens instrument bench · 3D`,description:`Switch microscope or telescope and change tube length. The eyepiece and barrel move together. The transparent specimen slide is used for the microscope; the distant target represents the telescope object. See the ray diagram for focal-length effects.`,state:{instrument:e,tubeLength:l,fo:n,fe:s}}),(0,a.jsx)(`style`,{children:`
        .bench-tab {
          padding: 8px 16px;
          border-radius: 8px;
          border: 1px solid rgba(255,255,255,0.08);
          background: rgba(255,255,255,0.02);
          color: rgba(255,255,255,0.6);
          cursor: pointer;
          font-weight: 600;
          transition: all 0.3s;
        }
        .bench-tab.active {
          background: linear-gradient(135deg, rgba(96, 176, 255, 0.2) 0%, rgba(92, 232, 122, 0.2) 100%);
          border-color: #60b0ff;
          color: #fff;
          box-shadow: 0 4px 15px rgba(96, 176, 255, 0.25);
        }
        .bench-slider-label {
          font-size: 11px;
          text-transform: uppercase;
          color: rgba(255,255,255,0.5);
          font-weight: 700;
          display: flex;
          justify-content: space-between;
          margin-bottom: 4px;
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
            grid-template-columns: minmax(0,1fr);
          }
          .responsive-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 12px;
          }
        }
  `}),(0,a.jsxs)(`div`,{className:`responsive-header`,children:[(0,a.jsxs)(`div`,{children:[(0,a.jsx)(`h2`,{style:{margin:0,fontSize:`22px`,background:`linear-gradient(90deg, #60b0ff 0%, #ffd60a 100%)`,WebkitBackgroundClip:`text`,WebkitTextFillColor:`transparent`,fontWeight:800},children:`Telescope & Microscope Bench`}),(0,a.jsx)(`p`,{style:{margin:`4px 0 0 0`,color:`rgba(255,255,255,0.5)`,fontSize:`13px`},children:`Section 2.18 & 2.19 • Interactive Multi-Lens Optical Instruments Simulator`})]}),(0,a.jsxs)(`div`,{style:{background:`rgba(255,255,255,0.04)`,padding:`6px 12px`,borderRadius:`8px`,fontSize:`13px`,fontWeight:600},children:[`⚡ Score: `,(0,a.jsxs)(`span`,{style:{color:`#ffd60a`},children:[p,` XP`]})]})]}),(0,a.jsxs)(`div`,{className:`responsive-tabs`,children:[(0,a.jsx)(`button`,{className:`bench-tab ${e===`microscope`?`active`:``}`,onClick:()=>t(`microscope`),children:`🔬 Compound Microscope`}),(0,a.jsx)(`button`,{className:`bench-tab ${e===`telescope`?`active`:``}`,onClick:()=>t(`telescope`),children:`🔭 Refracting Telescope`})]}),(0,a.jsxs)(`div`,{className:`responsive-grid`,children:[(0,a.jsx)(`div`,{style:{background:`#090d16`,border:`1px solid rgba(255,255,255,0.05)`,borderRadius:`12px`,height:`280px`,position:`relative`,overflow:`hidden`,display:`flex`,alignItems:`center`,justifyContent:`center`},children:(0,a.jsxs)(`svg`,{width:`100%`,height:`100%`,viewBox:`0 0 440 260`,style:{overflow:`visible`},children:[(0,a.jsx)(`line`,{x1:`5`,y1:130,x2:`435`,y2:130,stroke:`rgba(255,255,255,0.15)`,strokeWidth:`1.5`}),(0,a.jsxs)(`g`,{children:[(0,a.jsx)(`line`,{x1:120,y1:80,x2:120,y2:180,stroke:`#60b0ff`,strokeWidth:`1.5`,strokeDasharray:`3,3`}),(0,a.jsx)(`path`,{d:`M 114,90 Q 120,80 126,90 L 126,170 Q 120,180 114,170 Z`,fill:`rgba(96,176,255,0.15)`,stroke:`#60b0ff`,strokeWidth:`1.5`}),(0,a.jsx)(`text`,{x:95,y:72,fill:`#60b0ff`,fontSize:`8`,fontWeight:`bold`,children:`Objective`})]}),(0,a.jsxs)(`g`,{style:{transition:`all 0.2s`},children:[(0,a.jsx)(`line`,{x1:g,y1:55,x2:g,y2:205,stroke:`#bf5af2`,strokeWidth:`1.5`,strokeDasharray:`3,3`}),(0,a.jsx)(`path`,{d:`M ${g-10},65 Q ${g},55 ${g+10},65 L ${g+10},195 Q ${g},205 ${g-10},195 Z`,fill:`rgba(191,90,242,0.15)`,stroke:`#bf5af2`,strokeWidth:`1.5`}),(0,a.jsx)(`text`,{x:g-20,y:48,fill:`#bf5af2`,fontSize:`8`,fontWeight:`bold`,children:`Eyepiece`})]}),(0,a.jsx)(`circle`,{cx:120-n,cy:130,r:`2`,fill:`#60b0ff`}),(0,a.jsx)(`circle`,{cx:120+n,cy:130,r:`2`,fill:`#60b0ff`}),(0,a.jsx)(`text`,{x:120-n-6,y:142,fill:`rgba(255,255,255,0.4)`,fontSize:`8`,children:`fo`}),(0,a.jsx)(`circle`,{cx:g-s,cy:130,r:`2`,fill:`#bf5af2`,style:{transition:`cx 0.2s`}}),(0,a.jsx)(`circle`,{cx:g+s,cy:130,r:`2`,fill:`#bf5af2`,style:{transition:`cx 0.2s`}}),(0,a.jsx)(`text`,{x:g-s-6,y:142,fill:`rgba(255,255,255,0.4)`,fontSize:`8`,style:{transition:`x 0.2s`},children:`fe`}),e===`microscope`&&(0,a.jsxs)(`g`,{children:[(0,a.jsx)(`line`,{x1:120+d,y1:130,x2:120+d,y2:105,stroke:`#5ce87a`,strokeWidth:`2.5`}),(0,a.jsx)(`polygon`,{points:`${120+d-4},109 ${120+d},105 ${120+d+4},109`,fill:`#5ce87a`}),(0,a.jsx)(`text`,{x:120+d-8,y:101,fill:`#5ce87a`,fontSize:`8`,fontWeight:`bold`,children:`Obj`})]}),_.x!==9999&&_.x>120&&_.x<g&&(0,a.jsxs)(`g`,{style:{transition:`all 0.2s`},children:[(0,a.jsx)(`line`,{x1:_.x,y1:130,x2:_.x,y2:130+_.h,stroke:`rgba(255,255,255,0.4)`,strokeWidth:`1.8`,strokeDasharray:`3,3`}),(0,a.jsx)(`polygon`,{points:`${_.x-3},${130+_.h-5} ${_.x},${130+_.h} ${_.x+3},${130+_.h-5}`,fill:`rgba(255,255,255,0.4)`}),(0,a.jsx)(`text`,{x:_.x-12,y:130+_.h+12,fill:`rgba(255,255,255,0.4)`,fontSize:`8`,children:`Inter Image`})]}),y.x!==9999&&y.x<g&&(0,a.jsxs)(`g`,{style:{transition:`all 0.2s`},children:[(0,a.jsx)(`line`,{x1:y.x,y1:130,x2:y.x,y2:130+y.h,stroke:`#ffd60a`,strokeWidth:`2.5`}),(0,a.jsx)(`polygon`,{points:`${y.x-4},${130+y.h-6} ${y.x},${130+y.h} ${y.x+4},${130+y.h-6}`,fill:`#ffd60a`}),(0,a.jsx)(`text`,{x:y.x-14,y:130+y.h+14,fill:`#ffd60a`,fontSize:`8`,fontWeight:`bold`,children:`Final Image`})]}),e===`microscope`&&_.x!==9999&&(0,a.jsxs)(`g`,{children:[(0,a.jsx)(`line`,{x1:120+d,y1:105,x2:120,y2:105,stroke:`rgba(96,176,255,0.4)`,strokeWidth:`1.2`}),(0,a.jsx)(`line`,{x1:120,y1:105,x2:_.x,y2:130+_.h,stroke:`rgba(96,176,255,0.4)`,strokeWidth:`1.2`}),(0,a.jsx)(`line`,{x1:120+d,y1:105,x2:120,y2:130,stroke:`rgba(96,176,255,0.4)`,strokeWidth:`1.2`}),(0,a.jsx)(`line`,{x1:120,y1:130,x2:_.x,y2:130+_.h,stroke:`rgba(96,176,255,0.4)`,strokeWidth:`1.2`})]}),_.x!==9999&&y.x!==9999&&(0,a.jsxs)(`g`,{style:{transition:`all 0.2s`},children:[(0,a.jsx)(`line`,{x1:_.x,y1:130+_.h,x2:g,y2:130,stroke:`rgba(191,90,242,0.4)`,strokeWidth:`1.2`}),(0,a.jsx)(`line`,{x1:g,y1:130,x2:g+40,y2:130-40*(_.h/v),stroke:`rgba(191,90,242,0.4)`,strokeWidth:`1.2`}),(0,a.jsx)(`line`,{x1:g,y1:130,x2:y.x,y2:130+y.h,stroke:`rgba(191,90,242,0.3)`,strokeWidth:`1`,strokeDasharray:`3,3`})]})]})}),(0,a.jsxs)(`div`,{className:`glass-panel`,style:{display:`flex`,flexDirection:`column`,gap:`14px`,justifyContent:`space-between`,padding:`16px`},children:[(0,a.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`12px`},children:[(0,a.jsxs)(`div`,{children:[(0,a.jsxs)(`label`,{className:`bench-slider-label`,children:[(0,a.jsx)(`span`,{children:`Objective Focus (fo)`}),(0,a.jsxs)(`span`,{style:{color:`#60b0ff`},children:[n,` mm`]})]}),(0,a.jsx)(`input`,{type:`range`,min:e===`microscope`?15:60,max:e===`microscope`?40:100,value:n,onChange:e=>h(`fo`,parseInt(e.target.value)),style:{width:`100%`,accentColor:`#60b0ff`}})]}),(0,a.jsxs)(`div`,{children:[(0,a.jsxs)(`label`,{className:`bench-slider-label`,children:[(0,a.jsx)(`span`,{children:`Eyepiece Focus (fe)`}),(0,a.jsxs)(`span`,{style:{color:`#bf5af2`},children:[s,` mm`]})]}),(0,a.jsx)(`input`,{type:`range`,min:e===`microscope`?45:20,max:e===`microscope`?85:55,value:s,onChange:e=>h(`fe`,parseInt(e.target.value)),style:{width:`100%`,accentColor:`#bf5af2`}})]}),(0,a.jsxs)(`div`,{children:[(0,a.jsxs)(`label`,{className:`bench-slider-label`,children:[(0,a.jsx)(`span`,{children:`Tube Length (L)`}),(0,a.jsxs)(`span`,{style:{color:`#ffd60a`},children:[l,` mm`]})]}),(0,a.jsx)(`input`,{type:`range`,min:`120`,max:`230`,value:l,onChange:e=>h(`L`,parseInt(e.target.value)),style:{width:`100%`,accentColor:`#ffd60a`}})]}),e===`microscope`&&(0,a.jsxs)(`div`,{children:[(0,a.jsxs)(`label`,{className:`bench-slider-label`,children:[(0,a.jsx)(`span`,{children:`Object distance (u)`}),(0,a.jsxs)(`span`,{style:{color:`#5ce87a`},children:[Math.abs(d),` mm`]})]}),(0,a.jsx)(`input`,{type:`range`,min:`-60`,max:`-32`,value:d,onChange:e=>h(`u`,parseInt(e.target.value)),style:{width:`100%`,accentColor:`#5ce87a`}})]})]}),(0,a.jsx)(`div`,{style:{background:`rgba(92,232,122,0.06)`,border:`1px solid rgba(92,232,122,0.15)`,padding:`12px`,borderRadius:`8px`,fontSize:`13px`,fontWeight:`bold`,color:`#5ce87a`,textAlign:`center`},children:(()=>{if(e===`microscope`){let e=Math.abs(d),t=(_.x-120)/e,n=25/s;return`Total Magnification: m ≈ ${Math.abs(t*n).toFixed(1)}x`}else return`Total Magnification: m = ${Math.round(n/s*10)/10}x`})()})]})]})]})};export{o as OpticalBenchSandbox,o as default};