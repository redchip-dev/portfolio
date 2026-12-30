"use strict";
// Public, generalized examples. Edit this model to extend the four design perspectives.
const perspectives = {
  business:{index:"01 / BUSINESS",title:"업무 흐름의 구조화",question:"누가, 언제, 어떤 일을 처리해야 하는가?",nodes:["대상 발생","대상 확인","업무 검토","결과 처리"],insight:"업무의 시작과 종료, 담당 주체, 인계 조건을 먼저 정의합니다."},
  policy:{index:"02 / POLICY",title:"정책과 통제의 설계",question:"어떤 조건을 충족해야 다음 단계로 이동할 수 있는가?",nodes:["자격 확인","제한 검증","예외 판정","처리 결정"],insight:"정상 흐름뿐 아니라 보류, 제외, 재검토 조건과 책임 주체를 함께 정의합니다."},
  system:{index:"03 / SYSTEM",title:"시스템과 데이터의 연결",question:"어떤 정보가 어디에서 만들어지고 변경되는가?",nodes:["원천 정보","검증 데이터","처리 이력","결과 정보"],insight:"정보 생성·갱신 주체와 연계 기준을 명확히 하여 데이터 정합성을 검토합니다."},
  ux:{index:"04 / UX",title:"업무 맥락을 유지하는 경험",question:"사용자가 필요한 정보를 확인하고 다음 행동을 결정할 수 있는가?",nodes:["대상 조회","상세 확인","검토 조치","결과 확인"],insight:"필수 정보와 선택적 상세를 구분하고, 상태 변화와 후속 행동을 명확히 안내합니다."}
};
const viewButtons = [...document.querySelectorAll("[data-view]")];
function renderPerspective(key){
  const data=perspectives[key]; if(!data)return;
  viewButtons.forEach(button=>button.setAttribute("aria-pressed",String(button.dataset.view===key)));
  for(const [id,value] of Object.entries({mapIndex:data.index,mapTitle:data.title,mapQuestion:data.question,mapInsight:data.insight}))document.getElementById(id).textContent=value;
  document.getElementById("mapFlow").replaceChildren(...data.nodes.map((node,i)=>{
    const li=document.createElement("li"),num=document.createElement("span");num.textContent=String(i+1).padStart(2,"0");li.append(num,document.createTextNode(node));return li;
  }));
}
viewButtons.forEach(b=>b.addEventListener("click",()=>renderPerspective(b.dataset.view)));
const filters=[...document.querySelectorAll("[data-filter]")],decisions=[...document.querySelectorAll(".decision")];
function filterArchive(category){
  filters.forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.filter===category)));
  decisions.forEach(d=>{d.hidden=category!=="all"&&d.dataset.category!==category});
}
filters.forEach(b=>b.addEventListener("click",()=>filterArchive(b.dataset.filter)));
function openHash(){
  const id=location.hash.slice(1),target=document.getElementById(id);
  if(target?.matches("details")){
    if(target.matches(".decision")&&target.hidden)filterArchive("all");
    target.open=true;
  }
}
window.addEventListener("hashchange",openHash);
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener("click",()=>{const target=document.getElementById(a.hash.slice(1));if(target?.matches("details")){if(target.hidden)filterArchive("all");target.open=true;}}));
openHash();
const recommendations={
  "high-low":["공통 기능 활용","기존 기능 적합도가 높고 독립성이 낮다면 공통화를 우선 검토합니다. 변경 영향과 권한 기준은 별도로 확인합니다."],
  "high-high":["공통 기능 + 특화 영역","공통 기능은 활용하고 고유 정책과 데이터는 분리하는 확장 구조를 검토합니다. 연계 및 소유권을 명확히 합니다."],
  "low-low":["기존 기능 개선","업무 공통성이 높지만 현재 기능이 부족하다면 공통 기능의 개선을 검토합니다. 다른 업무에 미치는 영향을 확인합니다."],
  "low-high":["별도 구성 + 연계","기능 적합도가 낮고 독립성이 높다면 별도 구성의 타당성을 검토합니다. 공통 데이터 연계와 운영 비용을 비교합니다."]
};
function updateSimulation(){
  const fit=document.querySelector('input[name="fit"]:checked')?.value,unique=document.querySelector('input[name="unique"]:checked')?.value;
  const result=recommendations[fit+"-"+unique];if(!result)return;
  document.getElementById("simTitle").textContent=result[0];document.getElementById("simText").textContent=result[1];
}
document.querySelectorAll(".simulator input").forEach(i=>i.addEventListener("change",updateSimulation));
const navLinks=[...document.querySelectorAll(".header nav a")];
if("IntersectionObserver" in window){
  const sectionObserver=new IntersectionObserver(entries=>{
    for(const entry of entries){if(entry.isIntersecting){navLinks.forEach(a=>{if(a.hash==="#"+entry.target.id)a.setAttribute("aria-current","location");else a.removeAttribute("aria-current");});}}
  },{rootMargin:"-20% 0px -60% 0px"});
  document.querySelectorAll("#home,#thinking,#work,#lab,#about").forEach(s=>sectionObserver.observe(s));
}
// Original line artwork. Responsive canvas is decorative; all meaningful content is HTML.
const palette={oat:"#E1C7AD",pumpkin:"#D4853D",honey:"#F4B251",denim:"#8195A1",blue:"#3F4C5B",paper:"#F7F5F1"};
function setupCanvas(canvas,draw){
  const paint=()=>{const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;const dpr=Math.min(window.devicePixelRatio||1,2);canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);const ctx=canvas.getContext("2d");if(!ctx)return;ctx.scale(dpr*w/600,dpr*h/600);draw(ctx);};
  if("ResizeObserver" in window)new ResizeObserver(paint).observe(canvas);else window.addEventListener("resize",paint);
  paint();
}
function line(ctx,color,width,draw){ctx.beginPath();draw(ctx);ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();}
function circle(ctx,x,y,r,color){ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=color;ctx.fill();}
function heroArt(ctx){
  const bg=ctx.createLinearGradient(0,0,600,600);bg.addColorStop(0,"#f2e6d7");bg.addColorStop(.58,palette.oat);bg.addColorStop(1,"#c8b49f");ctx.fillStyle=bg;ctx.fillRect(0,0,600,600);
  ctx.fillStyle="#d9c6b2";ctx.fillRect(410,0,190,600);
  circle(ctx,407,235,140,palette.pumpkin);
  ctx.fillStyle="#ebe0d1";ctx.beginPath();ctx.moveTo(0,600);ctx.lineTo(0,285);ctx.bezierCurveTo(90,110,280,95,340,290);ctx.lineTo(340,600);ctx.closePath();ctx.fill();
  ctx.fillStyle=palette.blue;ctx.beginPath();ctx.moveTo(182,600);ctx.lineTo(182,368);ctx.bezierCurveTo(182,150,459,131,459,368);ctx.lineTo(459,600);ctx.closePath();ctx.fill();
  // Parallel contours: geometry resolves into one architectural aperture.
  for(let i=0;i<32;i++){
    const x=203+i*7.5,y=370-i*1.6;line(ctx,i===15?palette.honey:"rgba(225,199,173,.72)",i===15?2:0.85,c=>{c.moveTo(x,600);c.lineTo(x,y);c.bezierCurveTo(x,215-i*1.8,460-i*2,155+i*2.3,600,250+i*2.5);});
  }
  for(let i=0;i<22;i++)line(ctx,"rgba(63,76,91,.35)",.7,c=>{c.moveTo(0,320+i*12.5);c.quadraticCurveTo(105,145+i*12.5,182,360+i*8);});
  ctx.fillStyle="rgba(247,245,241,.25)";ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(125,0);ctx.lineTo(600,470);ctx.lineTo(600,570);ctx.closePath();ctx.fill();
  line(ctx,"rgba(63,76,91,.65)",1,c=>{c.moveTo(38,485);c.lineTo(125,485);c.lineTo(125,90);c.lineTo(328,90);});circle(ctx,125,90,4,palette.blue);
}
function layers(ctx){ctx.fillStyle=palette.blue;ctx.fillRect(0,0,600,600);for(let i=0;i<11;i++){const y=110+i*36;line(ctx,i===5?palette.honey:"rgba(225,199,173,.66)",i===5?2.2:1.1,c=>{c.moveTo(300,y-85);c.lineTo(545,y);c.lineTo(300,y+85);c.lineTo(55,y);c.closePath();c.moveTo(300,y-85);c.lineTo(300,y+85);c.moveTo(55,y);c.lineTo(545,y);});}circle(ctx,300,290,6,palette.honey);}
function branch(ctx){ctx.fillStyle=palette.oat;ctx.fillRect(0,0,600,600);circle(ctx,440,286,135,palette.pumpkin);for(let i=0;i<19;i++){const y=87+i*23;line(ctx,i===9?palette.blue:"rgba(63,76,91,.6)",i===9?3:1.1,c=>{c.moveTo(0,y);c.bezierCurveTo(155,y,195,300,300,300);c.bezierCurveTo(405,300,445,y,600,y);});}circle(ctx,300,300,8,palette.blue);}
function gridArt(ctx){ctx.fillStyle=palette.denim;ctx.fillRect(0,0,600,600);ctx.fillStyle=palette.paper;ctx.fillRect(165,80,285,430);for(let i=0;i<18;i++){const offset=i*11;line(ctx,i===8?palette.pumpkin:"rgba(63,76,91,.7)",i===8?3:1,c=>{c.rect(38+offset,55+offset,524-offset*2,490-offset*2);});}circle(ctx,300,300,38,palette.blue);circle(ctx,300,300,12,palette.honey);}
const hero=document.getElementById("heroArt");if(hero)setupCanvas(hero,heroArt);
const artworks={layers,branch,grid:gridArt};document.querySelectorAll("[data-art]").forEach(canvas=>{if(artworks[canvas.dataset.art])setupCanvas(canvas,artworks[canvas.dataset.art]);});
