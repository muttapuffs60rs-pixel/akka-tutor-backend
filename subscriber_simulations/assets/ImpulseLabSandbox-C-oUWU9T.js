import{n as e}from"./rolldown-runtime-Bh1tDfsg.js";import{i as t,r as n}from"./index-stB6R4tz.js";import{t as r}from"./ScienceModel-Dy4Nt9LC.js";var i=e(t(),1),a=n(),o=()=>{let[e,t]=(0,i.useState)(`graph`),[n,o]=(0,i.useState)(30),[s,c]=(0,i.useState)(0),[l,u]=(0,i.useState)(!1),[d,f]=(0,i.useState)(`stiff`),p=(0,i.useRef)(null),m=3600/n;(0,i.useEffect)(()=>{if(e!==`graph`||!p.current)return;let t=p.current,r=t.getContext(`2d`);if(!r)return;r.clearRect(0,0,t.width,t.height);let i=t.width,a=t.height;r.strokeStyle=`rgba(255, 255, 255, 0.2)`,r.lineWidth=1.5,r.beginPath(),r.moveTo(40,40),r.lineTo(40,a-40),r.lineTo(i-40,a-40),r.stroke(),r.fillStyle=`rgba(255, 255, 255, 0.6)`,r.font=`10px monospace`,r.fillText(`Force (F)`,5,50),r.fillText(`Time (t)`,i-40-10,a-40+15),r.beginPath(),r.strokeStyle=`#ffd60a`,r.lineWidth=3.5;let o=n/2.355;r.fillStyle=`rgba(255, 214, 10, 0.08)`,r.beginPath(),r.moveTo(40,a-40);for(let e=40;e<i-40;e++){let t=-(((e-40)/(i-80)*120-60)**2)/(2*o**2),n=m*Math.exp(t),s=a-40-n/250*(a-80);e===40?r.moveTo(e,s):r.lineTo(e,s)}r.stroke(),r.lineTo(i-40,a-40),r.closePath(),r.fill(),r.fillStyle=`#ff375f`,r.font=`11px sans-serif`,r.fillText(`Peak Force = ${Math.round(m)} N`,i/2-40,a-40-m/250*(a-80)-10)},[e,n,m]);let h=e=>{f(e),u(!0),c(e=>Math.min(e+35,100)),o(e===`stiff`?15:75),setTimeout(()=>{u(!1)},1800)};return(0,a.jsxs)(`div`,{className:`physics-apparatus-lab`,style:{width:`100%`,minWidth:0,color:`#fff`,fontFamily:`"Outfit", "Inter", system-ui, sans-serif`,background:`radial-gradient(ellipse at top, #141c2c 0%, #0a0e16 100%)`,padding:`24px`,borderRadius:`16px`,border:`1px solid rgba(255, 255, 255, 0.08)`,boxShadow:`0 12px 45px rgba(0, 0, 0, 0.6)`,maxWidth:`900px`,margin:`0 auto`,boxSizing:`border-box`},children:[(0,a.jsx)(`style`,{children:`/* Local mechanics/acoustics/nuclear apparatus: keep diagrams inside small screens. */
.physics-apparatus-lab *, .physics-apparatus-lab > * { min-width:0; box-sizing:border-box; }
.physics-apparatus-lab .responsive-grid { grid-template-columns:minmax(0,1fr) minmax(0,300px); }
.physics-apparatus-lab .resistor-chip { flex-wrap:wrap; }
.physics-apparatus-lab canvas { max-width:100%; }
@media(max-width:800px) {
 .physics-apparatus-lab { padding:14px !important; }
 .physics-apparatus-lab .responsive-grid, .physics-apparatus-lab .layout-grid, .physics-apparatus-lab .lay { grid-template-columns:minmax(0,1fr) !important; }
 .physics-apparatus-lab .responsive-header { flex-wrap:wrap; }
}
`}),(0,a.jsx)(r,{kind:`catchbench`,asset:`impulse-catch-bench`,title:`Impulse catching bench · 3D`,description:`Leather ball, padded catcher and force bars. Bars follow peak force; catching positions are schematic.`,state:{mode:e,force:m,firing:l,cushion:d}}),(0,a.jsx)(`style`,{children:`
        @keyframes ball-drop-stiff {
          0% { transform: translateY(0px); }
          50% { transform: translateY(120px); } /* Instantly stops */
          100% { transform: translateY(120px); }
        }
        @keyframes ball-drop-cushion {
          0% { transform: translateY(0px); }
          50% { transform: translateY(120px); }
          75% { transform: translateY(170px); } /* Extended cushioned pull */
          100% { transform: translateY(170px); }
        }
        @keyframes hands-drop-cushion {
          0% { transform: translateY(0px); }
          50% { transform: translateY(0px); }
          75% { transform: translateY(50px); }
          100% { transform: translateY(50px); }
        }
        .anim-ball-stiff {
          animation: ball-drop-stiff 1.6s ease-in forwards;
        }
        .anim-ball-cushion {
          animation: ball-drop-cushion 1.6s ease-in forwards;
        }
        .anim-hands-cushion {
          animation: hands-drop-cushion 1.6s ease-in forwards;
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
  `}),(0,a.jsxs)(`div`,{className:`responsive-header`,children:[(0,a.jsxs)(`div`,{children:[(0,a.jsx)(`h2`,{style:{margin:0,fontSize:`22px`,background:`linear-gradient(90deg, #60b0ff 0%, #ffd60a 100%)`,WebkitBackgroundClip:`text`,WebkitTextFillColor:`transparent`,fontWeight:800},children:`Impulse & Collision Lab`}),(0,a.jsx)(`p`,{style:{margin:`4px 0 0 0`,color:`rgba(255,255,255,0.5)`,fontSize:`13px`},children:`Section 1.6 • Visualizing the relationship of Impact Time ($\\Delta t$) and Collision Force ($F$)`})]}),(0,a.jsxs)(`div`,{style:{background:`rgba(255,255,255,0.04)`,padding:`6px 12px`,borderRadius:`8px`,fontSize:`13px`,fontWeight:600},children:[`⚡ Score: `,(0,a.jsxs)(`span`,{style:{color:`#ffd60a`},children:[s,` XP`]})]})]}),(0,a.jsxs)(`div`,{className:`responsive-tabs`,children:[(0,a.jsx)(`button`,{className:`tab-btn ${e===`graph`?`active`:``}`,onClick:()=>t(`graph`),children:`📉 Force-Time graph`}),(0,a.jsx)(`button`,{className:`tab-btn ${e===`cricket`?`active`:``}`,onClick:()=>t(`cricket`),children:`🏏 Cricket Catch Demo`})]}),e===`graph`&&(0,a.jsxs)(`div`,{style:{animation:`fadeIn 0.3s ease`},children:[(0,a.jsx)(`div`,{className:`glass-panel`,style:{marginBottom:`20px`},children:(0,a.jsxs)(`p`,{style:{margin:0,fontSize:`14px`,color:`rgba(255,255,255,0.6)`,lineHeight:1.5},children:[`Use the slider to change the `,(0,a.jsx)(`strong`,{children:`Impact Duration (t)`}),`. Notice that the total shaded area (representing the total `,(0,a.jsx)(`strong`,{children:`Impulse J = F × t`}),`) is kept constant. However, as impact duration increases, the peak impact force spike flattens dramatically!`]})}),(0,a.jsxs)(`div`,{className:`responsive-grid`,children:[(0,a.jsx)(`div`,{style:{background:`#090d16`,borderRadius:`12px`,border:`1px solid rgba(255,255,255,0.05)`,padding:`10px`,display:`flex`,alignItems:`center`,justifyContent:`center`},children:(0,a.jsx)(`canvas`,{ref:p,width:`460`,height:`260`,style:{maxWidth:`100%`}})}),(0,a.jsxs)(`div`,{className:`glass-panel`,style:{display:`flex`,flexDirection:`column`,justifyContent:`space-between`,padding:`16px`},children:[(0,a.jsxs)(`div`,{children:[(0,a.jsxs)(`label`,{style:{fontSize:`11px`,textTransform:`uppercase`,color:`#ffd60a`,fontWeight:700,display:`flex`,justifyContent:`space-between`},children:[(0,a.jsx)(`span`,{children:`Impact Time (Δt)`}),(0,a.jsxs)(`span`,{children:[n,` ms`]})]}),(0,a.jsx)(`input`,{type:`range`,min:`15`,max:`95`,value:n,onChange:e=>o(parseInt(e.target.value)),style:{width:`100%`,marginTop:`8px`,accentColor:`#ffd60a`}}),(0,a.jsxs)(`div`,{style:{marginTop:`16px`,fontSize:`11.5px`,color:`rgba(255,255,255,0.4)`,lineHeight:1.4},children:[`Formula:`,(0,a.jsx)(`div`,{style:{fontFamily:`monospace`,color:`#ffd60a`,margin:`4px 0`,fontSize:`12px`},children:`J = F_avg × Δt`}),`If Δt is small, F must spikes to preserve J. If Δt is large, F is cushioned.`]})]}),(0,a.jsxs)(`div`,{style:{background:`rgba(0,0,0,0.2)`,padding:`12px`,borderRadius:`8px`,border:`1px solid rgba(255,255,255,0.04)`,fontSize:`13px`,display:`flex`,flexDirection:`column`,gap:`8px`,marginTop:`15px`},children:[(0,a.jsxs)(`div`,{style:{display:`flex`,justifyContent:`space-between`},children:[(0,a.jsx)(`span`,{style:{color:`rgba(255,255,255,0.5)`},children:`Total Impulse (Area):`}),(0,a.jsx)(`span`,{style:{fontWeight:`bold`,color:`#ffd60a`},children:`3.6 N·s`})]}),(0,a.jsxs)(`div`,{style:{display:`flex`,justifyContent:`space-between`},children:[(0,a.jsx)(`span`,{style:{color:`rgba(255,255,255,0.5)`},children:`Peak Force (F_max):`}),(0,a.jsxs)(`span`,{style:{fontWeight:`bold`,color:`#ff375f`,fontFamily:`monospace`},children:[Math.round(m),` N`]})]})]})]})]})]}),e===`cricket`&&(0,a.jsxs)(`div`,{style:{animation:`fadeIn 0.3s ease`},children:[(0,a.jsx)(`div`,{className:`glass-panel`,style:{marginBottom:`20px`},children:(0,a.jsx)(`p`,{style:{margin:0,fontSize:`14px`,color:`rgba(255,255,255,0.6)`,lineHeight:1.5},children:`In cricket, fielders pull their hands backwards along with the ball while catching. This increases the collision time base, experiencing a much smaller peak impact force on their hands compared to keeping hands stiff.`})}),(0,a.jsxs)(`div`,{className:`responsive-grid`,children:[(0,a.jsxs)(`div`,{style:{background:`#090d16`,borderRadius:`12px`,border:`1px solid rgba(255,255,255,0.05)`,height:`280px`,position:`relative`,overflow:`hidden`,display:`flex`,justifyContent:`center`},children:[(0,a.jsx)(`div`,{style:{position:`absolute`,top:`10px`,left:`20px`,fontSize:`11px`,color:`rgba(255,255,255,0.4)`,fontWeight:`bold`},children:l?`SIMULATION ACTIVE`:`READY TO CATCH`}),(0,a.jsxs)(`svg`,{width:`220`,height:`280`,viewBox:`0 0 220 280`,style:{position:`absolute`,top:0,left:`calc(50% - 110px)`},children:[(0,a.jsx)(`g`,{className:l&&d===`cushioned`?`anim-hands-cushion`:``,transform:`translate(110, 180)`,children:(0,a.jsx)(`path`,{d:`M -30 20 C -40 20 -40 -10 -25 -20 C -30 -30 -10 -35 -10 -15 C -5 -35 15 -35 10 -15 C 20 -35 35 -20 20 20 Z`,fill:`rgba(255, 255, 255, 0.05)`,stroke:`rgba(255,255,255,0.4)`,strokeWidth:`2`})}),l&&(0,a.jsxs)(`g`,{className:d===`stiff`?`anim-ball-stiff`:`anim-ball-cushion`,transform:`translate(110, 40)`,children:[(0,a.jsx)(`circle`,{r:`14`,fill:`#ff375f`,stroke:`#fff`,strokeWidth:`1.5`,style:{filter:`drop-shadow(0 0 8px #ff375f)`}}),(0,a.jsx)(`circle`,{r:`11`,fill:`none`,stroke:`#fff`,strokeWidth:`1`,strokeDasharray:`3,3`})]}),!l&&(0,a.jsx)(`g`,{transform:`translate(110, 40)`,children:(0,a.jsx)(`circle`,{r:`14`,fill:`#ff375f`,stroke:`#fff`,strokeWidth:`1.5`})}),l&&(0,a.jsxs)(`g`,{transform:`translate(110, ${d===`stiff`?160:210})`,style:{opacity:1,animation:`fadeIn 0.1s ease-out`},children:[(0,a.jsx)(`line`,{x1:`0`,y1:`0`,x2:`0`,y2:d===`stiff`?-65:-25,stroke:d===`stiff`?`#ff375f`:`#60b0ff`,strokeWidth:d===`stiff`?6:3}),(0,a.jsx)(`polygon`,{points:d===`stiff`?`-8,-60 0,-72 8,-60`:`-5,-22 0,-30 5,-22`,fill:d===`stiff`?`#ff375f`:`#60b0ff`}),(0,a.jsx)(`text`,{x:`12`,y:`-15`,fill:d===`stiff`?`#ff375f`:`#60b0ff`,fontSize:`10`,fontWeight:`bold`,children:d===`stiff`?`FORCE: 240 N`:`FORCE: 48 N`})]})]})]}),(0,a.jsxs)(`div`,{className:`glass-panel`,style:{display:`flex`,flexDirection:`column`,justifyContent:`space-between`,padding:`16px`},children:[(0,a.jsxs)(`div`,{children:[(0,a.jsx)(`h4`,{style:{margin:`0 0 8px 0`,fontSize:`14px`,color:`#ffd60a`},children:`Fielder Options`}),(0,a.jsx)(`p`,{style:{margin:0,fontSize:`12.5px`,color:`rgba(255,255,255,0.5)`,lineHeight:1.4},children:`Compare the impact force experienced by the hands between keeping them stiff or drawing them back.`})]}),(0,a.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`10px`,marginTop:`20px`},children:[(0,a.jsx)(`button`,{onClick:()=>h(`stiff`),disabled:l,style:{padding:`12px 0`,borderRadius:`8px`,border:`none`,background:l?`rgba(255,255,255,0.06)`:`linear-gradient(135deg, #ff375f 0%, #ff9500 100%)`,color:l?`rgba(255,255,255,0.3)`:`#fff`,fontWeight:`bold`,fontSize:`13px`,cursor:l?`default`:`pointer`},children:`🧱 Keep Hands Stiff (15ms)`}),(0,a.jsx)(`button`,{onClick:()=>h(`cushioned`),disabled:l,style:{padding:`12px 0`,borderRadius:`8px`,border:`none`,background:l?`rgba(255,255,255,0.06)`:`linear-gradient(135deg, #5ce87a 0%, #60b0ff 100%)`,color:l?`rgba(255,255,255,0.3)`:`#000`,fontWeight:`bold`,fontSize:`13px`,cursor:l?`default`:`pointer`},children:`👐 Pull Hands Back (75ms)`})]})]})]})]})]})};export{o as ImpulseLabSandbox,o as default};