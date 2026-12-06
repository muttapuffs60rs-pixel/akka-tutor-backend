import{n as e}from"./rolldown-runtime-Bh1tDfsg.js";import{i as t,r as n}from"./index-stB6R4tz.js";import{t as r}from"./ScienceModel-Dy4Nt9LC.js";var i=e(t(),1),a=n(),o=()=>{let[e,t]=(0,i.useState)(`rest`),[n,o]=(0,i.useState)(0),[s,c]=(0,i.useState)(!1),[l,u]=(0,i.useState)(!1),d=()=>{s||(c(!0),o(e=>Math.min(e+25,75)),setTimeout(()=>{u(!0)},200))},f=()=>{c(!1),u(!1)},[p,m]=(0,i.useState)(50),[h,g]=(0,i.useState)(`idle`),[_,v]=(0,i.useState)(0),y=()=>{h===`idle`&&(g(`running`),o(e=>Math.min(e+25,75)),setTimeout(()=>{g(`leaping`)},1e3),setTimeout(()=>{g(`landed`),v(Math.round(p*.08*10)/10+2)},2200))},b=()=>{g(`idle`),v(0)},[x,S]=(0,i.useState)(`straight`),[C,w]=(0,i.useState)(40),T=e=>{x===`straight`&&(S(e),o(e=>Math.min(e+25,75)),setTimeout(()=>{S(`straight`)},1500))},E=()=>x===`left`?C*.4:x===`right`?-(C*.4):0;return(0,a.jsxs)(`div`,{className:`physics-apparatus-lab`,style:{width:`100%`,minWidth:0,color:`#fff`,fontFamily:`"Outfit", "Inter", system-ui, sans-serif`,background:`radial-gradient(ellipse at top, #151b2e 0%, #0b0f19 100%)`,padding:`24px`,borderRadius:`16px`,border:`1px solid rgba(255, 255, 255, 0.08)`,boxShadow:`0 12px 45px rgba(0, 0, 0, 0.6)`,maxWidth:`900px`,margin:`0 auto`,boxSizing:`border-box`},children:[(0,a.jsx)(`style`,{children:`/* Local mechanics/acoustics/nuclear apparatus: keep diagrams inside small screens. */
.physics-apparatus-lab *, .physics-apparatus-lab > * { min-width:0; box-sizing:border-box; }
.physics-apparatus-lab .responsive-grid { grid-template-columns:minmax(0,1fr) minmax(0,300px); }
.physics-apparatus-lab .resistor-chip { flex-wrap:wrap; }
.physics-apparatus-lab canvas { max-width:100%; }
@media(max-width:800px) {
 .physics-apparatus-lab { padding:14px !important; }
 .physics-apparatus-lab .responsive-grid, .physics-apparatus-lab .layout-grid, .physics-apparatus-lab .lay { grid-template-columns:minmax(0,1fr) !important; }
 .physics-apparatus-lab .responsive-header { flex-wrap:wrap; }
}
`}),(0,a.jsx)(r,{kind:`inertiakit`,asset:`inertia-demonstrator`,title:`Inertia demonstration models · 3D`,description:`Glass, card and brass coin; wooden motion mannequin and vehicle model. Positions show stages, not a calibrated trajectory.`,state:{mode:e,flicked:s,dropped:l,phase:h,angle:E()}}),(0,a.jsx)(`style`,{children:`
        @keyframes card-flick {
          0% { transform: translate(0px, 0px) rotate(0deg); opacity: 1; }
          100% { transform: translate(450px, -40px) rotate(35deg); opacity: 0; }
        }
        @keyframes coin-fall {
          0% { transform: translate(0px, 0px); }
          60% { transform: translate(0px, 140px); }
          80% { transform: translate(0px, 125px); }
          100% { transform: translate(0px, 140px); }
        }
        @keyframes runner-jog {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        @keyframes leap-arc {
          0% { transform: translate(0px, 0px); }
          50% { transform: translate(110px, -70px); }
          100% { transform: translate(220px, 15px); }
        }
        .animate-card {
          animation: card-flick 0.6s cubic-bezier(0.1, 0.8, 0.3, 1) forwards;
        }
        .animate-coin {
          animation: coin-fall 0.5s ease-in forwards;
        }
        .runner-running {
          animation: runner-jog 0.25s linear infinite;
        }
        .tab-btn {
          padding: 8px 16px;
          border-radius: 8px;
          border: 1px solid rgba(255,255,255,0.08);
          background: rgba(255,255,255,0.02);
          color: rgba(255,255,255,0.6);
          cursor: pointer;
          font-weight: 600;
          transition: all 0.3s;
        }
        .tab-btn.active {
          background: linear-gradient(135deg, rgba(96, 176, 255, 0.2) 0%, rgba(92, 232, 122, 0.2) 100%);
          border-color: #60b0ff;
          color: #fff;
          box-shadow: 0 4px 15px rgba(96, 176, 255, 0.2);
        }
        .glass-panel {
          background: rgba(255,255,255,0.02);
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 12px;
          padding: 20px;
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
  `}),(0,a.jsxs)(`div`,{className:`responsive-header`,children:[(0,a.jsxs)(`div`,{children:[(0,a.jsx)(`h2`,{style:{margin:0,fontSize:`22px`,background:`linear-gradient(90deg, #60b0ff 0%, #5ce87a 100%)`,WebkitBackgroundClip:`text`,WebkitTextFillColor:`transparent`,fontWeight:800},children:`Inertia Laboratory`}),(0,a.jsx)(`p`,{style:{margin:`4px 0 0 0`,color:`rgba(255,255,255,0.5)`,fontSize:`13px`},children:`Section 1.2 • Interactive Showcases of the 3 Fundamental Types of Inertia`})]}),(0,a.jsxs)(`div`,{style:{background:`rgba(255,255,255,0.04)`,padding:`6px 12px`,borderRadius:`8px`,fontSize:`13px`,fontWeight:600},children:[`⚡ Score: `,(0,a.jsxs)(`span`,{style:{color:`#5ce87a`},children:[n,` XP`]})]})]}),(0,a.jsxs)(`div`,{className:`responsive-tabs`,children:[(0,a.jsx)(`button`,{className:`tab-btn ${e===`rest`?`active`:``}`,onClick:()=>t(`rest`),children:`🫙 Inertia of Rest`}),(0,a.jsx)(`button`,{className:`tab-btn ${e===`motion`?`active`:``}`,onClick:()=>t(`motion`),children:`🏃‍♂️ Inertia of Motion`}),(0,a.jsx)(`button`,{className:`tab-btn ${e===`direction`?`active`:``}`,onClick:()=>t(`direction`),children:`🏎️ Inertia of Direction`})]}),e===`rest`&&(0,a.jsxs)(`div`,{style:{animation:`fadeIn 0.3s ease`},children:[(0,a.jsxs)(`div`,{className:`glass-panel`,style:{marginBottom:`20px`},children:[(0,a.jsx)(`h3`,{style:{margin:`0 0 8px 0`,fontSize:`16px`,color:`#60b0ff`},children:`The Cardboard & Coin Tumbler Experiment`}),(0,a.jsxs)(`p`,{style:{margin:0,fontSize:`14px`,color:`rgba(255,255,255,0.6)`,lineHeight:1.5},children:[`A classic textbook demo of the `,(0,a.jsx)(`strong`,{children:`Inertia of Rest`}),`. Flick the cardboard cardboard. Since the force is only applied to the cardboard, the coin retains its state of rest and falls straight into the glass tumbler because of gravity.`]})]}),(0,a.jsxs)(`div`,{className:`responsive-grid`,children:[(0,a.jsxs)(`div`,{style:{background:`rgba(0,0,0,0.25)`,border:`1px solid rgba(255,255,255,0.05)`,borderRadius:`12px`,height:`320px`,position:`relative`,overflow:`hidden`,display:`flex`,alignItems:`center`,justifyContent:`center`},children:[(0,a.jsxs)(`svg`,{width:`220`,height:`280`,viewBox:`0 0 220 280`,children:[(0,a.jsx)(`path`,{d:`M 60 120 L 70 240 Q 70 245 75 245 L 145 245 Q 150 245 150 240 L 160 120 Z`,fill:`rgba(96, 176, 255, 0.12)`,stroke:`rgba(96, 176, 255, 0.4)`,strokeWidth:`3`}),(0,a.jsx)(`path`,{d:`M 72 230 L 148 230`,stroke:`rgba(96, 176, 255, 0.2)`,strokeWidth:`2`}),(0,a.jsx)(`g`,{className:s?`animate-card`:``,children:(0,a.jsx)(`rect`,{x:`30`,y:`112`,width:`160`,height:`8`,fill:`linear-gradient(135deg, #bf5af2 0%, #ff375f 100%)`,rx:`3`,stroke:`#fff`,strokeWidth:`1`})}),l?(0,a.jsxs)(`g`,{transform:`translate(110, 234)`,children:[(0,a.jsx)(`circle`,{r:`12`,fill:`#ffd60a`,stroke:`#fff`,strokeWidth:`1`,style:{opacity:.9,filter:`drop-shadow(0 0 4px #ffd60a)`}}),(0,a.jsx)(`text`,{textAnchor:`middle`,dy:`4`,fill:`#000`,fontSize:`10`,fontWeight:`bold`,children:`₹`})]}):(0,a.jsxs)(`g`,{className:s?`animate-coin`:``,transform:`translate(110, 102)`,children:[(0,a.jsx)(`circle`,{r:`12`,fill:`#ffd60a`,stroke:`#fff`,strokeWidth:`1`,style:{filter:`drop-shadow(0 0 8px #ffd60a)`}}),(0,a.jsx)(`text`,{textAnchor:`middle`,dy:`4`,fill:`#000`,fontSize:`10`,fontWeight:`bold`,children:`₹`})]})]}),s&&!l&&(0,a.jsxs)(`div`,{style:{position:`absolute`,left:`40px`,top:`100px`,width:`60px`,height:`8px`,background:`#ff375f`,boxShadow:`0 0 10px #ff375f`,borderRadius:`4px`,transform:`rotate(-10deg)`},children:[(0,a.jsx)(`div`,{style:{position:`absolute`,right:`-4px`,top:`-4px`,width:`0`,height:`0`,borderTop:`8px solid transparent`,borderBottom:`8px solid transparent`,borderLeft:`10px solid #ff375f`}}),(0,a.jsx)(`span`,{style:{position:`absolute`,top:`-18px`,left:`0px`,fontSize:`9px`,fontWeight:`bold`,color:`#ff375f`},children:`FLICK FORCE`})]})]}),(0,a.jsxs)(`div`,{className:`glass-panel`,style:{display:`flex`,flexDirection:`column`,justifyContent:`space-between`},children:[(0,a.jsxs)(`div`,{children:[(0,a.jsx)(`h4`,{style:{margin:`0 0 8px 0`,fontSize:`14px`,color:`#5ce87a`},children:`Action Step`}),(0,a.jsx)(`p`,{style:{margin:0,fontSize:`12.5px`,color:`rgba(255,255,255,0.5)`,lineHeight:1.4},children:`Flick the cardboard to see the coin fall into the glass. Reset and replay to verify the motion details.`})]}),(0,a.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`10px`,marginTop:`20px`},children:[(0,a.jsx)(`button`,{onClick:d,disabled:s,style:{padding:`12px`,borderRadius:`8px`,border:`none`,background:s?`rgba(255,255,255,0.1)`:`linear-gradient(135deg, #60b0ff 0%, #5ce87a 100%)`,color:s?`rgba(255,255,255,0.4)`:`#000`,fontWeight:`bold`,fontSize:`13px`,cursor:s?`default`:`pointer`},children:`⚡ Flick Cardboard`}),(0,a.jsx)(`button`,{onClick:f,style:{padding:`10px`,borderRadius:`8px`,border:`1px solid rgba(255,255,255,0.1)`,background:`rgba(0,0,0,0.2)`,color:`#fff`,fontWeight:600,fontSize:`12px`,cursor:`pointer`},children:`↺ Reset`})]})]})]})]}),e===`motion`&&(0,a.jsxs)(`div`,{style:{animation:`fadeIn 0.3s ease`},children:[(0,a.jsxs)(`div`,{className:`glass-panel`,style:{marginBottom:`20px`},children:[(0,a.jsx)(`h3`,{style:{margin:`0 0 8px 0`,fontSize:`16px`,color:`#60b0ff`},children:`The Long Jump Athlete Experiment`}),(0,a.jsxs)(`p`,{style:{margin:0,fontSize:`14px`,color:`rgba(255,255,255,0.6)`,lineHeight:1.5},children:[`An athlete runs a distance before taking a leap. This builds up a high initial velocity. Due to `,(0,a.jsx)(`strong`,{children:`Inertia of Motion`}),`, the body resists coming to rest immediately, carrying the athlete much farther through the air.`]})]}),(0,a.jsxs)(`div`,{className:`responsive-grid`,children:[(0,a.jsxs)(`div`,{style:{background:`#090d16`,border:`1px solid rgba(255,255,255,0.05)`,borderRadius:`12px`,height:`320px`,position:`relative`,overflow:`hidden`,display:`flex`,flexDirection:`column`,justifyContent:`flex-end`},children:[(0,a.jsxs)(`div`,{style:{position:`absolute`,top:`10px`,left:`20px`,fontSize:`11px`,color:`rgba(255,255,255,0.3)`,fontFamily:`monospace`},children:[`ATHLETE VELOCITY: `,p,`%`]}),(0,a.jsx)(`div`,{style:{position:`absolute`,bottom:`40px`,right:`0px`,width:`160px`,height:`30px`,background:`#e4a853`,borderTop:`2px solid #c68a35`,borderRadius:`8px 0 0 0`,zIndex:1}}),h===`landed`&&(0,a.jsxs)(`div`,{style:{position:`absolute`,bottom:`80px`,right:`40px`,background:`rgba(92, 232, 122, 0.15)`,border:`1px solid #5ce87a`,color:`#5ce87a`,padding:`4px 10px`,borderRadius:`6px`,fontSize:`12px`,fontWeight:`bold`,fontFamily:`monospace`,animation:`fadeIn 0.5s ease-out`,zIndex:2},children:[`Jump Distance: `,_,`m`]}),(0,a.jsx)(`div`,{style:{height:`42px`,background:`#1c1f28`,borderTop:`3px solid #60b0ff`,position:`relative`,zIndex:0}}),(0,a.jsx)(`div`,{style:{position:`absolute`,bottom:`40px`,left:`20px`,width:`40px`,height:`60px`,zIndex:2,transform:h===`running`?`translateX(100px)`:h===`leaping`?`translate(100px, 0px)`:h===`landed`?`translateX(320px)`:`translateX(0px)`,transition:h===`running`?`transform 1.0s cubic-bezier(0.5, 0.1, 0.8, 0.6)`:`none`},children:(0,a.jsx)(`div`,{className:h===`running`?`runner-running`:``,style:{animation:h===`leaping`?`leap-arc 1.2s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards`:`none`},children:(0,a.jsxs)(`svg`,{width:`40`,height:`60`,viewBox:`0 0 40 60`,children:[(0,a.jsx)(`circle`,{cx:`20`,cy:`12`,r:`6`,fill:`#fff`,stroke:`#60b0ff`,strokeWidth:`2.5`}),(0,a.jsx)(`line`,{x1:`20`,y1:`18`,x2:`20`,y2:`38`,stroke:`#fff`,strokeWidth:`3`}),(0,a.jsx)(`line`,{x1:`20`,y1:`22`,x2:`10`,y2:`30`,stroke:`#fff`,strokeWidth:`2.5`}),(0,a.jsx)(`line`,{x1:`20`,y1:`22`,x2:`30`,y2:`28`,stroke:`#fff`,strokeWidth:`2.5`}),(0,a.jsx)(`line`,{x1:`20`,y1:`38`,x2:`12`,y2:`52`,stroke:`#fff`,strokeWidth:`3`}),(0,a.jsx)(`line`,{x1:`20`,y1:`38`,x2:`28`,y2:`52`,stroke:`#fff`,strokeWidth:`3`})]})})})]}),(0,a.jsxs)(`div`,{className:`glass-panel`,style:{display:`flex`,flexDirection:`column`,justifyContent:`space-between`},children:[(0,a.jsxs)(`div`,{children:[(0,a.jsx)(`label`,{style:{fontSize:`12px`,textTransform:`uppercase`,color:`rgba(255,255,255,0.5)`,fontWeight:700,display:`block`,marginBottom:`8px`},children:`Adjust Run-up Velocity:`}),(0,a.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`10px`},children:[(0,a.jsx)(`input`,{type:`range`,min:`10`,max:`100`,value:p,onChange:e=>m(parseInt(e.target.value)),disabled:h!==`idle`,style:{flex:1,accentColor:`#60b0ff`}}),(0,a.jsx)(`span`,{style:{fontSize:`14px`,fontWeight:`bold`,fontFamily:`monospace`,width:`38px`,textAlign:`right`},children:p})]}),(0,a.jsx)(`div`,{style:{marginTop:`12px`,fontSize:`11px`,color:`rgba(255,255,255,0.4)`,lineHeight:1.3},children:`Tip: A higher run-up speed builds greater inertia of motion, translating into a longer leap!`})]}),(0,a.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`10px`,marginTop:`20px`},children:[(0,a.jsx)(`button`,{onClick:y,disabled:h!==`idle`,style:{padding:`12px`,borderRadius:`8px`,border:`none`,background:h===`idle`?`linear-gradient(135deg, #60b0ff 0%, #5ce87a 100%)`:`rgba(255,255,255,0.1)`,color:h===`idle`?`#000`:`rgba(255,255,255,0.4)`,fontWeight:`bold`,fontSize:`13px`,cursor:h===`idle`?`pointer`:`default`},children:`⚡ Start Jump`}),(0,a.jsx)(`button`,{onClick:b,style:{padding:`10px`,borderRadius:`8px`,border:`1px solid rgba(255,255,255,0.1)`,background:`rgba(0,0,0,0.2)`,color:`#fff`,fontWeight:600,fontSize:`12px`,cursor:`pointer`},children:`↺ Reset`})]})]})]})]}),e===`direction`&&(0,a.jsxs)(`div`,{style:{animation:`fadeIn 0.3s ease`},children:[(0,a.jsxs)(`div`,{className:`glass-panel`,style:{marginBottom:`20px`},children:[(0,a.jsx)(`h3`,{style:{margin:`0 0 8px 0`,fontSize:`16px`,color:`#60b0ff`},children:`The Curved Road Car Turn Simulator`}),(0,a.jsxs)(`p`,{style:{margin:0,fontSize:`14px`,color:`rgba(255,255,255,0.6)`,lineHeight:1.5},children:[`When a car makes a sudden sharp turn, passengers lean in the opposite direction. This is due to `,(0,a.jsx)(`strong`,{children:`Inertia of Direction`}),`: your body resists changing its straight-line velocity vector, making you lean outwards as the vehicle changes path.`]})]}),(0,a.jsxs)(`div`,{className:`responsive-grid`,children:[(0,a.jsx)(`div`,{style:{background:`rgba(0,0,0,0.25)`,border:`1px solid rgba(255,255,255,0.05)`,borderRadius:`12px`,height:`320px`,position:`relative`,overflow:`hidden`,display:`flex`,alignItems:`center`,justifyContent:`center`},children:(0,a.jsxs)(`svg`,{width:`280`,height:`280`,viewBox:`0 0 280 280`,children:[(0,a.jsx)(`path`,{d:`M 20 280 L 20 180 Q 20 100 100 100 L 280 100`,stroke:`#222f3e`,strokeWidth:`80`,fill:`none`}),(0,a.jsx)(`path`,{d:`M 20 280 L 20 180 Q 20 100 100 100 L 280 100`,stroke:`#f1c40f`,strokeWidth:`4`,strokeDasharray:`8,8`,fill:`none`}),(0,a.jsxs)(`g`,{style:{transform:x===`left`?`translate(60px, 140px) rotate(45deg)`:x===`right`?`translate(100px, 180px) rotate(-15deg)`:`translate(20px, 180px) rotate(0deg)`,transition:`transform 0.8s ease-in-out`},children:[(0,a.jsx)(`rect`,{x:`-24`,y:`-40`,width:`48`,height:`80`,fill:`#60b0ff`,stroke:`#fff`,strokeWidth:`2.5`,rx:`8`}),(0,a.jsx)(`rect`,{x:`-18`,y:`-28`,width:`36`,height:`15`,fill:`#111e38`,rx:`2`}),(0,a.jsx)(`line`,{x1:`-12`,y1:`4`,x2:`12`,y2:`4`,stroke:`#fff`,strokeWidth:`2`}),(0,a.jsx)(`circle`,{cx:E()*.15,cy:`10`,r:`7`,fill:`#ffd60a`,stroke:`#fff`,strokeWidth:`1.5`,style:{transform:`translateX(${E()*.2}px)`,transition:`all 0.5s ease-out`}}),x!==`straight`&&(0,a.jsxs)(`g`,{transform:`translate(0, 10)`,style:{transform:`rotate(${x===`left`?`90deg`:`-90deg`})`,animation:`fadeIn 0.3s ease-out`},children:[(0,a.jsx)(`line`,{x1:`0`,y1:`0`,x2:`50`,y2:`0`,stroke:`#ff375f`,strokeWidth:`3`}),(0,a.jsx)(`polygon`,{points:`50,-4 58,0 50,4`,fill:`#ff375f`}),(0,a.jsx)(`text`,{x:`15`,y:`-6`,fill:`#ff375f`,fontSize:`8`,fontWeight:`bold`,children:`INERTIA`})]})]})]})}),(0,a.jsxs)(`div`,{className:`glass-panel`,style:{display:`flex`,flexDirection:`column`,justifyContent:`space-between`},children:[(0,a.jsxs)(`div`,{children:[(0,a.jsx)(`label`,{style:{fontSize:`12px`,textTransform:`uppercase`,color:`rgba(255,255,255,0.5)`,fontWeight:700,display:`block`,marginBottom:`8px`},children:`Set Curve Velocity:`}),(0,a.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`10px`},children:[(0,a.jsx)(`input`,{type:`range`,min:`20`,max:`90`,value:C,onChange:e=>w(parseInt(e.target.value)),disabled:x!==`straight`,style:{flex:1,accentColor:`#60b0ff`}}),(0,a.jsxs)(`span`,{style:{fontSize:`14px`,fontWeight:`bold`,fontFamily:`monospace`,width:`60px`,textAlign:`right`},children:[C,` km/h`]})]}),(0,a.jsx)(`div`,{style:{marginTop:`12px`,fontSize:`11px`,color:`rgba(255,255,255,0.4)`,lineHeight:1.3},children:`Observe that higher speeds produce a much greater outward tilt (inertial force vector) during the turn!`})]}),(0,a.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`10px`,marginTop:`20px`},children:(0,a.jsx)(`button`,{onClick:()=>T(`left`),disabled:x!==`straight`,style:{padding:`12px`,borderRadius:`8px`,border:`none`,background:x===`straight`?`linear-gradient(135deg, #60b0ff 0%, #bf5af2 100%)`:`rgba(255,255,255,0.1)`,color:x===`straight`?`#000`:`rgba(255,255,255,0.4)`,fontWeight:`bold`,fontSize:`13px`,cursor:x===`straight`?`pointer`:`default`},children:`🏎️ Make Left Turn`})})]})]})]})]})};export{o as InertiaShowcaseSandbox,o as default};