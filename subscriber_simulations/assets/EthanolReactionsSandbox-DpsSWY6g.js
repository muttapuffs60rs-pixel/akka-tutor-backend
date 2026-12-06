import{n as e}from"./rolldown-runtime-Bh1tDfsg.js";import{i as t,r as n}from"./index-stB6R4tz.js";import{t as r}from"./ScienceModel-Dy4Nt9LC.js";import{t as i}from"./useApparatusSample-DkmoeQ-8.js";var a=e(t(),1),o=n(),s=({onComplete:e})=>{let[t,n]=(0,a.useState)(`sodium`),[s,c]=(0,a.useState)(`lab`),[l,u]=(0,a.useState)(`idle`),[d,f]=(0,a.useState)(!1),[p,m]=(0,a.useState)(!1),[h,g]=(0,a.useState)(``),[_,v]=(0,a.useState)(!1),[y,b]=(0,a.useState)(0),[x,S]=(0,a.useState)({}),[C,w]=(0,a.useState)(!1),[T,E]=(0,a.useState)(0),D=(0,a.useRef)(0),O=(0,a.useRef)(0),k=(0,a.useRef)(Date.now()),A=(0,a.useRef)([]),j=(0,a.useRef)(1),M=(0,a.useRef)([]),N=(0,a.useRef)(null),P=(0,a.useRef)(null),F=(0,a.useRef)(null),I=(0,a.useRef)(null),L=(0,a.useRef)(null),R=(0,a.useRef)(`No reaction yet. Start the experiment.`),z=i(l===`heating`||l===`reacting`,()=>t===`sodium`?1-(N.current?.w??10)/10:D.current),B={sodium:[{symbol:`⚠️`,label:`Reactive Metal`,desc:`Sodium reacts vigorously with moisture.`},{symbol:`🔥`,label:`Flammable Gas`,desc:`Hydrogen gas is highly flammable.`}],oxidation:[{symbol:`⚠️`,label:`Strong Oxidizer`,desc:`Potassium dichromate is a strong oxidant.`},{symbol:`🔥`,label:`Heating Hazard`,desc:`Spirit burner heating required.`}],esterification:[{symbol:`🧤`,label:`Corrosive Acid`,desc:`Concentrated sulfuric acid is highly corrosive.`},{symbol:`🔥`,label:`Flammable Alcohol`,desc:`Ethanol is highly inflammable; heat in water bath only.`}]},V={sodium:{reagent:`Sodium metal`,catalyst:`None`,heat:`No heat required`,observation:`Sodium floats, effervescence occurs, hydrogen evolved.`},oxidation:{reagent:`Acidified Potassium Dichromate`,catalyst:`Dilute H₂SO₄`,heat:`Moderate heating required`,observation:`Orange solution turns green (chromium ions).`},esterification:{reagent:`Ethanoic acid + Ethanol`,catalyst:`Conc. H₂SO₄`,heat:`Indirect heating in water bath`,observation:`Sweet, fruity odor (ethyl ethanoate ester).`}},H={sodium:{reactant:`Alcohol (─OH)`,product:`Sodium Ethoxide (─ONa)`},oxidation:{reactant:`Alcohol (─OH)`,product:`Ethanal (─CHO) → Ethanoic Acid (─COOH)`},esterification:{reactant:`Alcohol (─OH) + Carboxyl (─COOH)`,product:`Ester (─COO─)`}};(0,a.useEffect)(()=>{K()},[t]),(0,a.useEffect)(()=>{let e=P.current;if(!e)return;let n=e.getContext(`2d`);if(!n)return;let r=0,i=[],a=()=>{O.current++,n.clearRect(0,0,e.width,e.height);let o=O.current,s=D.current;if(n.strokeStyle=`rgba(255, 255, 255, 0.08)`,n.lineWidth=6,n.beginPath(),n.moveTo(100,240),n.lineTo(400,240),n.moveTo(140,100),n.lineTo(140,240),n.stroke(),l===`heating`&&(t===`oxidation`||t===`esterification`)&&(r=15+Math.sin(o*.3)*3,n.fillStyle=`#ff3b30`,n.beginPath(),n.ellipse(250,215,8,r,0,0,Math.PI*2),n.fill(),n.fillStyle=`#ffcc00`,n.beginPath(),n.ellipse(250,215,4,r*.6,0,0,Math.PI*2),n.fill(),D.current=Math.min(1,D.current+.003),D.current>=1&&u(`completed`)),(t===`oxidation`||t===`esterification`)&&(n.fillStyle=`rgba(255, 255, 255, 0.15)`,n.beginPath(),n.arc(250,235,20,Math.PI,0),n.fill(),n.fillStyle=`#7f8c8d`,n.fillRect(247,215,6,10)),t===`sodium`){if(n.fillStyle=`rgba(255, 255, 255, 0.12)`,n.beginPath(),n.roundRect(224.5,140,51,68,[0,0,25,25]),n.fill(),d){N.current||={x:235,y:140,w:10,h:10,vx:.2,vy:0};let e=N.current;l===`reacting`&&(e.x+=e.vx,(e.x<=227.5||e.x>=262.5)&&(e.vx*=-1),e.w=Math.max(0,e.w-.015),e.h=Math.max(0,e.h-.015),o%5==0&&e.w>0&&M.current.push({x:e.x+e.w/2+(Math.random()-.5)*5,y:e.y+10,vy:Math.random()*.8+.4,radius:Math.random()*3+1,opacity:.8}),e.w<=0&&u(`completed`)),e.w>0&&(n.fillStyle=`#bdc3c7`,n.strokeStyle=`#7f8c8d`,n.lineWidth=1,n.fillRect(e.x,e.y,e.w,e.h),n.strokeRect(e.x,e.y,e.w,e.h))}n.strokeStyle=`rgba(255,255,255,0.2)`,n.lineWidth=3,n.beginPath(),n.roundRect(250-55/2,60,55,150,[0,0,27,27]),n.stroke(),p&&(n.strokeStyle=`#8e44ad`,n.lineWidth=4,n.beginPath(),n.moveTo(280,30),n.lineTo(250,55),n.stroke(),n.fillStyle=`#e67e22`,n.beginPath(),n.arc(250,55,8,0,Math.PI*2),n.fill(),n.fillStyle=`rgba(255, 235, 59, 0.9)`,n.beginPath(),n.arc(225,30,20,0,Math.PI*2),n.fill(),n.fillStyle=`#000`,n.font=`bold 10px sans-serif`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(`POP!`,225,30))}else t===`oxidation`?(n.fillStyle=`hsla(${25+s*95}, ${90-s*40}%, ${45-s*10}%, ${l===`idle`?.12:.6})`,n.beginPath(),n.roundRect(224.5,140,51,68,[0,0,25,25]),n.fill(),l===`heating`&&o%12==0&&M.current.push({x:250-55/2+Math.random()*45+5,y:200,vy:Math.random()*.5+.3,radius:Math.random()*2+1,opacity:.6}),n.strokeStyle=`rgba(255,255,255,0.2)`,n.lineWidth=3,n.beginPath(),n.roundRect(250-55/2,60,55,150,[0,0,27,27]),n.stroke()):t===`esterification`&&(n.fillStyle=`rgba(0, 196, 255, 0.15)`,n.fillRect(203,150,94,58),n.strokeStyle=`rgba(255, 255, 255, 0.2)`,n.lineWidth=3,n.strokeRect(250-100/2,110,100,100),n.fillStyle=`rgba(255, 255, 255, 0.15)`,n.beginPath(),n.roundRect(232,120,36,58,[0,0,20,20]),n.fill(),n.strokeStyle=`rgba(255,255,255,0.25)`,n.lineWidth=2.5,n.beginPath(),n.roundRect(250-40/2,50,40,130,[0,0,20,20]),n.stroke(),l===`completed`&&o%20==0&&i.push({x:250+(Math.random()-.5)*15,y:40,r:10,alpha:.7}),i.forEach((e,t)=>{e.y-=.6,e.r+=.15,e.alpha-=.005,n.fillStyle=`rgba(255, 255, 255, ${e.alpha})`,n.beginPath(),n.arc(e.x,e.y,e.r,0,Math.PI*2),n.fill(),e.alpha<=0&&i.splice(t,1)}),l===`completed`&&(n.fillStyle=`rgba(155, 89, 182, 0.2)`,n.strokeStyle=`#9b59b6`,n.lineWidth=1.5,n.beginPath(),n.roundRect(290,20,190,50,10),n.fill(),n.stroke(),n.fillStyle=`#fff`,n.font=`10px sans-serif`,n.textAlign=`left`,n.fillText(`🍇 Fruity ester aroma detected!`,300,40),n.fillStyle=`rgba(255,255,255,0.6)`,n.font=`8px sans-serif`,n.fillText(`Many esters have pleasant fruity odors.`,300,55)));M.current.forEach((e,t)=>{e.y-=e.vy,n.fillStyle=`rgba(255, 255, 255, ${e.opacity})`,n.beginPath(),n.arc(e.x,e.y,e.radius,0,Math.PI*2),n.fill(),e.y<140&&M.current.splice(t,1)}),n.fillStyle=`rgba(255,255,255,0.65)`,n.font=`12px Inter, sans-serif`,n.textAlign=`center`;let c=`Ethanol`;t===`sodium`&&(c=`Ethanol + Sodium`),t===`oxidation`&&(c=`Ethanol + K₂Cr₂O₇`),t===`esterification`&&(c=`Water Bath (Ethanol + Acid)`),n.fillText(c,250,22),I.current=requestAnimationFrame(a)};return a(),()=>{I.current&&cancelAnimationFrame(I.current)}},[l,t,d,p]),(0,a.useEffect)(()=>{let e=F.current;if(!e)return;let n=e.getContext(`2d`);if(!n)return;A.current=[],j.current=1;let r=e.width,i=e.height;(()=>{if(t===`sodium`){for(let e=0;e<2;e++){let t=100+e*110,n=j.current++,r=j.current++,i=j.current++,a=j.current++;A.current.push({id:n,x:100,y:t,vx:.1,vy:0,radius:14,type:`C`},{id:r,x:160,y:t,vx:.1,vy:0,radius:14,type:`C`},{id:i,x:220,y:t,vx:.1,vy:0,radius:12,type:`O`},{id:a,x:270,y:t-10,vx:.1,vy:0,radius:6,type:`H`,attachedTo:i})}if(d)for(let e=0;e<2;e++)A.current.push({id:j.current++,x:350,y:80+e*140,vx:(Math.random()-.5)*1.5,vy:(Math.random()-.5)*1.5,radius:13,type:`Na`})}else if(t===`oxidation`){let e=j.current++,t=j.current++,n=j.current++,i=j.current++;if(A.current.push({id:e,x:120,y:150,vx:0,vy:0,radius:14,type:`C`},{id:t,x:190,y:150,vx:0,vy:0,radius:14,type:`C`},{id:n,x:260,y:150,vx:0,vy:0,radius:12,type:`O`},{id:i,x:310,y:140,vx:0,vy:0,radius:6,type:`H`,attachedTo:n}),l===`heating`||l===`completed`){let e=l===`completed`?0:2;for(let t=0;t<e;t++)A.current.push({id:j.current++,x:Math.random()*(r-150)+120,y:Math.random()*80+30,vx:(Math.random()-.5)*1.8,vy:(Math.random()-.5)*1.8,radius:12,type:`O`})}}else if(t===`esterification`){let e=j.current++,t=j.current++,n=j.current++,r=j.current++,i=j.current++,a=j.current++,o=j.current++,s=j.current++,c=j.current++;A.current.push({id:e,x:80,y:110,vx:.1,vy:0,radius:14,type:`C`},{id:t,x:140,y:110,vx:.1,vy:0,radius:14,type:`C`},{id:n,x:200,y:110,vx:.1,vy:0,radius:12,type:`O`},{id:r,x:245,y:100,vx:.1,vy:0,radius:6,type:`H`,attachedTo:n},{id:i,x:380,y:190,vx:-.1,vy:0,radius:14,type:`C`},{id:a,x:320,y:190,vx:-.1,vy:0,radius:14,type:`C`},{id:o,x:320,y:245,vx:-.1,vy:0,radius:12,type:`O`,attachedTo:a},{id:s,x:260,y:190,vx:-.1,vy:0,radius:12,type:`O`},{id:c,x:220,y:210,vx:-.1,vy:0,radius:6,type:`H`,attachedTo:s})}})();let a=0,o=0,s=!1,c=()=>{if(n.clearRect(0,0,r,i),n.strokeStyle=`rgba(255, 255, 255, 0.05)`,n.strokeRect(5,5,r-10,i-10),A.current.forEach(e=>{if(e.attachedTo===void 0)e.x+=e.vx,e.y+=e.vy,(e.x-e.radius<5||e.x+e.radius>r-5)&&(e.vx*=-1),(e.y-e.radius<5||e.y+e.radius>i-5)&&(e.vy*=-1);else{let t=A.current.find(t=>t.id===e.attachedTo);if(t){if(e.type===`H`){let n=t.x+35,r=t.y-12;e.x+=(n-e.x)*.1,e.y+=(r-e.y)*.1}else if(e.type===`O`&&e.attachedTo===t.id){let n=t.x,r=t.y+40;e.x+=(n-e.x)*.1,e.y+=(r-e.y)*.1}}}}),t===`sodium`&&l===`reacting`&&a<2){let e=A.current.filter(e=>e.type===`Na`&&e.attachedTo===void 0),t=A.current.filter(e=>e.type===`H`&&e.attachedTo!==void 0);e.forEach(e=>{t.forEach(t=>{if(Math.sqrt((e.x-t.x)**2+(e.y-t.y)**2)<35&&t.attachedTo!==void 0){let n=t.attachedTo,r=A.current.find(e=>e.id===n);r&&(t.attachedTo=void 0,t.vx=(Math.random()-.5)*1.5,t.vy=(Math.random()-.5)*1.5,e.attachedTo=r.id,e.vx=0,e.vy=0,e.x=r.x+35,e.y=r.y+12,a++)}})});let n=A.current.filter(e=>e.type===`H`&&e.attachedTo===void 0);if(n.length>=2){let e=n[0],t=n[1];t.attachedTo=e.id,e.vx=.5,e.vy=-.5}}if(t===`oxidation`&&l===`heating`){let e=A.current.filter(e=>e.type===`O`&&e.attachedTo===void 0),t=A.current.filter(e=>e.type===`C`)[1];t&&e.length>0&&e.forEach(e=>{if(Math.sqrt((e.x-t.x)**2+(e.y-t.y)**2)<60)if(o===0){let t=A.current.find(e=>e.type===`H`&&e.attachedTo!==void 0);t&&(t.attachedTo=void 0),o=1,A.current=A.current.filter(t=>t.id!==e.id)}else o===1&&(e.attachedTo=t.id,e.vx=0,e.vy=0,e.x=t.x,e.y=t.y-40,o=2)})}if(t===`esterification`&&l===`heating`&&!s){let e=A.current.filter(e=>e.type===`C`),t=e[1],n=e[3],r=A.current.find(e=>e.type===`O`&&e.attachedTo===void 0&&e.x<220),i=A.current.find(e=>e.type===`O`&&e.attachedTo===void 0&&e.x>220&&e.y<210);if(t&&n&&r&&i&&Math.sqrt((r.x-n.x)**2+(r.y-n.y)**2)<75){let e=A.current.find(e=>e.type===`H`&&e.attachedTo===r.id),a=A.current.find(e=>e.type===`H`&&e.attachedTo===i.id);e&&a&&(i.type=`H2O`,i.radius=11,i.vx=(Math.random()-.5)*1.5,i.vy=-1.2,A.current=A.current.filter(t=>t.id!==a.id&&t.id!==e.id),r.x=(t.x+n.x)/2,r.y=(t.y+n.y)/2,t.vx=0,n.vx=0,t.vy=0,n.vy=0,s=!0)}}let e=A.current.filter(e=>e.type===`C`);if(n.strokeStyle=`#fff`,n.lineWidth=3,t===`sodium`){e.length>=4&&(n.beginPath(),n.moveTo(e[0].x,e[0].y),n.lineTo(e[1].x,e[1].y),n.moveTo(e[2].x,e[2].y),n.lineTo(e[3].x,e[3].y),n.stroke());let t=A.current.filter(e=>e.type===`O`);n.strokeStyle=`rgba(255,255,255,0.7)`,n.beginPath(),e[1]&&t[0]&&(n.moveTo(e[1].x,e[1].y),n.lineTo(t[0].x,t[0].y)),e[3]&&t[1]&&(n.moveTo(e[3].x,e[3].y),n.lineTo(t[1].x,t[1].y)),n.stroke()}else if(t===`oxidation`){e.length>=2&&(n.beginPath(),n.moveTo(e[0].x,e[0].y),n.lineTo(e[1].x,e[1].y),n.stroke());let t=A.current.find(e=>e.type===`O`&&e.attachedTo===void 0);n.beginPath(),e[1]&&t&&(n.moveTo(e[1].x,e[1].y),n.lineTo(t.x,t.y)),n.stroke();let r=A.current.find(e=>e.type===`O`&&e.attachedTo!==void 0);r&&e[1]&&(n.strokeStyle=`#00c4ff`,n.lineWidth=4.5,n.beginPath(),n.moveTo(e[1].x-4,e[1].y),n.lineTo(r.x-4,r.y),n.moveTo(e[1].x+4,e[1].y),n.lineTo(r.x+4,r.y),n.stroke())}else if(t===`esterification`){e.length>=4&&(n.beginPath(),n.moveTo(e[0].x,e[0].y),n.lineTo(e[1].x,e[1].y),n.moveTo(e[2].x,e[2].y),n.lineTo(e[3].x,e[3].y),n.stroke());let t=A.current.find(e=>e.type===`O`&&e.attachedTo!==void 0);t&&e[3]&&(n.strokeStyle=`#00c4ff`,n.lineWidth=4.5,n.beginPath(),n.moveTo(e[3].x-4,e[3].y),n.lineTo(t.x-4,t.y),n.moveTo(e[3].x+4,e[3].y),n.lineTo(t.x+4,t.y),n.stroke());let r=A.current.find(e=>e.type===`O`&&e.x<220);n.strokeStyle=`rgba(255,255,255,0.7)`,n.lineWidth=3,n.beginPath(),e[1]&&r&&(n.moveTo(e[1].x,e[1].y),n.lineTo(r.x,r.y)),e[3]&&r&&s&&(n.moveTo(e[3].x,e[3].y),n.lineTo(r.x,r.y));let i=A.current.find(e=>e.type===`O`&&e.x>220&&e.y<210);e[3]&&i&&(n.moveTo(e[3].x,e[3].y),n.lineTo(i.x,i.y)),n.stroke()}A.current.forEach(e=>{if(e.type===`H2O`){n.fillStyle=`#9b59b6`,n.beginPath(),n.arc(e.x,e.y,e.radius,0,Math.PI*2),n.fill(),n.fillStyle=`#fff`,n.font=`8px sans-serif`,n.fillText(`H₂O`,e.x,e.y);return}n.fillStyle=e.type===`C`?`#2c3e50`:e.type===`H`?`#95a5a6`:e.type===`O`?`#e74c3c`:`#f1c40f`,n.beginPath(),n.arc(e.x,e.y,e.radius,0,Math.PI*2),n.fill(),n.strokeStyle=`rgba(255,255,255,0.1)`,n.stroke(),n.fillStyle=`#fff`,n.font=e.type===`H`?`8px sans-serif`:`10px Inter, sans-serif`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(e.type,e.x,e.y)}),L.current=requestAnimationFrame(c)};return c(),()=>{L.current&&cancelAnimationFrame(L.current)}},[l,t,d]);let U=()=>{t===`sodium`?(f(!0),u(`reacting`)):u(`reactants-added`)},W=()=>{l===`reactants-added`&&(u(`heating`),D.current=0)},G=()=>{l!==`completed`&&l!==`reacting`||(m(!0),g(`Hydrogen gas pop test: POSITIVE splint pops!`),setTimeout(()=>{m(!1)},2e3))},K=()=>{u(`idle`),f(!1),m(!1),g(``),D.current=0,M.current=[],N.current=null,R.current=`No reaction yet. Start the experiment.`},q=[{id:1,question:`Which gas is evolved when a piece of sodium metal is dropped into ethanol?`,options:[`Oxygen gas`,`Hydrogen gas`,`Carbon dioxide gas`,`Ethene gas`],correct:1,explanation:`Displacement of the hydroxyl hydrogen of ethanol by sodium metal produces sodium ethoxide and hydrogen gas, which can be confirmed by a pop test.`},{id:2,question:`Why does the orange color of potassium dichromate change to green during reaction with ethanol?`,options:[`Potassium dichromate evaporates.`,`Chromate is reduced to green chromium (Cr³⁺) ions as ethanol is oxidized.`,`Potassium dichromate turns into a salt crystal.`,`Esterification changes the pH scale.`],correct:1,explanation:`Acidified potassium dichromate is an oxidizing agent. As it oxidizes ethanol to ethanoic acid, orange chromate ions are reduced to green chromium ions.`},{id:3,question:`In the esterification reaction, what is the role of concentrated sulfuric acid (H₂SO₄)?`,options:[`It acts as a solvent only.`,`It acts as a reactant forming a sulfate ester.`,`It acts as a catalyst and dehydrating agent to remove water.`,`It oxidizes ethanol to acetaldehyde.`],correct:2,explanation:`Concentrated sulfuric acid acts as both a catalyst to speed up esterification and a dehydrating agent to absorb water, shifting equilibrium toward the sweet ester.`}],J=e=>{C||S(t=>({...t,[y]:e}))};return(0,o.jsxs)(`div`,{style:{width:`100%`,minWidth:0,color:`#fff`,fontFamily:`Inter, sans-serif`},children:[(0,o.jsx)(r,{kind:`ethanolstation`,asset:`ethanol-reaction-station`,title:`Ethanol reaction apparatus · 3D`,description:`Choose a reaction and add its reagents. The sodium sample, bubbles, oxidation colour and water bath follow the experiment. Reaction time is compressed; molecular mechanisms remain below.`,state:{reaction:t,phase:l,progress:l===`completed`?1:z}}),(0,o.jsx)(`style`,{children:`
        .glass-panel {
          background: rgba(19, 25, 36, 0.7);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 16px;
          padding: 20px;
          margin-bottom: 16px;
        }
        .header-tabs {
          display: flex;
          gap: 10px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          padding-bottom: 10px;
          margin-bottom: 16px;
        }
        .tab-btn {
          background: transparent;
          border: none;
          color: rgba(255,255,255,0.6);
          font-weight: 600;
          font-size: 13px;
          padding: 6px 12px;
          cursor: pointer;
          border-radius: 8px;
          transition: all 0.2s ease;
        }
        .tab-btn.active {
          color: #00c4ff;
          background: rgba(0, 196, 255, 0.1);
        }
        .experiment-selector {
          display: flex;
          gap: 8px;
          margin-bottom: 16px;
        }
        .experiment-btn {
          flex: 1;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 10px;
          padding: 12px 8px;
          color: #fff;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
          text-align: center;
        }
        .experiment-btn.active {
          border-color: #00c4ff;
          background: rgba(0, 196, 255, 0.15);
          box-shadow: 0 0 10px rgba(0, 196, 255, 0.2);
        }
        .action-btn {
          background: #007aff;
          border: none;
          color: #fff;
          font-weight: 700;
          padding: 10px 20px;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.2s ease;
          box-shadow: 0 4px 10px rgba(0, 122, 255, 0.3);
        }
        .action-btn:hover:not(:disabled) {
          background: #0062cc;
        }
        .action-btn:disabled {
          opacity: 0.4;
          cursor: not-allowed;
          box-shadow: none;
        }
        .btn-heat {
          background: #e74c3c;
          box-shadow: 0 4px 10px rgba(231, 76, 60, 0.3);
        }
        .btn-heat:hover:not(:disabled) {
          background: #c0392b;
        }
        .btn-pop {
          background: #f1c40f;
          color: #000;
          box-shadow: 0 4px 10px rgba(241, 196, 15, 0.3);
        }
        .btn-pop:hover:not(:disabled) {
          background: #d4ac0d;
        }
        .btn-pulse {
          animation: pulse 1.5s infinite;
        }
        @keyframes pulse {
          0% { transform: scale(1); }
          50% { transform: scale(1.03); }
          100% { transform: scale(1); }
        }
        .safety-badge {
          display: flex;
          align-items: center;
          gap: 6px;
          background: rgba(231, 76, 60, 0.1);
          border: 1px solid rgba(231, 76, 60, 0.2);
          border-radius: 6px;
          padding: 6px 10px;
          font-size: 11px;
        }
        .tracker-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px;
          margin-top: 10px;
        }
        .tracker-card {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 8px;
          padding: 8px 12px;
          font-size: 12px;
        }
        .notebook-line {
          border-bottom: 1px dashed rgba(255, 255, 255, 0.1);
          padding: 6px 0;
          font-size: 12.5px;
        }
        .notebook-label {
          color: rgba(255, 255, 255, 0.45);
          font-size: 10px;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .summary-table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 10px;
          font-size: 12px;
        }
        .summary-table th, .summary-table td {
          border: 1px solid rgba(255,255,255,0.08);
          padding: 6px 8px;
          text-align: left;
        }
        .summary-table th {
          background: rgba(255,255,255,0.03);
          color: rgba(255,255,255,0.6);
        }
        .option-btn {
          width: 100%;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 8px;
          padding: 10px 14px;
          color: #fff;
          text-align: left;
          cursor: pointer;
          transition: all 0.2s ease;
          margin-bottom: 6px;
          font-size: 13px;
        }
        .option-btn:hover {
          background: rgba(255,255,255,0.07);
        }
        .option-btn.selected {
          border-color: #007aff;
          background: rgba(0, 122, 255, 0.1);
        }
      
 .lay > *, .layout-grid > *, .responsive-grid > * { min-width:0; }
 @media(max-width:800px){.lay,.layout-grid,.responsive-grid{grid-template-columns:minmax(0,1fr);} }
`}),(0,o.jsx)(`div`,{style:{display:`flex`,flexWrap:`wrap`,justifyContent:`space-between`,alignItems:`center`,marginBottom:16},children:(0,o.jsx)(`h2`,{style:{fontSize:22,fontWeight:800,margin:0,background:`linear-gradient(120deg, #fff, #00c4ff)`,WebkitBackgroundClip:`text`,WebkitTextFillColor:`transparent`},children:`⚗️ Ethanol Reactions Laboratory`})}),(0,o.jsxs)(`div`,{className:`experiment-selector`,children:[(0,o.jsx)(`button`,{className:`experiment-btn ${t===`sodium`?`active`:``}`,onClick:()=>n(`sodium`),children:`🧪 1. Sodium Reaction`}),(0,o.jsx)(`button`,{className:`experiment-btn ${t===`oxidation`?`active`:``}`,onClick:()=>n(`oxidation`),children:`🍊 2. Dichromate Oxidation`}),(0,o.jsx)(`button`,{className:`experiment-btn ${t===`esterification`?`active`:``}`,onClick:()=>n(`esterification`),children:`🍇 3. Esterification`})]}),(0,o.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`1fr 340px`,gap:16},children:[(0,o.jsxs)(`div`,{children:[(0,o.jsxs)(`div`,{className:`header-tabs`,children:[(0,o.jsx)(`button`,{className:`tab-btn ${s===`lab`?`active`:``}`,onClick:()=>c(`lab`),children:`🧪 Laboratory View`}),(0,o.jsx)(`button`,{className:`tab-btn ${s===`particle`?`active`:``}`,onClick:()=>c(`particle`),children:`⚛️ Particle View`}),(0,o.jsx)(`button`,{className:`tab-btn ${s===`equation`?`active`:``}`,onClick:()=>c(`equation`),children:`📝 Equation View`})]}),(0,o.jsxs)(`div`,{className:`glass-panel`,style:{height:320,display:`flex`,flexWrap:`wrap`,justifyContent:`center`,alignItems:`center`,padding:0,overflow:`hidden`,position:`relative`},children:[(0,o.jsx)(`canvas`,{ref:P,width:500,height:300,style:{display:s===`lab`?`block`:`none`,width:`100%`,height:`100%`}}),(0,o.jsx)(`canvas`,{ref:F,width:500,height:300,style:{display:s===`particle`?`block`:`none`,width:`100%`,height:`100%`}}),s===`equation`&&(0,o.jsxs)(`div`,{style:{width:`100%`,height:`100%`,padding:20,display:`flex`,flexDirection:`column`,justifyContent:`center`},children:[(0,o.jsx)(`h3`,{style:{margin:`0 0 10px 0`,fontSize:15,color:`#00c4ff`},children:`Chemical Equation`}),t===`sodium`&&(0,o.jsxs)(`div`,{children:[(0,o.jsx)(`p`,{style:{fontSize:13,color:`rgba(255,255,255,0.7)`,marginBottom:12},children:`Sodium metal reacts with the hydroxyl group of ethanol, replacing the hydrogen atom to form sodium ethoxide and hydrogen gas.`}),(0,o.jsxs)(`div`,{style:{background:`rgba(0,0,0,0.3)`,border:`1px solid rgba(255,255,255,0.06)`,borderRadius:10,padding:14,textAlign:`center`,fontFamily:`monospace`,fontSize:14},children:[`2C₂H₅OH + 2Na ──> `,(0,o.jsx)(`span`,{style:{color:`#2ecc71`},children:`2C₂H₅ONa + H₂ ↑`})]})]}),t===`oxidation`&&(0,o.jsxs)(`div`,{children:[(0,o.jsx)(`p`,{style:{fontSize:13,color:`rgba(255,255,255,0.7)`,marginBottom:8},children:`Ethanol is oxidized stepwise using acidified potassium dichromate. First to ethanal (acetaldehyde), then further oxidized to ethanoic acid.`}),(0,o.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:6,background:`rgba(0,0,0,0.3)`,padding:12,borderRadius:10,border:`1px solid rgba(255,255,255,0.05)`},children:[(0,o.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`1fr 50px 1fr`,alignItems:`center`},children:[(0,o.jsx)(`div`,{style:{textAlign:`center`,fontSize:12,fontFamily:`monospace`},children:`CH₃CH₂OH [Ethanol]`}),(0,o.jsx)(`div`,{style:{textAlign:`center`,fontSize:12},children:`─[O]─>`}),(0,o.jsx)(`div`,{style:{textAlign:`center`,fontSize:12,fontFamily:`monospace`},children:`CH₃CHO [Ethanal] + H₂O`})]}),(0,o.jsx)(`hr`,{style:{border:`none`,borderTop:`1px solid rgba(255,255,255,0.05)`}}),(0,o.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`1fr 50px 1fr`,alignItems:`center`},children:[(0,o.jsx)(`div`,{style:{textAlign:`center`,fontSize:12,fontFamily:`monospace`},children:`CH₃CHO [Ethanal]`}),(0,o.jsx)(`div`,{style:{textAlign:`center`,fontSize:12},children:`─[O]─>`}),(0,o.jsx)(`div`,{style:{textAlign:`center`,fontSize:12,fontFamily:`monospace`,color:`#2ecc71`},children:`CH₃COOH [Ethanoic Acid]`})]})]})]}),t===`esterification`&&(0,o.jsxs)(`div`,{children:[(0,o.jsx)(`p`,{style:{fontSize:13,color:`rgba(255,255,255,0.7)`,marginBottom:8},children:`Esterification is a condensation reaction. Ethanol reacts with ethanoic acid in the presence of concentrated H₂SO₄, splitting out water to form ethyl ethanoate.`}),(0,o.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:6,background:`rgba(0,0,0,0.3)`,padding:12,borderRadius:10,border:`1px solid rgba(255,255,255,0.05)`},children:(0,o.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`1fr 30px 1fr 30px 1fr`,alignItems:`center`,textAlign:`center`,fontFamily:`monospace`,fontSize:12},children:[(0,o.jsxs)(`div`,{children:[(0,o.jsx)(`div`,{children:`CH₃COOH`}),(0,o.jsx)(`div`,{style:{fontSize:8,color:`rgba(255,255,255,0.4)`},children:`Ethanoic Acid`})]}),(0,o.jsx)(`div`,{children:`+`}),(0,o.jsxs)(`div`,{children:[(0,o.jsx)(`div`,{children:`C₂H₅OH`}),(0,o.jsx)(`div`,{style:{fontSize:8,color:`rgba(255,255,255,0.4)`},children:`Ethanol`})]}),(0,o.jsx)(`div`,{children:`──>`}),(0,o.jsxs)(`div`,{children:[(0,o.jsx)(`div`,{style:{color:`#2ecc71`},children:`CH₃COOC₂H₅`}),(0,o.jsx)(`div`,{style:{fontSize:8,color:`rgba(255,255,255,0.4)`},children:`Ethyl Ethanoate`})]})]})})]})]})]}),(0,o.jsxs)(`div`,{className:`glass-panel`,style:{display:`flex`,flexDirection:`column`,gap:12},children:[(0,o.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,justifyContent:`space-between`,alignItems:`center`},children:[(0,o.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:8},children:[(0,o.jsx)(`button`,{className:`action-btn`,onClick:U,disabled:l!==`idle`,children:`➕ Add Reagents`}),(t===`oxidation`||t===`esterification`)&&(0,o.jsx)(`button`,{className:`action-btn btn-heat btn-pulse`,onClick:W,disabled:l!==`reactants-added`,children:`🔥 Start Heating`}),t===`sodium`&&(0,o.jsx)(`button`,{className:`action-btn btn-pop`,onClick:G,disabled:l!==`completed`&&l!==`reacting`,children:`💥 Pop Test`}),(0,o.jsx)(`button`,{className:`experiment-btn`,style:{padding:`8px 16px`},onClick:K,children:`🔄 Reset Lab`})]}),h&&(0,o.jsx)(`div`,{style:{fontSize:12,color:`#f1c40f`,fontWeight:`bold`},children:h})]}),(0,o.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`1fr 1fr`,gap:12,borderTop:`1px solid rgba(255,255,255,0.06)`,paddingTop:12},children:[(0,o.jsxs)(`div`,{children:[(0,o.jsx)(`span`,{className:`notebook-label`,children:`Safety Alerts & Signs`}),(0,o.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:6,marginTop:6},children:B[t].map((e,t)=>(0,o.jsxs)(`div`,{className:`safety-badge`,children:[(0,o.jsx)(`span`,{children:e.symbol}),(0,o.jsxs)(`div`,{children:[(0,o.jsxs)(`strong`,{children:[e.label,`: `]}),(0,o.jsx)(`span`,{style:{color:`rgba(255,255,255,0.6)`,fontSize:10},children:e.desc})]})]},t))})]}),(0,o.jsxs)(`div`,{children:[(0,o.jsx)(`span`,{className:`notebook-label`,children:`Functional Group Tracker`}),(0,o.jsxs)(`div`,{className:`tracker-grid`,children:[(0,o.jsxs)(`div`,{className:`tracker-card`,children:[(0,o.jsx)(`div`,{style:{color:`rgba(255,255,255,0.4)`,fontSize:9},children:`REACTANT`}),(0,o.jsx)(`strong`,{children:H[t].reactant})]}),(0,o.jsxs)(`div`,{className:`tracker-card`,children:[(0,o.jsx)(`div`,{style:{color:`rgba(255,255,255,0.4)`,fontSize:9},children:`PRODUCT`}),(0,o.jsx)(`strong`,{style:{color:`#00c4ff`},children:H[t].product})]})]})]})]})]})]}),(0,o.jsx)(`div`,{children:_?(0,o.jsxs)(`div`,{className:`glass-panel`,style:{height:`calc(100% - 20px)`,display:`flex`,flexDirection:`column`},children:[(0,o.jsx)(`h3`,{style:{margin:`0 0 10px 0`,fontSize:14,borderBottom:`1px solid rgba(255,255,255,0.08)`,paddingBottom:8},children:`⚡ Review Quiz`}),C?(0,o.jsxs)(`div`,{style:{flex:1,display:`flex`,flexDirection:`column`,justifyContent:`space-between`},children:[(0,o.jsxs)(`div`,{children:[(0,o.jsx)(`h4`,{style:{margin:`0 0 6px 0`,color:`#2ecc71`},children:`Quiz Complete!`}),(0,o.jsxs)(`p`,{style:{fontSize:12,color:`rgba(255,255,255,0.7)`,margin:`0 0 12px 0`},children:[`Mistakes made: `,(0,o.jsx)(`strong`,{children:T}),`.`]}),(0,o.jsx)(`span`,{className:`notebook-label`,children:`Laboratory Comparison table`}),(0,o.jsxs)(`table`,{className:`summary-table`,children:[(0,o.jsx)(`thead`,{children:(0,o.jsxs)(`tr`,{children:[(0,o.jsx)(`th`,{children:`Reaction`}),(0,o.jsx)(`th`,{children:`Conditions`}),(0,o.jsx)(`th`,{children:`Inference`})]})}),(0,o.jsxs)(`tbody`,{children:[(0,o.jsxs)(`tr`,{children:[(0,o.jsx)(`td`,{children:`Sodium`}),(0,o.jsx)(`td`,{children:`No heat`}),(0,o.jsx)(`td`,{children:`H₂ gas evolved`})]}),(0,o.jsxs)(`tr`,{children:[(0,o.jsx)(`td`,{children:`Oxidation`}),(0,o.jsx)(`td`,{children:`Orange Dichromate + Heat`}),(0,o.jsx)(`td`,{children:`Ethanoic acid (Green)`})]}),(0,o.jsxs)(`tr`,{children:[(0,o.jsx)(`td`,{children:`Esterification`}),(0,o.jsx)(`td`,{children:`Acid + Water bath`}),(0,o.jsx)(`td`,{children:`Fruity Ester formed`})]})]})]})]}),(0,o.jsx)(`button`,{className:`action-btn`,style:{width:`100%`,marginTop:12},onClick:()=>{let t=Math.round((Date.now()-k.current)/1e3),n=Math.max(50,100-T*15);e?.({score:n,mistakes:T,durationSeconds:t})},children:`🏆 Complete Lab`})]}):(0,o.jsxs)(`div`,{style:{flex:1,display:`flex`,flexDirection:`column`},children:[(0,o.jsxs)(`span`,{className:`notebook-label`,style:{marginBottom:4},children:[`Question `,y+1,` of `,q.length]}),(0,o.jsx)(`div`,{style:{fontSize:13,fontWeight:600,marginBottom:12,lineHeight:1.4},children:q[y].question}),(0,o.jsx)(`div`,{style:{flex:1},children:q[y].options.map((e,t)=>(0,o.jsx)(`button`,{className:`option-btn ${x[y]===t?`selected`:``}`,onClick:()=>J(t),children:e},t))}),(0,o.jsx)(`button`,{className:`action-btn`,style:{width:`100%`,marginTop:10},onClick:()=>{x[y]!==q[y].correct&&E(e=>e+1),y+1<q.length?b(y+1):w(!0)},disabled:x[y]===void 0,children:y+1<q.length?`Next Question`:`Submit Quiz`})]})]}):(0,o.jsxs)(`div`,{className:`glass-panel`,style:{height:`calc(100% - 20px)`,display:`flex`,flexDirection:`column`},children:[(0,o.jsx)(`h3`,{style:{margin:`0 0 10px 0`,fontSize:14,borderBottom:`1px solid rgba(255,255,255,0.08)`,paddingBottom:8},children:`📓 Laboratory Record`}),(0,o.jsxs)(`div`,{style:{flex:1,display:`flex`,flexDirection:`column`,gap:8},children:[(0,o.jsxs)(`div`,{className:`notebook-line`,children:[(0,o.jsx)(`div`,{className:`notebook-label`,children:`Aim`}),(0,o.jsxs)(`strong`,{children:[`Study the chemical reactions of ethanol (`,t.toUpperCase(),`).`]})]}),(0,o.jsxs)(`div`,{className:`notebook-line`,children:[(0,o.jsx)(`div`,{className:`notebook-label`,children:`Reaction Conditions`}),(0,o.jsxs)(`div`,{style:{fontSize:11,color:`rgba(255,255,255,0.7)`,marginTop:4},children:[(0,o.jsxs)(`div`,{children:[`• `,(0,o.jsx)(`strong`,{children:`Reagents:`}),` `,V[t].reagent]}),(0,o.jsxs)(`div`,{children:[`• `,(0,o.jsx)(`strong`,{children:`Catalyst:`}),` `,V[t].catalyst]}),(0,o.jsxs)(`div`,{children:[`• `,(0,o.jsx)(`strong`,{children:`Heat:`}),` `,V[t].heat]})]})]}),(0,o.jsxs)(`div`,{className:`notebook-line`,children:[(0,o.jsx)(`div`,{className:`notebook-label`,children:`Procedure Log`}),(0,o.jsxs)(`div`,{style:{paddingLeft:6,marginTop:4,color:`rgba(255,255,255,0.7)`,fontSize:11.5},children:[(0,o.jsx)(`div`,{children:`• Setup ethanol solution in vial.`}),l!==`idle`&&(0,o.jsxs)(`div`,{children:[`• Added `,V[t].reagent,`.`]}),l===`heating`&&(0,o.jsx)(`div`,{children:`• Spirit burner lit. Water bath heating...`}),l===`completed`&&(0,o.jsx)(`div`,{children:`• Reaction complete. Record observations.`})]})]}),(0,o.jsxs)(`div`,{className:`notebook-line`,children:[(0,o.jsx)(`div`,{className:`notebook-label`,children:`Observation`}),(0,o.jsx)(`div`,{style:{color:`#e67e22`,fontWeight:600},children:l===`idle`?`Awaiting reagents.`:l===`reactants-added`?`Reagents added, awaiting heat.`:l===`heating`||l===`reacting`?t===`sodium`?`Vigorous bubbling and sodium shrinking...`:`Heating active, bubbles form...`:t===`sodium`?`Sodium disappeared, effervescence complete.`:t===`oxidation`?`Orange solution turned deep chrome green.`:`Colorless liquid heated in water bath; sweet fruity vapors evolved.`})]}),(0,o.jsxs)(`div`,{className:`notebook-line`,children:[(0,o.jsx)(`div`,{className:`notebook-label`,children:`Inference`}),(0,o.jsx)(`div`,{style:{color:`#2ecc71`,fontWeight:600},children:l===`completed`?t===`sodium`?`Ethanol hydroxyl H replaced by Na, forming hydrogen.`:t===`oxidation`?`Ethanol oxidized to Ethanal intermediate, then Ethanoic Acid.`:`Ethanol + Ethanoic acid condensed to form Ethyl Ethanoate.`:`Awaiting compilation...`})]}),l===`completed`&&(0,o.jsxs)(`div`,{style:{background:`rgba(0,196,255,0.04)`,border:`1px solid rgba(0,196,255,0.12)`,padding:8,borderRadius:8,fontSize:11,lineHeight:1.35},children:[t===`sodium`&&(0,o.jsx)(`span`,{children:`* The displaced Hydrogen originates solely from the hydroxyl (─OH) group.`}),t===`oxidation`&&(0,o.jsx)(`span`,{children:`* Dichromate reduction acts as a chemical breathalyzer test.`}),t===`esterification`&&(0,o.jsx)(`span`,{children:`* Esterification water removal shifts equilibrium to sweet esters.`})]})]}),l===`completed`&&(0,o.jsx)(`button`,{className:`action-btn btn-pulse`,style:{width:`100%`,marginTop:14},onClick:()=>v(!0),children:`✍️ Start Review Quiz`})]})})]})]})};export{s as EthanolReactionsSandbox,s as default};