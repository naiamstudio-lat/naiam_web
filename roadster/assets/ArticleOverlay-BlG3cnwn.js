import{F as e,M as t,_ as n,c as r,h as i,i as a,n as o,v as s}from"./main-CHQBrm4i.js";import{r as c}from"./nozzle-B9CEi9il.js";import{c as l,d as u,f as d,g as f,i as p,l as m,n as h,o as g,s as _}from"./tires-DGVYzi1p.js";var v=e(t(),1);function y(e,t){let n=t.targetSpeed??26.8224,r=t.dt??1/1e3,i=t.maxTime??10,{env:a}=e,o=t.thrust?u(e,`rear`):void 0,s=e.tankFull?{...e.tankFull}:null,p=s?.mass??0,m=t.fans?f(e.suction,e.suction.residualGap,1,a.airDensity,a.ambientPressure)*e.suction.floorArea:0,g=0,_=0,v=0,y=0,b=!1,x=[],S=0;for(;_<n&&g<i;){let n=e.dryMass+(s?.mass??0),i=n*a.gravity+m,u=h(e.mu,i),f=l(e,_),p=Math.min(f,u);S===0&&(b=u<f);let C=0;if(o&&s&&e.tank){let t=c(o.geometry,e.gas,s.pressure,s.temperature,a.ambientPressure),n=o.nozzles.length;C=t.thrust*n*o.maxDuty;let i=t.massFlow*n*o.maxDuty;s=d(s,e.tank,i,r)}let w=.5*a.airDensity*e.dragArea*_*_,T=e.rollingResistance*i,E=(p+C-w-T)/n;_+=E*r,v+=_*r,g+=r,y=Math.max(y,E/a.gravity),t.traceEvery&&S%t.traceEvery===0&&x.push({t:g,v:_,x:v,accelG:E/a.gravity,thrust:C,tireForce:p,tireLimit:u,tankPressure:s?.pressure??0}),S++}let C=_>=n?g:1/0;return{time:C,distance:v,peakG:y,averageG:Number.isFinite(C)?n/C/a.gravity:0,airUsed:p-(s?.mass??0),gripLimitedAtLaunch:b,trace:x}}var b=null;function x(e){return 288.15/.0065*(1-(e/n.ambientPressure.value)**(1/5.25588))}function S(){if(b)return b;let e=_(`air`),t=c(m().rear,e,p.pressure,p.temperature,p.ambientPressure),r=c(m().down,e,p.pressure,p.temperature,p.ambientPressure),i=n.gravityEarth.value,a=n.vehicleMass.value*i,o=n.invertedDownforce.value*i,s=g(`rocket`),l=y(g(`performance`),{fans:!1,thrust:!1});return b={suctionPercent:{value:o/n.floorArea.value/n.ambientPressure.value*100,unit:`%`,digits:0,note:`4,700 kgf ÷ 4 m² floor, as a share of sea-level pressure`},exitMach:{value:t.exitMach,unit:``,digits:1,note:`Exit Mach number of the rear nozzle at full pressure`},exhaustVelocity:{value:t.effectiveVelocity,unit:`m/s`,digits:0,note:`Effective exhaust velocity F/ṁ at full pressure`},hoverThrust:{value:a/1e3,unit:`kN`,digits:0,note:`Weight of the default 2,350 kg car`},hoverFlow:{value:a/r.thrust*r.massFlow,unit:`kg/s`,digits:0,note:`Air the lift nozzles use to hover at full tank pressure`},fullThrustSeconds:{value:(s.tankFull?.mass??0)/(t.massFlow*n.rearNozzleCount.value),unit:`s`,digits:1,note:`250 kg ÷ rear mass flow at full pressure`},tiresOnly060:{value:l.time,unit:`s`,digits:1,note:`0–60 mph on tires alone in our launch model`},downforceKN:{value:o/1e3,unit:`kN`,digits:0,note:`4,700 kgf × standard gravity`},ceilingLoadKN:{value:(o-a)/1e3,unit:`kN`,digits:0,note:`Suction minus the weight of a 2,350 kg car`},idealGasMass:{value:p.pressure*(n.airVolumeTotal.value/1e3)/(e.R*p.temperature),unit:`kg`,digits:0,note:`p·V/(R·T) for 600 L at 5,500 psi and 20 °C, ignoring compressibility`},hillAltitude:{value:x(n.ambientPressure.value-o/n.floorArea.value),unit:`m`,digits:0,note:`Altitude in the standard atmosphere where pressure is 11.5 kPa below sea level`}},b}var C=`#3e6ae1`,w=`#d4372a`,T=`#171a20`,E=`#8e8e8e`,D=e=>e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`),O={under:`under `,over:`over `,about:`about `};function k(e){if(typeof e.value==`string`)return e.value;let t=e.value.toLocaleString(`en-US`,{maximumFractionDigits:3}),n=e.unit?e.unit===`×`||e.unit===`°`?e.unit:`\u00a0${e.unit}`:``;return`${e.qualifier?O[e.qualifier]:``}${t}${n}`}function A(e,t){let n=S()[e];return`${n.value.toLocaleString(`en-US`,{minimumFractionDigits:t??n.digits,maximumFractionDigits:t??n.digits})}${n.unit?n.unit===`%`?`%`:`\u00a0${n.unit}`:``}`}var j=class{list=[];cite(e){let t=n[e];if(!t.source)return``;let r=this.list.findIndex(e=>e.url===t.source.url);return r<0&&(this.list.push(t.source),r=this.list.length-1),`<sup><a href="#src-${r+1}" aria-label="Source ${r+1}">${r+1}</a></sup>`}spec(e){let t=n[e];return`${D(k(t))}${t.status===`reported`?this.cite(e):``}`}};function M(e=1,t=``){return`<g transform="scale(${e})">
<path d="M-22 -3 L-22 -8 Q-20 -11 -14 -12 L-6 -16 Q2 -19 10 -15 L18 -11 Q22 -10 23 -6 L23 -3 Z" fill="${T}"/>
<path d="M-5 -15 Q2 -18 9 -14.5 L4 -12 L-5 -12 Z" fill="#5c5e62"/>
<circle cx="-13" cy="-2.5" r="3" fill="${T}" stroke="#fff" stroke-width="1"/>
<circle cx="14" cy="-2.5" r="3" fill="${T}" stroke="#fff" stroke-width="1"/>
${t}</g>`}function N(){let e=r.radius*8.2,t=250-e,n=r.arc,a=[];for(let r=0;r<=80;r++){let i=r/80*n;a.push(`${(380+e*Math.sin(i)).toFixed(1)},${(t+e*Math.cos(i)).toFixed(1)}`)}let o=[];for(let e=0;e<=10;e++)o.push({t:e/10*1,x:140+e/10*240,y:250,a:0,sy:1});for(let r=1;r<=26;r++){let i=r/26*n;o.push({t:1+r/26*2.6,x:380+e*Math.sin(i),y:t+e*Math.cos(i),a:-i*180/Math.PI,sy:1})}let s=o[o.length-1],c=(18+Math.sqrt(324+460*(250-s.y)))/230;for(let e=1;e<=24;e++){let t=e/24*c,n=e/24,r=Math.min(1,Math.max(0,(n-.15)/.45));o.push({t:3.6+t*1.2,x:s.x+-45*t,y:Math.min(250,s.y+-18*t+115*t*t*(n>.75?.85:1)),a:-170-10*r,sy:Math.cos(r*Math.PI)})}let l=o[o.length-1],u=l.t;o.push({...l,y:250,t:u+.2}),o.push({...l,y:250,t:8.4}),o.push({...l,y:250,t:9});let d=e=>(e/9*100).toFixed(2),f=o.map(e=>`${d(e.t)}%{transform:translate(${e.x.toFixed(1)}px,${e.y.toFixed(1)}px) rotate(${e.a.toFixed(1)}deg) scaleY(${e.sy.toFixed(3)})}`).join(``),p=(e,t)=>`0%,${d(e-.05)}%{opacity:0}${d(e)}%,${d(t)}%{opacity:1}${d(t+.05)}%,100%{opacity:0}`,m=[0,1,2,3,4].map(e=>`<circle class="puff p${e}" cx="${(l.x-26+e*13).toFixed(1)}" cy="244" r="16" fill="#e9ecef"/>`).join(``),h=`
.demo .car{animation:demo-car 9s linear infinite}
@keyframes demo-car{${f}}
.demo .jets{opacity:0;animation:demo-jets 9s linear infinite}
@keyframes demo-jets{${p(u-.55,u+.1)}}
.demo .puff{opacity:0;transform-box:fill-box;transform-origin:center;animation:demo-puff 9s ease-out infinite}
@keyframes demo-puff{0%,${d(u-.4)}%{opacity:0;transform:scale(.2)}${d(u)}%{opacity:.9;transform:scale(1)}${d(u+1.8)}%{opacity:0;transform:scale(1.8)}100%{opacity:0}}
${[1,2,3,4].map(e=>`.demo .p${e}{animation-delay:${(e*.06).toFixed(2)}s}`).join(``)}
@media (prefers-reduced-motion: reduce){.demo .car,.demo .jets,.demo .puff{animation:none}.demo .car{transform:translate(310px,250px)}}`,g=`<g class="jets" stroke="${C}" stroke-width="2.5" stroke-linecap="round"><path d="M-13 1 L-15 12 M14 1 L16 12"/></g>`;return`<figure class="demo">
<style>${h}</style>
<svg viewBox="0 0 640 290" role="img" aria-labelledby="demo-t">
<title id="demo-t">Animation: the car drives up the curled ramp, hangs upside down, drops off the end, rolls half a turn and lands on a cushion of air</title>
<line x1="20" y1="250" x2="620" y2="250" stroke="${E}" stroke-width="1.5"/>
<polyline points="${a.join(` `)}" fill="none" stroke="#c4c6c9" stroke-width="7" stroke-linejoin="round"/>
<polyline points="${a.join(` `)}" fill="none" stroke="${w}" stroke-width="1" transform="translate(0 0)"/>
${m}
<g class="car">${M(1,g)}</g>
</svg>
<figcaption>The jump on a loop. The ramp follows the reported 170° and about ${Math.round(i(r))}&nbsp;m; its circular shape is our estimate.</figcaption>
</figure>`}function P(){return`<figure>
<svg viewBox="0 0 640 250" role="img" aria-labelledby="suc-t">
<title id="suc-t">Side cut-away: fans pump air out from under the sealed floor, so outside air pushes the car down</title>
${[110,170,230,290,350,410,470,530].map(e=>`<path d="M${e} 18 v30 m-5 -8 l5 8 l5 -8" fill="none" stroke="${C}" stroke-width="2"/>`).join(``)}
<text x="320" y="14" text-anchor="middle" fill="${C}">outside air pushes on the whole car</text>
<path d="M70 165 Q86 120 170 112 L300 96 Q365 66 438 84 L560 112 Q586 120 588 165 Z" fill="#f2f2f2" stroke="${T}" stroke-width="2"/>
<rect x="100" y="165" width="460" height="9" fill="${T}"/>
<line x1="102" y1="174" x2="102" y2="199" stroke="${w}" stroke-width="4"/>
<line x1="558" y1="174" x2="558" y2="199" stroke="${w}" stroke-width="4"/>
<line x1="30" y1="200" x2="610" y2="200" stroke="${E}" stroke-width="2"/>
${[170,260,350,440].map(e=>`<path d="M${e} 196 v-12 m-4 5 l4 -5 l4 5" fill="none" stroke="${C}" stroke-width="1.5" opacity=".6"/>`).join(``)}
<g fill="none" stroke="${T}" stroke-width="2"><circle cx="250" cy="170" r="11"/><circle cx="410" cy="170" r="11"/></g>
<path d="M250 158 q30 -30 70 -36 M410 158 q30 -30 70 -36" fill="none" stroke="${C}" stroke-width="2" stroke-dasharray="4 4"/>
<text x="250" y="228" text-anchor="middle">fan</text><text x="410" y="228" text-anchor="middle">fan</text>
<text x="102" y="228" text-anchor="middle" fill="${w}">skirt</text><text x="558" y="228" text-anchor="middle" fill="${w}">skirt</text>
<text x="330" y="246" text-anchor="middle" fill="${E}">under the floor: slightly lower pressure</text>
</svg>
<figcaption>Side view. The fans keep the pressure under the floor slightly low, even when the car is standing still.</figcaption>
</figure>`}function F(){let e=(e,t,n)=>`<circle cx="${e}" cy="${t}" r="7" fill="${n}"/>`;return`<figure>
<svg viewBox="0 0 640 300" role="img" aria-labelledby="lay-t">
<title id="lay-t">Top view: two air tanks, four rear nozzles, four lift nozzles underneath and two turning nozzles at the nose</title>
<path d="M120 150 C120 95 160 78 230 74 L470 70 C540 70 580 100 590 150 C580 200 540 230 470 230 L230 226 C160 222 120 205 120 150 Z" fill="#f2f2f2" stroke="${T}" stroke-width="2"/>
<path d="M300 92 L440 90 C470 104 470 196 440 210 L300 208 C285 190 285 110 300 92 Z" fill="#dcdcdc"/>
<circle cx="250" cy="150" r="34" fill="#fff" stroke="${T}" stroke-width="2"/>
<text x="250" y="154" text-anchor="middle">tank 1</text>
<rect x="320" y="166" width="96" height="40" rx="20" fill="#fff" stroke="${T}" stroke-width="2"/>
<text x="368" y="190" text-anchor="middle">tank 2</text>
${[110,135,165,190].map(t=>e(118,t,w)).join(``)}
<path d="M70 150 h28 m-8 -6 l8 6 l-8 6" fill="none" stroke="${w}" stroke-width="2" transform="translate(-60 0) scale(1)"/>
<text x="30" y="125" fill="${w}">4 rear</text><text x="30" y="141" fill="${w}">thrusters</text>
${[[170,92],[170,208],[540,92],[540,208]].map(([e,t])=>`<circle cx="${e}" cy="${t}" r="9" fill="none" stroke="${C}" stroke-width="3"/>`).join(``)}
<text x="540" y="60" text-anchor="middle" fill="${C}">lift nozzles (4, underneath)</text>
${e(578,120,w)}${e(578,180,w)}
<path d="M592 120 h26 M592 180 h26" stroke="${w}" stroke-width="2"/>
<text x="604" y="262" text-anchor="end" fill="${w}">2 turning nozzles</text>
<text x="350" y="290" text-anchor="middle" fill="${E}">front →</text>
</svg>
<figcaption>Rocket version from above. Tank 1 sits behind the seats and tank 2 takes the passenger's place. The nozzle layout follows MotorTrend's analysis of the reveal.</figcaption>
</figure>`}function I(){let e=e=>`M40 ${150-70*e} L160 ${150-70*e} C230 ${150-70*e} 240 ${150-16*e} 280 ${150-16*e} C330 ${150-16*e} 420 ${150-46*e} 520 ${150-58*e}`,t=[.3,.55,.85,1.25,1.8,2.4].map((e,t)=>`<path d="M${70+t*82} 150 h${(e*34).toFixed(0)}" stroke="${C}" stroke-width="3" marker-end="url(#ah)"/>`).join(``);return`<figure>
<svg viewBox="0 0 640 250" role="img" aria-labelledby="noz-t">
<title id="noz-t">Nozzle: the air speeds up through a narrow throat and a widening bell</title>
<defs><marker id="ah" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="${C}"/></marker></defs>
<path d="${e(1)}" fill="none" stroke="${T}" stroke-width="3"/>
<path d="${e(-1)}" fill="none" stroke="${T}" stroke-width="3"/>
${t}
<line x1="280" y1="120" x2="280" y2="180" stroke="${E}" stroke-dasharray="4 4"/>
<text x="100" y="60" text-anchor="middle">from the tank</text>
<text x="280" y="106" text-anchor="middle">throat: speed of sound</text>
<text x="470" y="64" text-anchor="middle">bell: faster still</text>
<text x="590" y="154" text-anchor="middle" fill="${C}">jet</text>
<text x="320" y="236" text-anchor="middle" fill="${E}">arrow length ≈ air speed</text>
</svg>
<figcaption>Cross-section of a nozzle.</figcaption>
</figure>`}function L(){let e=(e,t,n)=>`<g transform="translate(${e*128} 0)"><rect x="4" y="4" width="120" height="120" rx="6" fill="#f4f4f4"/>${n}<text x="64" y="144" text-anchor="middle">${e+1}. ${t}</text></g>`,t=`<path d="M14 104 L60 104 A40 40 0 0 0 100 64 A40 40 0 0 0 66 26" fill="none" stroke="#c4c6c9" stroke-width="5"/>`;return`<figure>
<svg viewBox="0 0 640 150" role="img" aria-labelledby="steps-t">
<title id="steps-t">Five steps: up the wall, upside down, off the edge, the roll, the landing</title>
${e(0,`Up the wall`,`${t}<g transform="translate(96 74) rotate(-90)">${M(.8)}</g>`)}
${e(1,`Upside down`,`${t}<g transform="translate(70 28) rotate(-170)">${M(.8)}</g>`)}
${e(2,`Off the edge`,`${t}<g transform="translate(44 44) rotate(-175)">${M(.8)}</g><path d="M50 52 q-8 14 -10 28" fill="none" stroke="${E}" stroke-dasharray="3 3"/>`)}
${e(3,`The roll`,`<g transform="translate(64 70) rotate(-180) scale(1 0.2)">${M(.8)}</g><path d="M40 48 a26 26 0 1 1 0 44" fill="none" stroke="${C}" stroke-width="2"/>`)}
${e(4,`The landing`,`<line x1="10" y1="104" x2="118" y2="104" stroke="${E}"/><g transform="translate(64 92) scale(-1 1)">${M(.8)}</g><circle cx="44" cy="100" r="10" fill="#e3e5e8"/><circle cx="64" cy="102" r="12" fill="#e3e5e8"/><circle cx="86" cy="100" r="10" fill="#e3e5e8"/>`)}
</svg>
</figure>`}function R(e){let t=[[`Tires alone`,n.tireOnlyGrip.value,E,`tireOnlyGrip`],[`With the fans`,n.fanCorneringG.value,C,`fanCorneringG`],[`With thrusters (Rocket launch)`,n.rocketAccelG.value,w,`rocketAccelG`]],r=[...new Set(t.map(t=>e.cite(t[3])))].join(` `);return`<figure>
<svg viewBox="0 0 640 140" role="img" aria-labelledby="grip-t">
<title id="grip-t">How hard the car can push: tires alone about 1.26 g, with fans over 2 g, with thrusters about 4.6 g</title>
${t.map(([e,t,r,i],a)=>`<text x="0" y="${a*46+16}">${e}</text><rect x="0" y="${a*46+22}" width="${(t/5*600).toFixed(0)}" height="12" rx="2" fill="${r}"/><text x="${(t/5*600+8).toFixed(0)}" y="${a*46+33}" fill="${E}">${D(k(n[i]))}</text>`).join(``)}
</svg>
<figcaption>Maximum acceleration or cornering force.${r} The last figure is CellCog's arithmetic from the claimed 0–60 time.</figcaption>
</figure>`}function z(e={}){let t=new j,a=e=>t.spec(e),o=Math.round(i(r)),c=Math.round(n.thrusterPressure.value*6894.757/n.ambientPressure.value/5)*5,l=e=>Math.round(e*3.6/5)*5,u=l(s(r).entry),d=l(s(r).climb),f=[];return f.push(`<article class="article">`),e.backLink&&f.push(`<p class="back"><a href="${e.backLink}">← Back to the simulator</a></p>`),f.push(`<h1>How it works</h1>
<p class="lede">On ${a(`revealDate`)}, at SpaceX's test site in McGregor, Texas${t.cite(`revealVenue`)}, a Roadster drove up a ramp that curls over until the car is upside down. It hung there, dropped off the end, rolled over in mid-air and landed on its wheels. Fans under the floor suck it onto the road, and jets of compressed air push it.</p>
${N()}

<h2>Suction</h2>
<p>Under the floor are fans, and skirts that close the gap between the car and the road. The fans pump air out from under the car. With less air underneath, the air above pushes the car down harder than the air below pushes it up.</p>
<p>On the ramp, the car's downforce readout said ${a(`invertedDownforce`)}. Spread over a floor of ${D(k(n.floorArea))} (our estimate), that is only about ${A(`suctionPercent`)} less pressure under the car than around it, roughly the drop in air pressure between sea level and a hilltop ${Math.round(S().hillAltitude.value/100)/10}&nbsp;km up.</p>
<p>The push comes through the car's own floor, so it works on a wall or a ceiling as well as on a road. On the ramp it is about twice the car's weight, enough to hold the car there upside down. It also presses the tires harder onto the road, so they grip better.</p>
${P()}
${R(t)}

<h2>Air tanks</h2>
<p>Nothing burns. The car carries air, mostly nitrogen, squeezed into carbon-fibre tanks. The Rocket version has ${a(`airVolumeTotal`)} of tanks holding ${a(`airMass`)} of air at ${a(`thrusterPressure`)}, about ${c} times normal air pressure.</p>
<p>When a valve opens, the air rushes out through a nozzle and pushes the car the other way, like a balloon you let go of. The Rocket has ${a(`nozzleCount`)} nozzles: four at the back push it forward, four underneath lift it, and two at the nose turn it.</p>
${F()}

<h2>Nozzles</h2>
<p>Each nozzle narrows to a throat and then flares out like a bell. In the throat the air reaches the speed of sound, and in the bell it speeds up further, to about ${A(`exhaustVelocity`)} in our model. The four rear nozzles together push with ${a(`rearThrustTotal`)}. That force doesn't depend on tire grip, so it adds to whatever the tires can do.</p>
<p>The valves are either fully open or fully shut. For half power, a valve opens and shuts many times a second and stays open half of the time.</p>
${I()}

<h2>The jump</h2>
${L()}
<ol>
<li>The car reaches the ramp at about ${u}&nbsp;km/h and climbs at about ${d}&nbsp;km/h (the speeds our simulation uses). Suction and the curve press it onto the surface.</li>
<li>At the top, about ${o}&nbsp;m${t.cite(`rampHeight`)} up, it hangs upside down, held by the suction.</li>
<li>At the end of the ramp the skirts lose their seal. The suction is gone in a fraction of a second and the car drops.</li>
<li>The lift nozzles on one side fire and roll the car over. Half a turn takes about half a second.</li>
<li>Just before touchdown all four lift nozzles fire to brake the fall. The jets are cold enough to turn moisture in the air into the white cloud. The landing readout showed ${a(`landingG`)}.</li>
</ol>

<h2>Limits</h2>
<p>A full tank lasts ${a(`cellcogFullThrust`)} of full thrust; our model says ${A(`fullThrustSeconds`)}. That is enough air for a hop, not for flying around. Refilling from a nitrogen supply takes ${a(`refillHoursMin`)} to ${a(`refillHoursMax`)}; ${D(String(n.selfRefill.value))}${t.cite(`selfRefill`)}. The Rocket version is ${D(String(n.rocketAccess.value).toLowerCase().replace(`; `,` and `))}${t.cite(`rocketAccess`)}.</p>

<h2>Estimates</h2>
<p>Numbers with a small reference come from coverage of the reveal on ${D(String(n.revealDate.value))}. Some were never published: the car's weight, the floor area, the exact ramp shape and the strength of the lift nozzles. For those the simulator uses our own estimates. Outlets also disagree on some details, such as the nozzle layout. Every number and its status is listed in the project's <a href="https://github.com/eduardmur/tesla-roadster-simulator/blob/main/src/data/specs.ts">specs file</a>.</p>

<h2>Sources</h2>
<ol class="sources">
${t.list.map((e,t)=>`<li id="src-${t+1}"><a href="${D(e.url)}" rel="noopener">${D(e.title)}</a></li>`).join(`
`)}
</ol>
<p class="fine">Unofficial fan project. Not affiliated with, endorsed by, or connected to Tesla, Inc. or SpaceX. “Tesla” and “Roadster” are trademarks of Tesla, Inc., used here only to identify the subject. Facts as of 16 October 2026. Text CC BY 4.0, code MIT. <a href="https://github.com/eduardmur/tesla-roadster-simulator">Source on GitHub</a>.</p>
</article>`),f.join(`
`)}var B=o();function V(){let e=a(e=>e.set),t=(0,v.useMemo)(()=>z(),[]),n=(0,v.useRef)(null);return(0,v.useEffect)(()=>{n.current?.focus();let t=t=>{t.key===`Escape`&&e({articleOpen:!1})};return window.addEventListener(`keydown`,t),()=>window.removeEventListener(`keydown`,t)},[e]),(0,B.jsxs)(`div`,{className:`reader`,role:`dialog`,"aria-modal":`true`,"aria-label":`How it works`,children:[(0,B.jsx)(`button`,{ref:n,type:`button`,className:`reader-close`,onClick:()=>e({articleOpen:!1}),children:`Close`}),(0,B.jsx)(`div`,{dangerouslySetInnerHTML:{__html:t}})]})}export{V as default};