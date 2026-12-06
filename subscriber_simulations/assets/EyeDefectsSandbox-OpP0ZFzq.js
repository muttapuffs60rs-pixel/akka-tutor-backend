import{n as e}from"./rolldown-runtime-Bh1tDfsg.js";import{i as t,r as n}from"./index-stB6R4tz.js";import{t as r}from"./ScienceModel-Dy4Nt9LC.js";var i=e(t(),1),a=n(),o=()=>{let[e,t]=(0,i.useState)(`myopia`),[n,o]=(0,i.useState)(220),[s,c]=(0,i.useState)(0),[l,u]=(0,i.useState)(!1),[d,f]=(0,i.useState)(0);(0,i.useEffect)(()=>{e===`myopia`?(o(220),c(0),u(!1)):(o(165),c(0),u(!1))},[e]);let p=()=>{l?(u(!1),c(0)):(u(!0),c(e===`myopia`?-2:2)),f(e=>Math.min(e+15,100))},m=e===`myopia`?170+(l?Math.abs(s)*12.5:0):210-(l?s*10:0),h=n,g=Math.abs(m-h)<=3.5;return(0,a.jsxs)(`div`,{style:{width:`100%`,minWidth:0,color:`#fff`,fontFamily:`"Outfit", "Inter", system-ui, sans-serif`,background:`radial-gradient(ellipse at top, #181d30 0%, #0c0f1b 100%)`,padding:`24px`,borderRadius:`16px`,border:`1px solid rgba(255, 255, 255, 0.08)`,boxShadow:`0 12px 45px rgba(0, 0, 0, 0.6)`,maxWidth:`900px`,margin:`0 auto`,boxSizing:`border-box`},children:[(0,a.jsx)(r,{kind:`eye`,asset:`eye-correction-model`,title:`Eye and trial lens model · 3D`,description:`Choose myopia or hyperopia and apply correction. The trial lens, retina and focal marker follow the controls. This enlarged teaching model is not a clinical prescription calculator.`,state:{defect:e,retina:h,focus:m,corrected:l}}),(0,a.jsx)(`style`,{children:`
        .defect-tab {
          padding: 8px 16px;
          border-radius: 8px;
          border: 1px solid rgba(255,255,255,0.08);
          background: rgba(255,255,255,0.02);
          color: rgba(255,255,255,0.6);
          cursor: pointer;
          font-weight: 600;
          transition: all 0.3s;
        }
        .defect-tab.active {
          background: linear-gradient(135deg, rgba(96, 176, 255, 0.2) 0%, rgba(191, 90, 242, 0.2) 100%);
          border-color: #60b0ff;
          color: #fff;
          box-shadow: 0 4px 15px rgba(96, 176, 255, 0.25);
        }
        .correct-btn {
          padding: 10px 16px;
          border-radius: 8px;
          font-weight: bold;
          font-size: 13px;
          cursor: pointer;
          transition: all 0.2s;
          border: none;
        }
        .meter-card {
          background: rgba(0, 0, 0, 0.2);
          padding: 12px;
          border-radius: 8px;
          border: 1px solid rgba(255,255,255,0.04);
          font-size: 13px;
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
  `}),(0,a.jsxs)(`div`,{className:`responsive-header`,children:[(0,a.jsxs)(`div`,{children:[(0,a.jsx)(`h2`,{style:{margin:0,fontSize:`22px`,background:`linear-gradient(90deg, #60b0ff 0%, #bf5af2 100%)`,WebkitBackgroundClip:`text`,WebkitTextFillColor:`transparent`,fontWeight:800},children:`Eye Defects & Correction Lab`}),(0,a.jsx)(`p`,{style:{margin:`4px 0 0 0`,color:`rgba(255,255,255,0.5)`,fontSize:`13px`},children:`Section 2.17 • Interactive Focal Mechanics of Myopia and Hyperopia`})]}),(0,a.jsxs)(`div`,{style:{background:`rgba(255,255,255,0.04)`,padding:`6px 12px`,borderRadius:`8px`,fontSize:`13px`,fontWeight:600},children:[`⚡ Score: `,(0,a.jsxs)(`span`,{style:{color:`#bf5af2`},children:[d,` XP`]})]})]}),(0,a.jsxs)(`div`,{className:`responsive-tabs`,children:[(0,a.jsx)(`button`,{className:`defect-tab ${e===`myopia`?`active`:``}`,onClick:()=>t(`myopia`),children:`👁️ Myopia (Short-Sightedness)`}),(0,a.jsx)(`button`,{className:`defect-tab ${e===`hyperopia`?`active`:``}`,onClick:()=>t(`hyperopia`),children:`👁️ Hyperopia (Long-Sightedness)`})]}),(0,a.jsxs)(`div`,{className:`responsive-grid`,children:[(0,a.jsxs)(`div`,{style:{background:`rgba(0,0,0,0.3)`,border:`1px solid rgba(255,255,255,0.05)`,borderRadius:`12px`,height:`300px`,position:`relative`,overflow:`hidden`,display:`flex`,alignItems:`center`,justifyContent:`center`},children:[(0,a.jsxs)(`svg`,{width:`340`,height:`240`,viewBox:`0 0 340 240`,style:{overflow:`visible`},children:[l&&(0,a.jsxs)(`g`,{transform:`translate(45, 120)`,children:[e===`myopia`?(0,a.jsx)(`path`,{d:`M -8 -30 Q -2 0 -8 30 L 8 30 Q 2 0 8 -30 Z`,fill:`none`,stroke:`#60b0ff`,strokeWidth:`2.5`}):(0,a.jsx)(`path`,{d:`M -8 0 Q 0 -30 8 -30 Q 0 30 -8 30 Z`,fill:`none`,stroke:`#bf5af2`,strokeWidth:`2.5`}),(0,a.jsx)(`text`,{textAnchor:`middle`,y:`42`,fill:e===`myopia`?`#60b0ff`:`#bf5af2`,fontSize:`8`,fontWeight:`bold`,children:e===`myopia`?`CONCAVE`:`CONVEX`})]}),(0,a.jsx)(`circle`,{cx:`140`,cy:`120`,r:`70`,fill:`none`,stroke:`rgba(255,255,255,0.05)`,strokeWidth:`1.5`,strokeDasharray:`3,3`}),(0,a.jsx)(`path`,{d:`M 90,80 C 70,100 70,140 90,160 C 110,180 ${n-30},180 ${n},120 C ${n-30},60 110,60 90,80 Z`,fill:`rgba(255, 255, 255, 0.02)`,stroke:g?`#5ce87a`:`rgba(255,255,255,0.15)`,strokeWidth:`2.5`,style:{transition:`all 0.3s ease`}}),(0,a.jsx)(`path`,{d:`M ${n},85 Q ${n-10},120 ${n},155`,fill:`none`,stroke:g?`#5ce87a`:`#f1c40f`,strokeWidth:g?3.5:2,style:{transition:`all 0.3s`}}),(0,a.jsx)(`path`,{d:`M 90,95 Q 98,120 90,145 Q 82,120 90,95 Z`,fill:`rgba(255,255,255,0.1)`,stroke:`#fff`,strokeWidth:`1.5`}),(0,a.jsxs)(`g`,{children:[(0,a.jsx)(`path`,{d:l?`M 10,95 L 45,95 L 90,${e===`myopia`?92:98} L ${m},120`:`M 10,95 L 90,95 L ${m},120`,fill:`none`,stroke:g?`#5ce87a`:`#ff375f`,strokeWidth:`1.8`,style:{transition:`all 0.3s`}}),(0,a.jsx)(`path`,{d:`M 10,120 L 90,120 L ${m},120`,fill:`none`,stroke:g?`#5ce87a`:`#ff375f`,strokeWidth:`1.8`,style:{transition:`all 0.3s`}}),(0,a.jsx)(`path`,{d:l?`M 10,145 L 45,145 L 90,${e===`myopia`?148:142} L ${m},120`:`M 10,145 L 90,145 L ${m},120`,fill:`none`,stroke:g?`#5ce87a`:`#ff375f`,strokeWidth:`1.8`,style:{transition:`all 0.3s`}})]}),(0,a.jsx)(`circle`,{cx:m,cy:`120`,r:`5`,fill:`#f1c40f`,style:{filter:`drop-shadow(0 0 5px #f1c40f)`,transition:`all 0.3s`}})]}),g&&(0,a.jsx)(`div`,{style:{position:`absolute`,top:`20px`,right:`20px`,border:`2px solid #5ce87a`,color:`#5ce87a`,background:`rgba(92,232,122,0.1)`,padding:`4px 10px`,borderRadius:`6px`,fontWeight:`bold`,fontSize:`11px`,letterSpacing:`0.05em`,textTransform:`uppercase`,animation:`fadeIn 0.4s`},children:`✓ Focus Corrected`})]}),(0,a.jsxs)(`div`,{className:`glass-panel`,style:{display:`flex`,flexDirection:`column`,gap:`16px`,justifyContent:`space-between`},children:[(0,a.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`15px`},children:[(0,a.jsxs)(`div`,{children:[(0,a.jsx)(`label`,{style:{fontSize:`11.5px`,textTransform:`uppercase`,color:`rgba(255,255,255,0.5)`,fontWeight:700,display:`block`,marginBottom:`6px`},children:`Eyeball Dimension:`}),(0,a.jsx)(`input`,{type:`range`,min:e===`myopia`?190:150,max:e===`myopia`?240:190,value:n,onChange:e=>o(parseInt(e.target.value)),style:{width:`100%`,accentColor:`#60b0ff`}}),(0,a.jsxs)(`span`,{style:{fontSize:`11px`,color:`rgba(255,255,255,0.4)`,fontFamily:`monospace`,display:`block`,marginTop:`4px`},children:[`Retina Position = `,Math.round(n*.13*10)/10,` mm`]})]}),(0,a.jsx)(`div`,{children:(0,a.jsx)(`button`,{className:`correct-btn`,onClick:p,style:{width:`100%`,background:l?`#ff375f`:`linear-gradient(135deg, #60b0ff 0%, #bf5af2 100%)`,color:l?`#fff`:`#000`},children:l?`❌ Remove Corrective Lens`:`👓 Add Corrective Lens`})}),l&&(0,a.jsxs)(`div`,{children:[(0,a.jsxs)(`label`,{style:{fontSize:`11.5px`,textTransform:`uppercase`,color:`rgba(255,255,255,0.5)`,fontWeight:700,display:`flex`,justifyContent:`space-between`},children:[(0,a.jsx)(`span`,{children:`Lens Power (P):`}),(0,a.jsxs)(`span`,{style:{color:e===`myopia`?`#60b0ff`:`#bf5af2`,fontWeight:`bold`},children:[s.toFixed(1),` D`]})]}),(0,a.jsx)(`input`,{type:`range`,min:e===`myopia`?-6:.5,max:e===`myopia`?-.5:6,step:`0.5`,value:s,onChange:e=>c(parseFloat(e.target.value)),style:{width:`100%`,marginTop:`6px`,accentColor:e===`myopia`?`#60b0ff`:`#bf5af2`}})]}),(0,a.jsxs)(`div`,{className:`meter-card`,style:{display:`flex`,flexDirection:`column`,gap:`6px`},children:[(0,a.jsxs)(`div`,{style:{display:`flex`,justifyContent:`space-between`},children:[(0,a.jsx)(`span`,{style:{color:`rgba(255,255,255,0.5)`},children:`Focus Distance:`}),(0,a.jsxs)(`span`,{style:{fontFamily:`monospace`,fontWeight:`bold`},children:[((m-90)*.013157894736842105).toFixed(2),` cm`]})]}),(0,a.jsxs)(`div`,{style:{display:`flex`,justifyContent:`space-between`},children:[(0,a.jsx)(`span`,{style:{color:`rgba(255,255,255,0.5)`},children:`Retina Distance:`}),(0,a.jsxs)(`span`,{style:{fontFamily:`monospace`,fontWeight:`bold`},children:[((n-90)*(2.5/190)).toFixed(2),` cm`]})]})]})]}),(0,a.jsx)(`div`,{style:{background:g?`rgba(92,232,122,0.06)`:`rgba(255,55,95,0.05)`,border:`1px solid ${g?`rgba(92,232,122,0.2)`:`rgba(255,55,95,0.2)`}`,padding:`12px`,borderRadius:`8px`,fontSize:`12px`,lineHeight:1.45},children:g?(0,a.jsxs)(`span`,{children:[`🟢 `,(0,a.jsx)(`strong`,{children:`Focal Match!`}),` The corrective lens converges/diverges rays so the combined power matches the eyeball shape. Focus falls exactly on the retina.`]}):(0,a.jsxs)(`span`,{children:[`🔴 `,(0,a.jsx)(`strong`,{children:`Out of Focus!`}),` The light rays converge `,m>n?`behind`:`in front of`,` the retina, resulting in a blurred image. Adjust eyeball or lens power.`]})})]})]})]})};export{o as EyeDefectsSandbox,o as default};