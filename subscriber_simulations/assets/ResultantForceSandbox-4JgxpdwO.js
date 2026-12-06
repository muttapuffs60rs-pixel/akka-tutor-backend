import{n as e}from"./rolldown-runtime-Bh1tDfsg.js";import{i as t,r as n}from"./index-stB6R4tz.js";import{t as r}from"./ScienceModel-Dy4Nt9LC.js";var i=e(t(),1),a=n(),o=()=>{let[e,t]=(0,i.useState)(30),[n,o]=(0,i.useState)(20),[s,c]=(0,i.useState)(0),[l,u]=(0,i.useState)(0),d=(0,i.useRef)(null),f=e+n,p=f/10,[m,h]=(0,i.useState)(0),[g,_]=(0,i.useState)(!1);(0,i.useEffect)(()=>{let e=Date.now(),t=()=>{if(!g)return;let n=Date.now(),r=(n-e)/1e3;e=n,h(e=>{let t=e+p*r*5;return c(e=>{let n=e+t*10*r;return n>220?(_(!1),220):n<-220?(_(!1),-220):n}),t}),d.current=requestAnimationFrame(t)};return g?(e=Date.now(),d.current=requestAnimationFrame(t)):d.current&&cancelAnimationFrame(d.current),()=>{d.current&&cancelAnimationFrame(d.current)}},[g,p]);let v=()=>{_(!0),u(e=>Math.min(e+30,100))},y=()=>{_(!1),c(0),h(0)},b=e=>{y(),e===`like`?(t(30),o(25)):e===`unlike`?(t(45),o(-20)):e===`equilibrium`&&(t(40),o(-40))},x=e=>Math.min(Math.abs(e)*1.8,120);return(0,a.jsxs)(`div`,{style:{color:`#fff`,fontFamily:`"Outfit", "Inter", system-ui, sans-serif`,background:`radial-gradient(ellipse at top, #131a30 0%, #090c16 100%)`,padding:`24px`,borderRadius:`16px`,border:`1px solid rgba(255, 255, 255, 0.08)`,boxShadow:`0 12px 45px rgba(0, 0, 0, 0.6)`,maxWidth:`900px`,margin:`0 auto`,boxSizing:`border-box`},children:[(0,a.jsx)(r,{kind:`motion`,title:`Resultant force track · 3D`,description:`The blue cart follows the experiment displacement. Motion is scaled to fit the track; the vector diagram shows force directions.`,state:{positionA:s/100}}),(0,a.jsx)(`style`,{children:`
        .custom-slider {
          flex: 1;
          accent-color: #60b0ff;
          height: 6px;
          border-radius: 3px;
        }
        .preset-btn {
          padding: 8px 12px;
          border-radius: 6px;
          border: 1px solid rgba(255,255,255,0.08);
          background: rgba(255,255,255,0.03);
          color: rgba(255,255,255,0.7);
          cursor: pointer;
          font-size: 12px;
          font-weight: 600;
          transition: all 0.2s;
        }
        .preset-btn:hover {
          background: rgba(255,255,255,0.08);
          color: #fff;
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
  `}),(0,a.jsxs)(`div`,{className:`responsive-header`,children:[(0,a.jsxs)(`div`,{children:[(0,a.jsx)(`h2`,{style:{margin:0,fontSize:`22px`,background:`linear-gradient(90deg, #60b0ff 0%, #bf5af2 100%)`,WebkitBackgroundClip:`text`,WebkitTextFillColor:`transparent`,fontWeight:800},children:`Forces & Resultant Lab`}),(0,a.jsx)(`p`,{style:{margin:`4px 0 0 0`,color:`rgba(255,255,255,0.5)`,fontSize:`13px`},children:`Section 1.4.3 & 1.4.4 • Like, Unlike, and Balanced Parallel Forces`})]}),(0,a.jsxs)(`div`,{style:{background:`rgba(255,255,255,0.04)`,padding:`6px 12px`,borderRadius:`8px`,fontSize:`13px`,fontWeight:600},children:[`⚡ Score: `,(0,a.jsxs)(`span`,{style:{color:`#60b0ff`},children:[l,` XP`]})]})]}),(0,a.jsx)(`div`,{className:`glass-card`,style:{padding:`16px`,background:`rgba(255, 255, 255, 0.02)`,border:`1px solid rgba(255,255,255,0.05)`,borderRadius:`12px`,marginBottom:`20px`},children:(0,a.jsxs)(`p`,{style:{margin:0,fontSize:`14px`,color:`rgba(255,255,255,0.6)`,lineHeight:1.5},children:[`Adjust the sliders to apply parallel forces `,(0,a.jsx)(`span`,{style:{color:`#60b0ff`,fontWeight:`bold`},children:`F1`}),` and `,(0,a.jsx)(`span`,{style:{color:`#bf5af2`,fontWeight:`bold`},children:`F2`}),`. When multiple forces act simultaneously on a body, their combined vector sum determines the `,(0,a.jsx)(`strong`,{children:`Resultant Force (F_net)`}),`.`]})}),(0,a.jsxs)(`div`,{style:{display:`flex`,gap:`8px`,marginBottom:`20px`,flexWrap:`wrap`},children:[(0,a.jsx)(`button`,{className:`preset-btn`,onClick:()=>b(`like`),children:`➕ Like Parallel (F1 & F2 Right)`}),(0,a.jsx)(`button`,{className:`preset-btn`,onClick:()=>b(`unlike`),children:`➖ Unlike Parallel (Opposing forces)`}),(0,a.jsx)(`button`,{className:`preset-btn`,onClick:()=>b(`equilibrium`),children:`⚖️ Equilibrium (Balanced, F_net = 0)`})]}),(0,a.jsxs)(`div`,{className:`responsive-grid`,children:[(0,a.jsxs)(`div`,{style:{background:`rgba(0,0,0,0.3)`,border:`1px solid rgba(255,255,255,0.05)`,borderRadius:`12px`,height:`280px`,position:`relative`,overflow:`hidden`,display:`flex`,flexDirection:`column`,justifyContent:`flex-end`,padding:`20px`},children:[(0,a.jsx)(`div`,{style:{position:`absolute`,bottom:`40px`,left:0,width:`100%`,height:`4px`,background:`rgba(255,255,255,0.15)`}}),(0,a.jsxs)(`svg`,{width:`100%`,height:`100%`,style:{position:`absolute`,top:0,left:0,pointerEvents:`none`},children:[(0,a.jsxs)(`defs`,{children:[(0,a.jsx)(`marker`,{id:`arrow-blue`,viewBox:`0 0 10 10`,refX:`6`,refY:`5`,markerWidth:`6`,markerHeight:`6`,orient:`auto-start-reverse`,children:(0,a.jsx)(`path`,{d:`M 0 1 L 10 5 L 0 9 z`,fill:`#60b0ff`})}),(0,a.jsx)(`marker`,{id:`arrow-purple`,viewBox:`0 0 10 10`,refX:`6`,refY:`5`,markerWidth:`6`,markerHeight:`6`,orient:`auto-start-reverse`,children:(0,a.jsx)(`path`,{d:`M 0 1 L 10 5 L 0 9 z`,fill:`#bf5af2`})}),(0,a.jsx)(`marker`,{id:`arrow-gold`,viewBox:`0 0 10 10`,refX:`6`,refY:`5`,markerWidth:`6`,markerHeight:`6`,orient:`auto-start-reverse`,children:(0,a.jsx)(`path`,{d:`M 0 1 L 10 5 L 0 9 z`,fill:`#ffd60a`})})]}),(0,a.jsxs)(`g`,{transform:`translate(${280+s}, 140)`,children:[e!==0&&(0,a.jsxs)(`g`,{children:[(0,a.jsx)(`line`,{x1:`0`,y1:`-25`,x2:e>0?x(e):-x(e),y2:`-25`,stroke:`#60b0ff`,strokeWidth:`2.5`,markerEnd:`url(#arrow-blue)`}),(0,a.jsx)(`text`,{x:e>0?x(e)+5:-x(e)-25,y:`-22`,fill:`#60b0ff`,fontSize:`9`,fontWeight:`bold`,children:`F1`})]}),n!==0&&(0,a.jsxs)(`g`,{children:[(0,a.jsx)(`line`,{x1:`0`,y1:`-10`,x2:n>0?x(n):-x(n),y2:`-10`,stroke:`#bf5af2`,strokeWidth:`2.5`,markerEnd:`url(#arrow-purple)`}),(0,a.jsx)(`text`,{x:n>0?x(n)+5:-x(n)-25,y:`-7`,fill:`#bf5af2`,fontSize:`9`,fontWeight:`bold`,children:`F2`})]}),f!==0&&(0,a.jsxs)(`g`,{children:[(0,a.jsx)(`line`,{x1:`0`,y1:`20`,x2:f>0?x(f):-x(f),y2:`20`,stroke:`#ffd60a`,strokeWidth:`3.5`,markerEnd:`url(#arrow-gold)`}),(0,a.jsx)(`text`,{x:f>0?x(f)+5:-x(f)-30,y:`24`,fill:`#ffd60a`,fontSize:`10`,fontWeight:`bold`,children:`F_net`})]})]})]}),(0,a.jsxs)(`div`,{style:{width:`80px`,height:`80px`,background:`linear-gradient(135deg, #1b2640 0%, #101628 100%)`,border:`2px solid rgba(255,255,255,0.2)`,borderRadius:`8px`,position:`absolute`,bottom:`44px`,left:`calc(50% - 40px)`,transform:`translateX(${s}px)`,display:`flex`,flexDirection:`column`,alignItems:`center`,justifyContent:`center`,boxShadow:`0 8px 16px rgba(0,0,0,0.5)`,zIndex:1},children:[(0,a.jsx)(`span`,{style:{fontSize:`12px`,fontWeight:`bold`},children:`BLOCK`}),(0,a.jsx)(`span`,{style:{fontSize:`10px`,color:`rgba(255,255,255,0.4)`,fontFamily:`monospace`},children:`m = 10 kg`})]})]}),(0,a.jsxs)(`div`,{className:`glass-card`,style:{display:`flex`,flexDirection:`column`,justifyContent:`space-between`,padding:`16px`,background:`rgba(255,255,255,0.02)`,border:`1px solid rgba(255,255,255,0.05)`,borderRadius:`12px`},children:[(0,a.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`16px`},children:[(0,a.jsxs)(`div`,{children:[(0,a.jsxs)(`label`,{style:{fontSize:`11px`,textTransform:`uppercase`,color:`#60b0ff`,fontWeight:700,display:`flex`,justifyContent:`space-between`},children:[(0,a.jsx)(`span`,{children:`Force F1`}),(0,a.jsxs)(`span`,{children:[e,` N`]})]}),(0,a.jsx)(`input`,{type:`range`,min:`-60`,max:`60`,value:e,onChange:e=>{y(),t(parseInt(e.target.value))},className:`custom-slider`,style:{width:`100%`,marginTop:`6px`}})]}),(0,a.jsxs)(`div`,{children:[(0,a.jsxs)(`label`,{style:{fontSize:`11px`,textTransform:`uppercase`,color:`#bf5af2`,fontWeight:700,display:`flex`,justifyContent:`space-between`},children:[(0,a.jsx)(`span`,{children:`Force F2`}),(0,a.jsxs)(`span`,{children:[n,` N`]})]}),(0,a.jsx)(`input`,{type:`range`,min:`-60`,max:`60`,value:n,onChange:e=>{y(),o(parseInt(e.target.value))},className:`custom-slider`,style:{width:`100%`,marginTop:`6px`}})]}),(0,a.jsxs)(`div`,{style:{background:`rgba(0,0,0,0.2)`,padding:`10px 12px`,borderRadius:`8px`,border:`1px solid rgba(255,255,255,0.04)`,fontSize:`13px`,display:`flex`,flexDirection:`column`,gap:`6px`},children:[(0,a.jsxs)(`div`,{style:{display:`flex`,justifyContent:`space-between`},children:[(0,a.jsx)(`span`,{style:{color:`rgba(255,255,255,0.5)`},children:`Net Force (F_net):`}),(0,a.jsxs)(`span`,{style:{fontWeight:`bold`,color:`#ffd60a`},children:[f,` N`]})]}),(0,a.jsxs)(`div`,{style:{display:`flex`,justifyContent:`space-between`},children:[(0,a.jsx)(`span`,{style:{color:`rgba(255,255,255,0.5)`},children:`Acceleration (a):`}),(0,a.jsxs)(`span`,{style:{fontWeight:`bold`,fontFamily:`monospace`},children:[p.toFixed(2),` m/s²`]})]}),(0,a.jsxs)(`div`,{style:{display:`flex`,justifyContent:`space-between`},children:[(0,a.jsx)(`span`,{style:{color:`rgba(255,255,255,0.5)`},children:`Speed:`}),(0,a.jsxs)(`span`,{style:{fontWeight:`bold`,fontFamily:`monospace`},children:[Math.abs(m).toFixed(1),` m/s`]})]})]})]}),(0,a.jsxs)(`div`,{style:{display:`flex`,gap:`8px`,marginTop:`20px`},children:[(0,a.jsx)(`button`,{onClick:v,disabled:g||f===0,style:{flex:1,padding:`10px 0`,borderRadius:`8px`,border:`none`,background:g||f===0?`rgba(255,255,255,0.06)`:`linear-gradient(135deg, #60b0ff 0%, #bf5af2 100%)`,color:g||f===0?`rgba(255,255,255,0.3)`:`#000`,fontWeight:`bold`,cursor:g||f===0?`default`:`pointer`},children:`Start Motion`}),(0,a.jsx)(`button`,{onClick:y,style:{padding:`10px 14px`,borderRadius:`8px`,border:`1px solid rgba(255,255,255,0.1)`,background:`rgba(0,0,0,0.2)`,color:`#fff`,fontWeight:`bold`,cursor:`pointer`},children:`↺`})]})]})]})]})};export{o as ResultantForceSandbox,o as default};