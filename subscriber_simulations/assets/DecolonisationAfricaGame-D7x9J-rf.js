import{n as e}from"./rolldown-runtime-Bh1tDfsg.js";import{i as t,r as n}from"./index-stB6R4tz.js";var r=e(t(),1),i=n(),a=[{id:`gold_rush`,name:`1886: Discover Gold in Transvaal`,description:`Gold is discovered. British miners (Uitlanders) flood the region.`,impact:{tension:20,gold:100,immigration:80,tax:0,rights:0},unlockedAtTension:0},{id:`heavy_tax`,name:`Tax the Uitlanders`,description:`The Boers heavily tax the foreign miners to maintain control and profit.`,impact:{tension:30,gold:-20,immigration:0,tax:80,rights:0},unlockedAtTension:20},{id:`deny_rights`,name:`Deny Political Rights`,description:`Boers refuse to grant voting rights to the growing Uitlander population.`,impact:{tension:30,gold:0,immigration:0,tax:0,rights:-100},unlockedAtTension:40},{id:`british_threat`,name:`British Imperial Threat`,description:`Fearing loss of supremacy, the British mass troops near the borders.`,impact:{tension:20,gold:0,immigration:-10,tax:0,rights:0},unlockedAtTension:70}],o=()=>{let[e,t]=(0,r.useState)(0),[n,o]=(0,r.useState)(0),[s,c]=(0,r.useState)(0),[l,u]=(0,r.useState)(0),[d,f]=(0,r.useState)(100),[p,m]=(0,r.useState)([]),[h,g]=(0,r.useState)(!1);(0,r.useEffect)(()=>{e>=100&&!h&&setTimeout(()=>g(!0),1e3)},[e,h]);let _=e=>{p.includes(e.id)||h||(m(t=>[...t,e.id]),t(t=>Math.min(100,t+e.impact.tension)),o(t=>Math.min(100,t+e.impact.gold)),c(t=>Math.min(100,t+e.impact.immigration)),u(t=>Math.min(100,t+e.impact.tax)),f(t=>Math.max(0,t+e.impact.rights)))},v=(e,t,n,r=!1)=>{let a=r?100-t:t;return(0,i.jsxs)(`div`,{style:{marginBottom:15},children:[(0,i.jsx)(`style`,{children:`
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
  `}),(0,i.jsxs)(`div`,{style:{display:`flex`,justifyContent:`space-between`,marginBottom:5,fontSize:13,fontWeight:`bold`,color:n},children:[(0,i.jsx)(`span`,{children:e}),(0,i.jsxs)(`span`,{children:[a,`%`]})]}),(0,i.jsx)(`div`,{style:{width:`100%`,height:8,background:`rgba(255,255,255,0.1)`,borderRadius:4,overflow:`hidden`},children:(0,i.jsx)(`div`,{style:{width:`${a}%`,height:`100%`,background:n,transition:`width 0.5s ease`}})})]})};return(0,i.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:20,maxWidth:900,margin:`0 auto`,paddingTop:20},children:[(0,i.jsxs)(`div`,{className:`glass-card`,style:{padding:20},children:[(0,i.jsx)(`h3`,{style:{fontSize:18,marginBottom:8},children:`⛏️ Competition for Resources and Empire (South Africa)`}),(0,i.jsx)(`p`,{style:{color:`var(--text-secondary)`,fontSize:14},children:`Observe how the discovery of resources led to migration, political strife, and ultimately, war between European powers in Africa. Note: Indigenous Africans were largely excluded from political power by both sides during this conflict.`})]}),(0,i.jsxs)(`div`,{style:{display:`flex`,gap:20,flexWrap:`wrap`},children:[(0,i.jsxs)(`div`,{className:`glass-card`,style:{flex:`1 1 300px`,padding:20,background:`#0f172a`},children:[(0,i.jsx)(`h4`,{style:{margin:`0 0 20px 0`,color:`#fff`},children:`Regional Dynamics`}),v(`Political Tension`,e,`#e74c3c`),(0,i.jsx)(`div`,{style:{margin:`20px 0`,borderTop:`1px solid rgba(255,255,255,0.1)`}}),v(`Gold Discovered`,n,`#f1c40f`),v(`Uitlander Immigration`,s,`#3498db`),v(`Taxation Burden`,l,`#e67e22`),v(`Uitlander Political Rights`,d,`#9b59b6`)]}),(0,i.jsx)(`div`,{style:{flex:`2 1 400px`,display:`flex`,flexDirection:`column`,gap:15},children:a.map(t=>{let n=e>=t.unlockedAtTension,r=p.includes(t.id);return(0,i.jsxs)(`button`,{onClick:()=>_(t),disabled:!n||r||h,style:{padding:15,borderRadius:12,border:`2px solid ${r?`#2ecc71`:n?`rgba(255,255,255,0.2)`:`rgba(255,255,255,0.05)`}`,background:r?`rgba(46, 204, 113, 0.1)`:`var(--bg-panel)`,color:n?`#fff`:`rgba(255,255,255,0.3)`,cursor:n&&!r&&!h?`pointer`:`not-allowed`,textAlign:`left`,transition:`all 0.2s ease`,position:`relative`,overflow:`hidden`},children:[!n&&(0,i.jsxs)(`div`,{style:{position:`absolute`,right:15,top:`50%`,transform:`translateY(-50%)`,fontSize:12,color:`var(--text-muted)`},children:[`Requires Tension: `,t.unlockedAtTension,`%`]}),r&&(0,i.jsx)(`div`,{style:{position:`absolute`,right:15,top:`50%`,transform:`translateY(-50%)`,color:`#2ecc71`,fontWeight:`bold`},children:`✓`}),(0,i.jsx)(`div`,{style:{fontWeight:`bold`,marginBottom:5,color:r?`#2ecc71`:n?`#fff`:`rgba(255,255,255,0.3)`},children:t.name}),(0,i.jsx)(`div`,{style:{fontSize:13,color:n?`var(--text-secondary)`:`rgba(255,255,255,0.2)`},children:t.description})]},t.id)})})]}),h&&(0,i.jsxs)(`div`,{className:`glass-card`,style:{padding:25,border:`2px solid #e74c3c`,background:`rgba(231, 76, 60, 0.1)`,animation:`fadeIn 1s ease`},children:[(0,i.jsxs)(`h3`,{style:{color:`#e74c3c`,margin:`0 0 10px 0`,display:`flex`,alignItems:`center`,gap:10},children:[(0,i.jsx)(`span`,{style:{fontSize:24},children:`⚔️`}),` 1899-1902: The Boer War`]}),(0,i.jsxs)(`div`,{style:{padding:15,background:`rgba(0,0,0,0.3)`,borderRadius:8},children:[(0,i.jsx)(`h4`,{style:{color:`#e74c3c`,margin:`0 0 5px 0`},children:`Historical Note`}),(0,i.jsx)(`p`,{style:{color:`#e2e8f0`,fontSize:14,margin:0,lineHeight:1.6},children:`Gold discoveries intensified imperial competition in South Africa and contributed to the Boer Wars between 1899 and 1902. Fearing an attack from the British, the Boers armed themselves and struck first. After three years of conflict, the British Empire prevailed, cementing their supremacy in South Africa.`})]})]})]})};export{o as DecolonisationAfricaGame};