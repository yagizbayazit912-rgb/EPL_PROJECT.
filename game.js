const CHARACTERS = {
    ironman: {
        name:'Iron Man', label:'IRON MAN', color:'#64c8ff',
        avatar:'🤖',
        cardEmoji:'🦾',
        habits:{ procrastination:20, screenTime:70, poorSleep:75, unhealthyEating:40, lackActivity:15, poorPosture:30, noWater:50, smokingDrinking:65, nailBiting:10, neglectHygiene:10 }
    },
    ted: {
        name:'Ted Mosby', label:'TED MOSBY', color:'#f1c40f',
        avatar:'🧑‍💼',
        cardEmoji:'📖',
        habits:{ procrastination:60, screenTime:75, poorSleep:55, unhealthyEating:65, lackActivity:50, poorPosture:60, noWater:45, smokingDrinking:40, nailBiting:55, neglectHygiene:15 }
    },
    shelby: {
        name:'Thomas Shelby', label:'THOMAS SHELBY', color:'#e67e22',
        avatar:'🎩',
        cardEmoji:'🎩',
        habits:{ procrastination:10, screenTime:5, poorSleep:85, unhealthyEating:60, lackActivity:20, poorPosture:40, noWater:55, smokingDrinking:95, nailBiting:25, neglectHygiene:30 }
    }
};

const HABIT_NAMES = {
    procrastination:'Procrastination', screenTime:'Screen Time', poorSleep:'Poor Sleep',
    unhealthyEating:'Unhealthy Eating', lackActivity:'Lack of Activity', poorPosture:'Poor Posture',
    noWater:'No Water', smokingDrinking:'Smoking/Drinking', nailBiting:'Nail Biting', neglectHygiene:'Neglect Hygiene'
};

const REDUCTIONS = {
    poorSleep:       { procrastination:15, screenTime:10, unhealthyEating:20, lackActivity:15, poorPosture:10, noWater:8,  smokingDrinking:10, nailBiting:10, neglectHygiene:8 },
    lackActivity:    { procrastination:10, screenTime:5,  poorSleep:20, unhealthyEating:15, poorPosture:15, noWater:12, smokingDrinking:10, nailBiting:5,  neglectHygiene:5 },
    smokingDrinking: { procrastination:5,  screenTime:3,  poorSleep:15, unhealthyEating:10, lackActivity:3,  poorPosture:3, noWater:5, nailBiting:10, neglectHygiene:8 },
    unhealthyEating: { procrastination:5,  screenTime:3,  poorSleep:10, lackActivity:10, poorPosture:5, noWater:12, smokingDrinking:5, nailBiting:3, neglectHygiene:5 },
    screenTime:      { procrastination:10, poorSleep:15,  unhealthyEating:5, lackActivity:3, poorPosture:8, noWater:3, smokingDrinking:3, nailBiting:5, neglectHygiene:3 },
    procrastination: { screenTime:10, poorSleep:5, unhealthyEating:5, lackActivity:3, poorPosture:5, noWater:3, smokingDrinking:3, nailBiting:5, neglectHygiene:8 },
    poorPosture:     { procrastination:5, screenTime:3, poorSleep:5, unhealthyEating:3, lackActivity:5, noWater:3, smokingDrinking:2, nailBiting:3, neglectHygiene:2 },
    noWater:         { procrastination:3, screenTime:2, poorSleep:5, unhealthyEating:5, lackActivity:5, poorPosture:3, smokingDrinking:3, nailBiting:3, neglectHygiene:5 },
    nailBiting:      { procrastination:5, screenTime:3, poorSleep:2, unhealthyEating:2, lackActivity:2, poorPosture:3, noWater:2, smokingDrinking:2, neglectHygiene:5 },
    neglectHygiene:  { procrastination:5, screenTime:3, poorSleep:2, unhealthyEating:3, lackActivity:2, poorPosture:2, noWater:3, smokingDrinking:2, nailBiting:5 }
};

const COLORS = ['#c0392b','#e67e22','#f1c40f','#2ecc71','#1abc9c','#3498db','#9b59b6','#e91e63','#00bcd4','#8bc34a'];

// SVG avatars for each character
const AVATARS = {
    ironman: `<svg viewBox="0 0 80 80" width="64" height="64">
        <ellipse cx="40" cy="30" rx="22" ry="24" fill="#b71c1c"/>
        <ellipse cx="40" cy="30" rx="16" ry="18" fill="#c62828"/>
        <rect x="24" y="40" width="32" height="28" rx="6" fill="#b71c1c"/>
        <rect x="28" y="44" width="24" height="8" rx="3" fill="#c62828"/>
        <ellipse cx="33" cy="26" rx="6" ry="4" fill="#64c8ff" opacity="0.9"/>
        <ellipse cx="47" cy="26" rx="6" ry="4" fill="#64c8ff" opacity="0.9"/>
        <rect x="30" y="32" width="20" height="3" rx="1.5" fill="#ffd700"/>
        <ellipse cx="28" cy="56" rx="5" ry="6" fill="#ffd700" opacity="0.8"/>
        <ellipse cx="52" cy="56" rx="5" ry="6" fill="#ffd700" opacity="0.8"/>
        <circle cx="40" cy="48" r="4" fill="#ffd700" opacity="0.6"/>
    </svg>`,

    ted: `<svg viewBox="0 0 80 80" width="64" height="64">
        <ellipse cx="40" cy="28" rx="18" ry="20" fill="#f5cba7"/>
        <ellipse cx="40" cy="18" rx="18" ry="12" fill="#8B4513"/>
        <rect x="28" y="42" width="24" height="26" rx="4" fill="#2980b9"/>
        <rect x="30" y="44" width="8" height="14" fill="#fff" opacity="0.15"/>
        <ellipse cx="34" cy="26" rx="3" ry="3.5" fill="#5d4037"/>
        <ellipse cx="46" cy="26" rx="3" ry="3.5" fill="#5d4037"/>
        <path d="M35 34 Q40 37 45 34" stroke="#c0392b" stroke-width="1.5" fill="none" stroke-linecap="round"/>
        <rect x="38" y="42" width="4" height="12" fill="#f1c40f" opacity="0.9"/>
        <ellipse cx="24" cy="52" rx="6" ry="14" fill="#2980b9"/>
        <ellipse cx="56" cy="52" rx="6" ry="14" fill="#2980b9"/>
    </svg>`,

    shelby: `<svg viewBox="0 0 80 80" width="64" height="64">
        <ellipse cx="40" cy="28" rx="18" ry="20" fill="#d4a574"/>
        <path d="M22 18 Q40 6 58 18 L56 22 Q40 12 24 22 Z" fill="#1a1a1a"/>
        <rect x="18" y="10" width="44" height="12" rx="4" fill="#1a1a1a"/>
        <rect x="28" y="42" width="24" height="26" rx="4" fill="#2c2c2c"/>
        <rect x="30" y="42" width="10" height="26" fill="#3d3d3d" opacity="0.5"/>
        <ellipse cx="34" cy="26" rx="3" ry="3.5" fill="#3d2b1f"/>
        <ellipse cx="46" cy="26" rx="3" ry="3.5" fill="#3d2b1f"/>
        <path d="M35 33 Q40 35 45 33" stroke="#8B4513" stroke-width="1.5" fill="none" stroke-linecap="round"/>
        <rect x="37" y="42" width="6" height="5" fill="#f5f5f5" opacity="0.8"/>
        <ellipse cx="23" cy="52" rx="6" ry="14" fill="#2c2c2c"/>
        <ellipse cx="57" cy="52" rx="6" ry="14" fill="#2c2c2c"/>
        <ellipse cx="40" cy="38" rx="3" ry="2" fill="#8B4513" opacity="0.6"/>
    </svg>`
};

let state = {
    selectedChar:null, selectedAlgo:null,
    currentHabits:{}, colorMap:{},
    userOrder:[], solvedHabits:new Set(),
    totalDaysAccum:0,
    pulling:false, pullStartX:0, pullStartY:0, pullDist:0,
    barrierAnim:null, barrierH:76,
    projectileFlying:false
};

// ── OPTIMAL SOLVER ───────────────────────────────────────────
function simulateOrder(order, baseHabits) {
    let cur={...baseHabits}, time=0, wait=0;
    for (let h of order) {
        let v=Math.max(1,Math.round(cur[h]));
        time+=v; wait+=time;
        if (REDUCTIONS[h]) for (let [o,r] of Object.entries(REDUCTIONS[h])) if (cur[o]!==undefined) cur[o]=Math.max(0,cur[o]-r);
    }
    return {totalTime:time, totalWait:wait};
}

function applyReduction(habits, solved) {
    let cur={...habits};
    if (REDUCTIONS[solved]) for (let [o,r] of Object.entries(REDUCTIONS[solved])) if (cur[o]!==undefined) cur[o]=Math.max(0,cur[o]-r);
    delete cur[solved];
    return cur;
}

function quickGreedy(keys, habits) {
    let rem={...habits}, order=[], ks=[...keys];
    while (ks.length) {
        let best=null, bestScore=-Infinity;
        for (let k of ks) {
            let rp=REDUCTIONS[k]?Object.values(REDUCTIONS[k]).reduce((a,b)=>a+b,0):0;
            let score=rp-(rem[k]||0);
            if (score>bestScore){bestScore=score;best=k;}
        }
        order.push(best);
        if (REDUCTIONS[best]) for (let [o,r] of Object.entries(REDUCTIONS[best])) if (rem[o]!==undefined) rem[o]=Math.max(0,rem[o]-r);
        ks=ks.filter(k=>k!==best);
    }
    return order;
}

function lookaheadGreedy(baseHabits) {
    let remaining={...baseHabits}, order=[], keys=Object.keys(baseHabits);
    while (keys.length>0) {
        let best=null, bestWait=Infinity;
        for (let candidate of keys) {
            let testOrder=[candidate,...quickGreedy(keys.filter(k=>k!==candidate), applyReduction(remaining,candidate))];
            let {totalWait}=simulateOrder(testOrder, remaining);
            if (totalWait<bestWait){bestWait=totalWait;best=candidate;}
        }
        order.push(best);
        remaining=applyReduction(remaining,best);
        keys=keys.filter(k=>k!==best);
    }
    return order;
}

function fcfsOrder(h) { return Object.keys(h); }
function sjfOrder(h)  { return Object.keys(h).sort((a,b)=>h[a]-h[b]); }

// ── SCREEN HELPERS ───────────────────────────────────────────
function showScreen(id) {
    document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    window.scrollTo(0,0);
}
function selectChar(id,el) {
    state.selectedChar=id;
    document.querySelectorAll('.card').forEach(c=>c.classList.remove('selected'));
    el.classList.add('selected');
    document.getElementById('btnToAlgo').classList.add('visible');
}
function selectAlgo(a,el) {
    state.selectedAlgo=a;
    document.querySelectorAll('.algo-card').forEach(c=>c.classList.remove('selected'));
    el.classList.add('selected');
    document.getElementById('btnStart').classList.add('visible');
}
function goToScreen2() {
    const c=CHARACTERS[state.selectedChar];
    document.getElementById('selectedInfo').innerHTML=`Playing as <span>${c.cardEmoji} ${c.name}</span>`;
    showScreen('screen2');
}
function goToScreen1() { showScreen('screen1'); }

// ── GAME START ───────────────────────────────────────────────
function startGame() {
    const char=CHARACTERS[state.selectedChar];
    state.currentHabits={...char.habits};
    state.userOrder=[]; state.solvedHabits=new Set();
    state.totalDaysAccum=0; state.colorMap={};
    state.pulling=false; state.projectileFlying=false; state.pullDist=0;
    Object.keys(state.currentHabits).forEach((h,i)=>state.colorMap[h]=i);

    document.getElementById('charLabel').textContent=char.cardEmoji+' '+char.name;
    document.getElementById('algoLabel').textContent=state.selectedAlgo.toUpperCase();
    document.getElementById('charAvatar').innerHTML=AVATARS[state.selectedChar];
    document.getElementById('charAvatar').style.setProperty('--char-color', char.color);
    document.getElementById('charNameLabel').textContent=char.label;
    document.getElementById('liveScore').textContent='0';
    document.getElementById('solvedStack').innerHTML='';
    document.getElementById('pullPowerFill').style.width='0%';

    renderBuildings();
    startBarrier();
    setupBowAiming();
    showScreen('screen3');
}

// ── BUILDINGS ────────────────────────────────────────────────
function renderBuildings() {
    const row=document.getElementById('buildingsRow');
    row.innerHTML='';
    Object.entries(state.currentHabits).forEach(([habit,val])=>{
        const idx=state.colorMap[habit], color=COLORS[idx%COLORS.length];
        const widthPx=Math.max(20,Math.round((val/100)*420));
        const wrap=document.createElement('div'); wrap.className='habit-bar'; wrap.id='bar-'+habit;
        const fill=document.createElement('div'); fill.className='bar-fill'; fill.id='fill-'+habit;
        fill.style.background=color; fill.style.width=widthPx+'px';
        fill.innerHTML=`<span class="bar-days">${Math.round(val)}d</span>`;
        const lbl=document.createElement('div'); lbl.className='bar-label'; lbl.textContent=HABIT_NAMES[habit];
        wrap.appendChild(fill); wrap.appendChild(lbl); row.appendChild(wrap);
    });
}

// ── BARRIER ──────────────────────────────────────────────────
function startBarrier() {
    if (state.barrierAnim) clearInterval(state.barrierAnim);
    const barrierEl=document.getElementById('barrierPanel');
    const col=document.getElementById('barrierCol');
    let pos=80, dir=1, speed=0.9;
    state.barrierAnim=setInterval(()=>{
        const maxY=col.offsetHeight-state.barrierH-8;
        pos+=dir*speed;
        if (pos>=maxY){pos=maxY;dir=-1;}
        if (pos<=0){pos=0;dir=1;}
        barrierEl.style.top=pos+'px';
    },16);
}

function getBarrierRect() { return document.getElementById('barrierPanel').getBoundingClientRect(); }

// ── BOW AIMING ───────────────────────────────────────────────
function setupBowAiming() {
    const charZone=document.getElementById('charZone');
    charZone.onmousedown=startPull;
    document.onmousemove=onPullMove;
    document.onmouseup=onRelease;
}

function startPull(e) {
    if (state.projectileFlying) return;
    e.preventDefault();
    state.pulling=true;
    const r=document.getElementById('charAvatar').getBoundingClientRect();
    state.pullStartX=r.left+r.width/2;
    state.pullStartY=r.top+r.height/2;
    document.getElementById('charZone').classList.add('aiming');
}

function onPullMove(e) {
    if (!state.pulling) return;
    const dx=e.clientX-state.pullStartX;
    const dy=e.clientY-state.pullStartY;
    state.pullDist=Math.min(Math.sqrt(dx*dx+dy*dy), 200);
    const power=Math.round((state.pullDist/200)*100);
    document.getElementById('pullPowerFill').style.width=power+'%';
    drawBowLine(e.clientX, e.clientY, state.pullDist);
}

function onRelease(e) {
    if (!state.pulling) return;
    state.pulling=false;
    document.getElementById('charZone').classList.remove('aiming');
    document.getElementById('aimSvg').innerHTML='';
    document.getElementById('pullPowerFill').style.width='0%';
    const tx=e.clientX, ty=e.clientY;
    const sx=state.pullStartX, sy=state.pullStartY;
    if (Math.abs(tx-sx)<8 && Math.abs(ty-sy)<8) return;
    const target=findTargetHabit(tx,ty);
    if (!target) return;
    if (checkBarrierCollision(sx,sy,tx,ty)){spawnShieldHit(tx,ty);return;}
    fireAt(target,sx,sy,state.pullDist);
}

function drawBowLine(mx, my, pullDist) {
    const svg=document.getElementById('aimSvg');
    const sx=state.pullStartX, sy=state.pullStartY;
    const dx=mx-sx, dy=my-sy, len=Math.sqrt(dx*dx+dy*dy);
    if (len<5){svg.innerHTML='';return;}

    // Scale dotted line length and gravity by pull distance
    const power=Math.min(pullDist/200, 1);
    const totalLen=150 + power*400;
    const gravity=30 + power*60;
    const dashSize=3+power*5; // bigger dash = more power
    const opacity=0.3+power*0.5;

    const nx=-dx/len, ny=-dy/len;
    let pts=[];
    for (let t=0;t<=1;t+=0.02) {
        pts.push(`${sx+nx*totalLen*t},${sy+ny*totalLen*t+gravity*t*t}`);
    }

    // Bow string: line from char to mouse
    const charColor=CHARACTERS[state.selectedChar].color;
    svg.innerHTML=`
        <line x1="${sx}" y1="${sy}" x2="${mx}" y2="${my}"
            stroke="rgba(180,140,60,${0.2+power*0.4})"
            stroke-width="${1+power*2}"
            stroke-dasharray="${dashSize} ${dashSize}"/>
        <circle cx="${sx}" cy="${sy}" r="${4+power*5}"
            fill="none" stroke="${charColor}"
            stroke-width="1.5" opacity="${opacity}"/>
        <circle cx="${mx}" cy="${my}" r="${3+power*4}"
            fill="${charColor}" opacity="${opacity*0.4}"
            stroke="${charColor}" stroke-width="1.5"/>
        <polyline points="${pts.join(' ')}"
            fill="none" stroke="${charColor}"
            stroke-width="${1+power*2}"
            stroke-dasharray="${dashSize+2} ${dashSize}"
            opacity="${opacity}"/>
        <circle cx="${pts[Math.floor(pts.length*0.5)].split(',')[0]}"
            cy="${pts[Math.floor(pts.length*0.5)].split(',')[1]}"
            r="3" fill="${charColor}" opacity="${opacity*0.6}"/>
    `;
}

function findTargetHabit(mx,my) {
    const sx=state.pullStartX, sy=state.pullStartY;
    const dx=mx-sx, dy=my-sy, len=Math.sqrt(dx*dx+dy*dy);
    const nx=-dx/len, ny=-dy/len;
    for (let habit of Object.keys(state.currentHabits)) {
        if (state.solvedHabits.has(habit)) continue;
        const fill=document.getElementById('fill-'+habit);
        if (!fill) continue;
        const r=fill.getBoundingClientRect();
        const bx=r.left+r.width/2, by=r.top+r.height/2;
        const px=bx-sx, py=by-sy;
        const dot=px*nx+py*ny;
        if (dot<0) continue;
        const cx=sx+nx*dot, cy=sy+ny*dot;
        if (Math.sqrt((cx-bx)**2+(cy-by)**2)<r.height*1.3) return habit;
    }
    return null;
}

function checkBarrierCollision(sx,sy,tx,ty) {
    const br=getBarrierRect();
    const dx=tx-sx, dy=ty-sy, len=Math.sqrt(dx*dx+dy*dy);
    const nx=-dx/len, ny=-dy/len;
    const power=Math.min(state.pullDist/200,1);
    const totalLen=150+power*400;
    const gravity=30+power*60;
    for (let t=0;t<=1;t+=0.01) {
        const px=sx+nx*totalLen*t;
        const py=sy+ny*totalLen*t+gravity*t*t;
        if (px>=br.left&&px<=br.right&&py>=br.top&&py<=br.bottom) return true;
    }
    return false;
}

function spawnShieldHit(x,y) {
    const el=document.createElement('div'); el.className='shield-hit';
    el.style.cssText=`left:${x}px;top:${y}px;width:30px;height:30px;background:radial-gradient(circle,#4af,transparent);`;
    document.body.appendChild(el); setTimeout(()=>el.remove(),500);
    const txt=document.createElement('div'); txt.className='blocked-text';
    txt.textContent='🛡️ BLOCKED!';
    txt.style.cssText=`left:${x}px;top:${y-20}px;`;
    document.body.appendChild(txt); setTimeout(()=>txt.remove(),900);
}

// ── FIRE ─────────────────────────────────────────────────────
function fireAt(habit,sx,sy,pullDist) {
    const fill=document.getElementById('fill-'+habit);
    if (!fill) return;
    const br=fill.getBoundingClientRect();
    const tx=br.left+br.width/2, ty=br.top+br.height/2;
    state.projectileFlying=true;

    const charAvatar=document.getElementById('charAvatar');
    const cc=CHARACTERS[state.selectedChar].color;
    charAvatar.style.filter=`drop-shadow(0 0 20px ${cc}) drop-shadow(0 0 40px ${cc})`;
    setTimeout(()=>charAvatar.style.filter='',400);

    const proj=document.createElement('div'); proj.className='projectile';
    proj.style.background=`radial-gradient(circle at 35% 35%, #fff, ${cc}, ${cc}88)`;
    proj.style.boxShadow=`0 0 8px ${cc}, 0 0 20px ${cc}88`;
    proj.style.left=sx+'px'; proj.style.top=sy+'px';
    document.body.appendChild(proj);

    // Slower projectile: duration based on pull distance
    const power=Math.min(pullDist/200,1);
    const dur=900+((1-power)*600); // weak pull = very slow, strong = 900ms
    const fps=60, frames=Math.round(dur/1000*fps);
    let frame=0;
    const dx=tx-sx, dy=ty-sy;
    const gravity=30+power*60;

    const anim=setInterval(()=>{
        const t=frame/frames;
        proj.style.left=(sx+dx*t)+'px';
        proj.style.top=(sy+dy*t+gravity*t*t-gravity*t)+'px';
        frame++;
        if (frame>=frames){
            clearInterval(anim); proj.remove();
            spawnSpark(tx,ty,state.colorMap[habit]);
            hitBlock(habit);
        }
    },1000/fps);
}

function spawnSpark(x,y,colorIdx) {
    const s=document.createElement('div'); s.className='spark';
    s.style.left=x+'px'; s.style.top=y+'px';
    s.style.background=`radial-gradient(circle,${COLORS[colorIdx%COLORS.length]},transparent)`;
    document.body.appendChild(s); setTimeout(()=>s.remove(),450);
}

// ── HIT BLOCK ────────────────────────────────────────────────
function hitBlock(habit) {
    const fillEl=document.getElementById('fill-'+habit);
    const barEl=document.getElementById('bar-'+habit);
    if (!fillEl||!barEl){state.projectileFlying=false;return;}
    fillEl.classList.add('shot');
    setTimeout(()=>{
        barEl.classList.add('solved');
        fillEl.style.width='0px'; fillEl.style.opacity='0';
        const days=Math.round(state.currentHabits[habit]);
        state.userOrder.push(habit);
        state.solvedHabits.add(habit);
        state.totalDaysAccum+=days;
        document.getElementById('liveScore').textContent=state.totalDaysAccum;
        addToSolvedStack(habit,days);
        if (REDUCTIONS[habit]) {
            for (let [other,r] of Object.entries(REDUCTIONS[habit])) {
                if (state.currentHabits[other]!==undefined&&!state.solvedHabits.has(other)) {
                    state.currentHabits[other]=Math.max(1,state.currentHabits[other]-r);
                    const oFill=document.getElementById('fill-'+other);
                    if (oFill) {
                        oFill.style.width=Math.max(10,Math.round((state.currentHabits[other]/100)*420))+'px';
                        oFill.querySelector('.bar-days').textContent=Math.round(state.currentHabits[other])+'d';
                    }
                }
            }
        }
        state.projectileFlying=false;
    },220);
}

// ── SOLVED STACK ─────────────────────────────────────────────
function addToSolvedStack(habit,days) {
    const stack=document.getElementById('solvedStack');
    const idx=state.colorMap[habit], color=COLORS[idx%COLORS.length];
    const h=Math.max(18,Math.round((days/100)*80));
    let reductions='';
    if (REDUCTIONS[habit]) {
        reductions=Object.entries(REDUCTIONS[habit])
            .map(([o,r])=>`<span class="reduce-row">↓ ${HABIT_NAMES[o]}: −${r}d</span>`)
            .join('');
    }
    if (!reductions) reductions='<span style="color:#444">No reductions</span>';
    const block=document.createElement('div');
    block.className='sched-block';
    block.style.cssText=`background:${color}1a;border-left-color:${color};height:${h}px;`;
    block.innerHTML=`
        <span class="sched-name">${HABIT_NAMES[habit]}</span>
        <span class="sched-days">${days}d</span>
        <div class="info-btn">i
            <div class="info-tooltip">
                <strong>${HABIT_NAMES[habit]}</strong>
                Duration: ${days} days<br>
                Solving this reduced:<br>
                ${reductions}
            </div>
        </div>`;
    stack.insertBefore(block,stack.firstChild);
}

// ── SUBMIT ───────────────────────────────────────────────────
function submitSolution() {
    const total=Object.keys(CHARACTERS[state.selectedChar].habits).length;
    if (state.userOrder.length<total){alert('Shoot all habit blocks first!');return;}
    clearInterval(state.barrierAnim);
    document.getElementById('aimSvg').innerHTML='';
    document.onmousemove=null; document.onmouseup=null;
    showResults();
}

// ── RESULTS ──────────────────────────────────────────────────
function showResults() {
    const base=CHARACTERS[state.selectedChar].habits;
    let algoOrder;
    if (state.selectedAlgo==='fcfs')     algoOrder=fcfsOrder(base);
    else if (state.selectedAlgo==='sjf') algoOrder=sjfOrder(base);
    else                                 algoOrder=lookaheadGreedy(base);
    const aristoOrder=lookaheadGreedy(base);
    const userRes=simulateOrder(state.userOrder,base);
    const algoRes=simulateOrder(algoOrder,base);
    const aristoRes=simulateOrder(aristoOrder,base);
    const score=Math.max(0,Math.min(100,Math.round(
        100-((userRes.totalWait-aristoRes.totalWait)/Math.max(aristoRes.totalWait,1))*100
    )));
    renderResultRow('userResultBlocks',state.userOrder,base);
    renderResultRow('algoResultBlocks',algoOrder,base);
    renderResultRow('aristoResultBlocks',aristoOrder,base);
    document.getElementById('userDays').textContent=userRes.totalTime+' days';
    document.getElementById('algoDays').textContent=algoRes.totalTime+' days';
    document.getElementById('aristoDays').textContent=aristoRes.totalTime+' days';
    document.getElementById('scoreValue').textContent=score+'%';
    let v='';
    if (score>=90)      v="🏛️ Aristo would be proud. Your logic rivals the greats.";
    else if (score>=70) v="⚡ Strong intuition! A few tweaks and you match the algorithm.";
    else if (score>=50) v="📖 You are learning. Observe the optimal path and reflect.";
    else                v="🌱 Every journey begins with the first step. Study Aristo's order.";
    document.getElementById('verdict').textContent=v;
    document.getElementById('aristoNote').textContent=
        "⚖️ Aristo's order is computed via lookahead greedy optimization (verify with optimizer.py)";
    showScreen('screen4');
}

function renderResultRow(cid,order,base) {
    const c=document.getElementById(cid); c.innerHTML='';
    order.forEach(habit=>{
        const idx=state.colorMap[habit], color=COLORS[idx%COLORS.length];
        const days=Math.max(1,Math.round(base[habit]));
        const w=Math.max(38,Math.min(days*1.4,120));
        const div=document.createElement('div'); div.className='block';
        div.style.background=color; div.style.width=w+'px';
        div.innerHTML=`<span class="block-name">${HABIT_NAMES[habit]}</span><span class="block-days">${days}d</span>`;
        c.appendChild(div);
    });
}

function playAgain() {
    clearInterval(state.barrierAnim);
    document.querySelectorAll('.card').forEach(c=>c.classList.remove('selected'));
    document.querySelectorAll('.algo-card').forEach(c=>c.classList.remove('selected'));
    document.getElementById('btnToAlgo').classList.remove('visible');
    document.getElementById('btnStart').classList.remove('visible');
    state={selectedChar:null,selectedAlgo:null,currentHabits:{},colorMap:{},userOrder:[],solvedHabits:new Set(),totalDaysAccum:0,pulling:false,pullStartX:0,pullStartY:0,pullDist:0,barrierAnim:null,barrierH:76,projectileFlying:false};
    showScreen('screen1');
}