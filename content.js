(function () {

 

  let pbarray = [];
  let pbtarray = [];
  let numoe = [];
  let pbwl = [];
  let setbet = [];

 

  const box = document.createElement("div");

  box.id = "road-overlay";

  box.innerHTML = `

   <div id="road-header">

  <span>OMEGA AI SUPREME Ai ฉลาด CR maxma</span>

  <div id="road-buttons">

    <button id="toggle-overlay">—</button>

    <button id="close-overlay">✕</button>

  </div>

</div>

    <div id="road-content">

  <div class="line">
    <span class="title">ROAD :</span>
    <span id="road-result"></span>
  </div>

  <div class="line">
    <span class="title">WL :</span>
    <span id="wl-result"></span>
  </div>

  <div class="line">
    <span class="title">NEXT :</span>
    <span id="next-bet">-</span>
  </div>

  <div class="line">
    <span class="title">CONF :</span>
    <span id="confidence">0%</span>
  </div>

  <div class="line">
    <span class="title">STATUS :</span>
    <span id="ai-status">WAIT</span>
  </div>

  <div class="line">
  <span class="title">PLAY STYLE :</span>
  <span id="play-style">-</span>
</div>



  <div class="line">
    <span class="title">ROAD TYPE :</span>
    <span id="road-type">-</span>
  </div>

</div>

`;

document.body.appendChild(box);

  

  const style = document.createElement("style");

  style.textContent = `

#road-overlay{
  position:fixed;
  top:100px;
  right:100px;
  width:440px;

  background:
  linear-gradient(
    180deg,
    rgba(15,20,35,.95),
    rgba(8,10,18,.92)
  );

  backdrop-filter:blur(22px);

  color:#fff;

  z-index:999999999;

  border-radius:24px;

  overflow:hidden;

  font-family:
  "Segoe UI",
  Arial,
  sans-serif;

  border:
  1px solid rgba(0,255,255,.18);

  box-shadow:
  0 0 30px rgba(0,255,255,.12),
  0 0 80px rgba(0,0,0,.75),
  inset 0 0 30px rgba(255,255,255,.03);

  user-select:none;

  animation:
  aiGlow 4s ease-in-out infinite;
}

@keyframes aiGlow{

  0%{
    box-shadow:
    0 0 20px rgba(0,255,255,.10),
    0 0 60px rgba(0,0,0,.7);
  }

  50%{
    box-shadow:
    0 0 35px rgba(0,255,255,.20),
    0 0 90px rgba(0,0,0,.8);
  }

  100%{
    box-shadow:
    0 0 20px rgba(0,255,255,.10),
    0 0 60px rgba(0,0,0,.7);
  }

}

#road-header{

  background:
  linear-gradient(
    90deg,
    rgba(0,255,255,.22),
    rgba(0,100,255,.10),
    rgba(255,255,255,.03)
  );

  padding:16px 18px;

  font-size:22px;

  font-weight:900;

  display:flex;

  align-items:center;

  justify-content:space-between;

  cursor:move;

  border-bottom:
  1px solid rgba(255,255,255,.08);

  letter-spacing:2px;

  text-shadow:
  0 0 12px rgba(0,255,255,.5);
}

#road-buttons{
  display:flex;
  gap:8px;
}

#road-buttons button{

  width:32px;
  height:32px;

  border:none;

  border-radius:10px;

  background:
  linear-gradient(
    180deg,
    #20293f,
    #101522
  );

  color:#fff;

  cursor:pointer;

  font-size:17px;

  transition:.25s;

  box-shadow:
  0 0 10px rgba(0,255,255,.08);
}

#road-buttons button:hover{

  transform:scale(1.08);

  background:
  linear-gradient(
    180deg,
    #00d0ff,
    #006eff
  );

  box-shadow:
  0 0 15px rgba(0,255,255,.45);
}

#road-content{

  padding:18px;

  font-size:18px;

  line-height:2;

  max-height:500px;

  overflow:auto;
}

.line{

  margin-bottom:14px;

  padding:12px 14px;

  border-radius:16px;

  background:
  linear-gradient(
    180deg,
    rgba(255,255,255,.05),
    rgba(255,255,255,.02)
  );

  border:
  1px solid rgba(255,255,255,.05);

  word-break:break-word;

  box-shadow:
  inset 0 0 15px rgba(255,255,255,.02);
}

.title{

  color:#7fe7ff;

  font-weight:900;

  margin-right:10px;

  letter-spacing:1px;
}

.P{

  color:#57b6ff;

  font-weight:900;

  text-shadow:
  0 0 10px rgba(87,182,255,.8);
}

.B{

  color:#ff5b6e;

  font-weight:900;

  text-shadow:
  0 0 10px rgba(255,91,110,.8);
}

.T{

  color:#4dff9a;

  font-weight:900;

  text-shadow:
  0 0 10px rgba(77,255,154,.8);
}

.W{

  color:#6dff92;

  font-weight:900;

  text-shadow:
  0 0 10px rgba(109,255,146,.9);
}

.L{

  color:#ff6868;

  font-weight:900;

  text-shadow:
  0 0 10px rgba(255,104,104,.9);
}

.SKIP{

  color:#bbb;

  font-weight:900;

  letter-spacing:2px;

  text-shadow:
  0 0 8px rgba(255,255,255,.35);
}

#next-bet{

  font-size:54px;

  font-weight:900;

  display:inline-block;

  margin-top:6px;

  text-shadow:
  0 0 18px currentColor,
  0 0 35px currentColor;

  animation:
  pulseBet 1.3s infinite;
}

@keyframes pulseBet{

  0%{
    transform:scale(1);
  }

  50%{
    transform:scale(1.08);
  }

  100%{
    transform:scale(1);
  }

}

#confidence{

  font-size:28px;

  font-weight:900;

  color:#ffe66d;

  text-shadow:
  0 0 12px rgba(255,230,109,.8);
}

#ai-status{

  font-size:22px;

  font-weight:900;

  letter-spacing:2px;
}

#play-style{

  font-size:22px;

  font-weight:900;

  letter-spacing:2px;

  text-shadow:
  0 0 10px currentColor;
}



#road-type{

  font-size:20px;

  font-weight:900;

  color:#9fefff;

  text-shadow:
  0 0 10px rgba(159,239,255,.8);
}

#open-overlay{

  background:
  linear-gradient(
    180deg,
    #00eaff,
    #0077ff
  ) !important;

  color:#fff !important;

  font-weight:900;

  border-radius:14px !important;

  box-shadow:
  0 0 20px rgba(0,234,255,.5);
}

`;


  

  document.head.appendChild(style);

 

  const content =
    document.getElementById(
      "road-content"
    );

  const toggleBtn =
    document.getElementById(
      "toggle-overlay"
    );

  const closeBtn =
    document.getElementById(
      "close-overlay"
    );

  let minimized = false;

  toggleBtn.addEventListener("click", () => {

    minimized = !minimized;

    if(minimized){

      content.style.display = "none";

      toggleBtn.innerText = "+";

    }else{

      content.style.display = "block";

      toggleBtn.innerText = "—";

    }

  });

  closeBtn.addEventListener("click", () => {

    box.style.display = "none";

    openBtn.style.display = "block";

  });


  const openBtn =
    document.createElement("button");

  openBtn.id = "open-overlay";

  openBtn.innerText = "เปิด โอเมก้า เอไอ Cr.maxma";

  openBtn.style.position = "fixed";
  openBtn.style.bottom = "20px";
  openBtn.style.right = "20px";
  openBtn.style.zIndex = "999999999";
  openBtn.style.padding = "12px 18px";
  openBtn.style.border = "none";
  openBtn.style.borderRadius = "10px";
  openBtn.style.background = "#111";
  openBtn.style.color = "#fff";
  openBtn.style.cursor = "pointer";
  openBtn.style.boxShadow =
    "0 0 10px rgba(0,0,0,.4)";

  openBtn.style.display = "none";

  document.body.appendChild(openBtn);

  openBtn.addEventListener("click", () => {

    box.style.display = "block";

    openBtn.style.display = "none";

  });

  

  let isDragging = false;
  let offsetX = 0;
  let offsetY = 0;

  const header =
    document.getElementById(
      "road-header"
    );

  header.addEventListener("mousedown", (e) => {

    isDragging = true;

    offsetX =
      e.clientX - box.offsetLeft;

    offsetY =
      e.clientY - box.offsetTop;

  });

  document.addEventListener("mousemove", (e) => {

    if(!isDragging) return;

    box.style.left =
      (e.clientX - offsetX) + "px";

    box.style.top =
      (e.clientY - offsetY) + "px";

    box.style.right = "auto";

  });

  document.addEventListener("mouseup", () => {

    isDragging = false;

  });

 

  function extractRoadFromSVG(svg){

    const results = [];

    svg.querySelectorAll("use").forEach(u => {

      const href =
        u.getAttribute("xlink:href") ||
        u.getAttribute("href") ||
        "";

      if(href.includes("ask")) return;

      if(href.includes("bead-road-blue")){
        results.push("P");
      }

      else if(href.includes("bead-road-red")){
        results.push("B");
      }

      else if(href.includes("bead-road-green")){
        results.push("T");
      }

      else if(href.includes("lucky-six")){
        results.push("B");
      }

      else if(href.includes("lucky-seven")){
        results.push("P");
      }

    });

    return results;
  }

  

  function insert(bet){

    let lastnumoe =
      numoe[numoe.length - 1];

    if(bet != "C"){

      pbtarray.push(bet);

      if(lastnumoe === 1){
        numoe.push(2);
      }else{
        numoe.push(1);
      }

      if(bet != "T"){
  pbarray.push(bet);
}

calculateBet();
    }
  }

  function chaosLevel(arr){

  if(arr.length < 2) return 0;

  let swap = 0;

  for(let i=1;i<arr.length;i++){

    if(arr[i] !== arr[i-1]){
      swap++;
    }

  }

  return Math.floor(
    (swap/(arr.length-1))*100
  );

}

function getRoadType(arr){

  const last = arr.slice(-12);

  let swap = 0;

  for(let i=1;i<last.length;i++){

    if(last[i] !== last[i-1]){
      swap++;
    }

  }

  if(swap >= 9){
    return "CHAOS";
  }

  const banker =
    last.filter(v=>v==="B").length;

  const player =
    last.filter(v=>v==="P").length;

  if(banker >= 8){
    return "BANKER DRAGON";
  }

  if(player >= 8){
    return "PLAYER DRAGON";
  }

  return "BALANCE";
}


function getConfidence(){

  let score = 50;

  const chaos =
    chaosLevel(pbarray.slice(-12));

  const roadType =
    getRoadType(pbarray);

  if(chaos < 35){
    score += 20;
  }

  if(roadType.includes("DRAGON")){
    score += 15;
  }

  const lastWL =
    pbwl[pbwl.length - 1];

  if(lastWL === "W"){
    score += 10;
  }

  if(lastWL === "L"){
    score -= 10;
  }

  return Math.max(
    0,
    Math.min(score,95)
  );
}


function calculateBet(){

  let last3 =
    pbarray.slice(-3).join('') +
    numoe[numoe.length - 1];

  let bet2 =
    setbet[setbet.length - 1];

  let mactbet =
    pbtarray[pbtarray.length - 1];

  var patterns = [
    'BBB2','BBP1','BPB1','BPP2',
    'PBB1','PBP2','PPB2','PPP1'
  ];

  if(pbarray.length > 2){

    const chaos =
      chaosLevel(pbarray.slice(-12));

    const conf =
      getConfidence();

   if(patterns.includes(last3)){

  setbet.push('B');

}else{

  setbet.push('P');

}

    }

  

  // WL SYSTEM
  if(setbet.length > 1){

    if(mactbet === "T"){

      pbwl.push("T");

    }

    else if(mactbet === bet2){

      pbwl.push("W");

    }

    else{

      pbwl.push("L");

    }

  }

}
  // =========================
  // RENDER
  // =========================

  function render(){

    const roadHTML =
      pbtarray.map(v =>
        `<span class="${v}">${v}</span>`
      ).join(" ");

    const wlHTML =
      pbwl.map(v =>
        `<span class="${v}">${v}</span>`
      ).join(" ");

    const nextBet =
      setbet[setbet.length - 1] || "-";
      const conf =
  getConfidence();

const roadType =
  getRoadType(pbarray);

const chaos =
  chaosLevel(pbarray.slice(-12));

const playStyle =
  chaos >= 70
    ? "สวน"
    : "ตาม";

document.getElementById(

  "road-result"
).innerHTML = roadHTML;

document.getElementById(
  "wl-result"
).innerHTML = wlHTML;

document.getElementById(
  "next-bet"
).innerHTML =
  `<span class="${nextBet}">${nextBet}</span>`;

document.getElementById(
  "confidence"
).innerHTML =
  conf + "%";

document.getElementById(
  "road-type"
).innerHTML =
  roadType;

document.getElementById(
  "ai-status"
).innerHTML =
  chaos > 65
    ? "CHAOS"
    : conf >= 70
      ? "SAFE"
      : "RISK";

document.getElementById(
  "play-style"
).innerHTML =
  playStyle === "ตาม"
    ? '<span style="color:#57ff89">ตาม</span>'
    : '<span style="color:#ff6767">สวน</span>';

}



  // =========================
  // UPDATE
  // =========================

  let oldRoad = "";

  function updateRoad(){

    const svg =
      document.querySelector(
        ".road-container > div > svg"
      );

    if(!svg) return;

    const road =
      extractRoadFromSVG(svg);

    const roadString =
      road.join("");

    if(oldRoad === roadString) return;

    oldRoad = roadString;

    // RESET
    pbarray = [];
    pbtarray = [];
    numoe = [];
    pbwl = [];
    setbet = [];

    
    road.forEach(r => {
      insert(r);
    });

    render();
  }

  updateRoad();

setInterval(updateRoad, 2000);

})();