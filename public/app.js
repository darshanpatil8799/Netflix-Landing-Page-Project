const P='assets/posters/';
const TITLES=[
{id:'dune2',title:'Dune: Part Two',type:'movie',year:2024,dur:'2h 46m',mins:166,age:'PG-13',match:98,rating:8.5,genres:['Sci-Fi','Adventure','Action'],cast:['Timothée Chalamet','Zendaya','Rebecca Ferguson'],desc:'Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family, facing a choice between love and the fate of the known universe.'},
{id:'oppenheimer',title:'Oppenheimer',type:'movie',year:2023,dur:'3h 0m',mins:180,age:'R',match:96,rating:8.3,genres:['Drama','History','Thriller'],cast:['Cillian Murphy','Emily Blunt','Matt Damon'],desc:'The story of J. Robert Oppenheimer and the Manhattan Project — the brilliant, conflicted physicist who risked destroying the world in order to save it.'},
{id:'johnwick4',title:'John Wick: Chapter 4',type:'movie',year:2023,dur:'2h 49m',mins:169,age:'R',match:94,rating:7.7,genres:['Action','Thriller','Crime'],cast:['Keanu Reeves','Donnie Yen','Bill Skarsgård'],desc:'With the price on his head ever increasing, John Wick uncovers a path to defeating the High Table — but must face a new enemy with powerful alliances across the globe.'},
{id:'spiderverse',title:'Spider-Man: Across the Spider-Verse',type:'movie',year:2023,dur:'2h 20m',mins:140,age:'PG',match:97,rating:8.6,genres:['Animation','Action','Adventure'],cast:['Shameik Moore','Hailee Steinfeld','Oscar Isaac'],desc:'Miles Morales catapults across the Multiverse, where he encounters a society of Spider-People charged with protecting its very existence.'},
{id:'interstellar',title:'Interstellar',type:'movie',year:2014,dur:'2h 49m',mins:169,age:'PG-13',match:98,rating:8.7,genres:['Sci-Fi','Drama','Adventure'],cast:['Matthew McConaughey','Anne Hathaway','Jessica Chastain'],desc:'With Earth becoming uninhabitable, a team of explorers travels through a wormhole in space in an attempt to ensure humanity\u2019s survival.'},
{id:'inception',title:'Inception',type:'movie',year:2010,dur:'2h 28m',mins:148,age:'PG-13',match:97,rating:8.8,genres:['Sci-Fi','Action','Thriller'],cast:['Leonardo DiCaprio','Joseph Gordon-Levitt','Elliot Page'],desc:'A skilled thief who steals secrets from deep within the subconscious is offered one last job: plant an idea inside a target\u2019s mind without being detected.'},
{id:'darkknight',title:'The Dark Knight',type:'movie',year:2008,dur:'2h 32m',mins:152,age:'PG-13',match:99,rating:9.0,genres:['Action','Crime','Drama'],cast:['Christian Bale','Heath Ledger','Aaron Eckhart'],desc:'Batman raises the stakes in his war on crime, but the Joker — a criminal mastermind with a twisted sense of humour — plunges Gotham into anarchy.'},
{id:'endgame',title:'Avengers: Endgame',type:'movie',year:2019,dur:'3h 1m',mins:181,age:'PG-13',match:95,rating:8.4,genres:['Action','Adventure','Drama'],cast:['Robert Downey Jr.','Chris Evans','Scarlett Johansson'],desc:'After the devastating events of Infinity War, the remaining Avengers assemble once more to reverse Thanos\u2019 actions and restore balance to the universe.'},
{id:'joker',title:'Joker',type:'movie',year:2019,dur:'2h 2m',mins:122,age:'R',match:93,rating:8.4,genres:['Crime','Drama','Thriller'],cast:['Joaquin Phoenix','Robert De Niro','Zazie Beetz'],desc:'A failed comedian, isolated and disregarded by society, begins a slow descent into madness as he transforms into the criminal mastermind known as the Joker.'},
{id:'parasite',title:'Parasite',type:'movie',year:2019,dur:'2h 12m',mins:132,age:'R',match:96,rating:8.5,genres:['Thriller','Drama','Comedy'],cast:['Song Kang-ho','Lee Sun-kyun','Cho Yeo-jeong'],desc:'Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.'},
{id:'rrr',title:'RRR',type:'movie',year:2022,dur:'3h 7m',mins:187,age:'PG-13',match:97,rating:7.8,genres:['Action','Drama'],cast:['N. T. Rama Rao Jr.','Ram Charan','Alia Bhatt'],desc:'A fearless revolutionary and an officer in the British Raj forge an unbreakable bond, then clash in an epic battle against colonial rule in 1920s India.'},
{id:'strangerthings',title:'Stranger Things',type:'tv',year:2016,dur:'5 Seasons',mins:51,age:'TV-14',match:98,rating:8.6,genres:['Sci-Fi','Drama','Horror'],cast:['Millie Bobby Brown','Finn Wolfhard','David Harbour'],desc:'When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces and one strange little girl.'},
{id:'moneyheist',title:'Money Heist',type:'tv',year:2017,dur:'5 Parts',mins:50,age:'TV-MA',match:95,rating:8.2,genres:['Crime','Drama','Thriller'],cast:['Úrsula Corberó','Álvaro Morte','Pedro Alonso'],desc:'A criminal mastermind known as The Professor plans the biggest heist in recorded history: printing billions of euros inside the Royal Mint of Spain.'},
{id:'squidgame',title:'Squid Game',type:'tv',year:2021,dur:'3 Seasons',mins:55,age:'TV-MA',match:96,rating:8.0,genres:['Thriller','Drama','Action'],cast:['Lee Jung-jae','Park Hae-soo','Jung Ho-yeon'],desc:'Hundreds of cash-strapped players accept a strange invitation to compete in children\u2019s games for a tempting prize — with deadly high stakes.'},
{id:'witcher',title:'The Witcher',type:'tv',year:2019,dur:'4 Seasons',mins:60,age:'TV-MA',match:92,rating:8.0,genres:['Fantasy','Action','Drama'],cast:['Henry Cavill','Anya Chalotra','Freya Allan'],desc:'Geralt of Rivia, a mutated monster-hunter for hire, struggles to find his place in a world where people often prove more wicked than beasts.'},
{id:'peakyblinders',title:'Peaky Blinders',type:'tv',year:2013,dur:'6 Seasons',mins:60,age:'TV-MA',match:97,rating:8.8,genres:['Crime','Drama'],cast:['Cillian Murphy','Tom Hardy','Helen McCrory'],desc:'A notorious gang in 1900s Birmingham, led by the fierce Tommy Shelby, means to rise from the backstreets to the top of the world — whatever it takes.'}
];
const byId=id=>TITLES.find(t=>t.id===id);
const PROFILES=[
{name:'Darshan',emoji:'🦁',cls:'darshan'},
{name:'Family',emoji:'😀',cls:'family'},
{name:'Kids',emoji:'🧒',cls:'kids'},
{name:'Guest',emoji:'🙂',cls:'guest'}];
let myList=JSON.parse(localStorage.getItem('nf-mylist')||'[]');
let liked=JSON.parse(localStorage.getItem('nf-liked')||'[]');
let currentProfile=PROFILES[0];

function toast(msg){const t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('show'),2600);}
function saveList(){localStorage.setItem('nf-mylist',JSON.stringify(myList));localStorage.setItem('nf-liked',JSON.stringify(liked));}

/* Profiles */
const profileRow=document.getElementById('profileRow');
PROFILES.forEach(p=>{
  const b=document.createElement('button');b.className='profile';
  b.innerHTML=`<div class="tile ${p.cls}">${p.emoji}</div><span>${p.name}</span>`;
  b.onclick=()=>selectProfile(p);
  profileRow.appendChild(b);
});
function selectProfile(p){
  currentProfile=p;
  const av=document.getElementById('navAvatar');
  av.className='avatar tile '+p.cls;av.textContent=p.emoji;
  document.getElementById('profiles').classList.add('hide');
  toast(`Welcome back, ${p.name}! 🍿`);
}
document.getElementById('navAvatar').onclick=()=>document.getElementById('profiles').classList.remove('hide');

/* Cards */
function cardHTML(t){
  const inList=myList.includes(t.id),isLiked=liked.includes(t.id);
  return `<div class="card" data-id="${t.id}">
    <img src="${P}${t.id}.jpg" alt="${t.title}" loading="lazy">
    <div class="card-info">
      <div class="card-actions">
        <button class="round play" data-act="play" title="Play">▶</button>
        <button class="round" data-act="list" title="${inList?'Remove from My List':'Add to My List'}">${inList?'✓':'+'}</button>
        <button class="round ${isLiked?'liked':''}" data-act="like" title="I like this">👍</button>
        <span class="spacer"></span>
        <button class="round" data-act="info" title="More info">⌄</button>
      </div>
      <div class="card-title">${t.title}</div>
      <div class="card-meta"><span class="match">${t.match}% Match</span><span class="age">${t.age}</span><span>${t.dur}</span><span>⭐ ${t.rating.toFixed(1)}</span></div>
      <div class="card-genres">${t.genres.join('<i>•</i>')}</div>
    </div>
  </div>`;
}
function bindCards(scope){
  scope.querySelectorAll('.card,.top10-card').forEach(card=>{
    card.onclick=e=>{
      const t=byId(card.dataset.id);
      const act=e.target.closest('[data-act]')?.dataset.act;
      if(act==='play')openPlayer(t);
      else if(act==='list')toggleList(t);
      else if(act==='like')toggleLike(t);
      else openModal(t);
    };
  });
}
function toggleList(t){
  if(myList.includes(t.id)){myList=myList.filter(x=>x!==t.id);toast(`Removed "${t.title}" from My List`);}
  else{myList.push(t.id);toast(`Added "${t.title}" to My List ✓`);}
  saveList();renderRows();refreshGridIfOpen();
}
function toggleLike(t){
  if(liked.includes(t.id)){liked=liked.filter(x=>x!==t.id);toast(`Removed your rating for "${t.title}"`);}
  else{liked.push(t.id);toast(`You liked "${t.title}" 👍 We'll recommend more like this.`);}
  saveList();renderRows();refreshGridIfOpen();
}

/* Rows */
const ROWS=[
{title:'Trending Now',ids:['dune2','squidgame','johnwick4','strangerthings','rrr','spiderverse','moneyheist','oppenheimer']},
{title:'Top 10 in India Today',top10:true,ids:['rrr','squidgame','dune2','moneyheist','johnwick4','strangerthings','endgame','peakyblinders','spiderverse','witcher']},
{title:'Blockbuster Movies',ids:['endgame','darkknight','interstellar','dune2','johnwick4','inception','rrr','spiderverse']},
{title:'Binge-Worthy TV Shows',ids:['strangerthings','moneyheist','squidgame','witcher','peakyblinders']},
{title:'Critically Acclaimed',ids:['darkknight','parasite','oppenheimer','joker','inception','interstellar','peakyblinders','spiderverse']}
];
function renderRows(){
  const main=document.getElementById('homeView');
  let html=ROWS.map((r,i)=>`<section class="row"><h2>${r.title}</h2>
    <div class="row-wrap">
      <button class="arrow left" onclick="scrollRow(${i},-1)">‹</button>
      <div class="row-scroll" id="row-${i}">${r.ids.map((id,n)=>r.top10
        ?`<div class="top10-card" data-id="${id}"><div class="top10-num">${n+1}</div><img src="${P}${id}.jpg" alt="${byId(id).title}" loading="lazy"></div>`
        :cardHTML(byId(id))).join('')}</div>
      <button class="arrow right" onclick="scrollRow(${i},1)">›</button>
    </div></section>`).join('');
  html+=`<section class="row" id="myListRow"><h2>My List</h2>
    ${myList.length?`<div class="row-wrap"><div class="row-scroll">${myList.map(id=>cardHTML(byId(id))).join('')}</div></div>`
    :`<p class="empty-msg">Your list is empty. Hover any title and tap <b>+</b> to add it here.</p>`}</section>`;
  main.innerHTML=html;
  bindCards(main);
}
function scrollRow(i,dir){const el=document.getElementById('row-'+i);el.scrollBy({left:dir*el.clientWidth*0.85,behavior:'smooth'});}

/* Hero */
const FEATURED=['dune2','strangerthings','rrr','squidgame','johnwick4'];
let heroIdx=0,heroTimer=null;
function renderHero(){
  const t=byId(FEATURED[heroIdx]);
  document.getElementById('hero').innerHTML=`
    <img class="hero-img" src="${P}${t.id}.jpg" alt="${t.title}">
    <div class="hero-content">
      <div class="hero-kicker"><span class="n">N</span> ${t.type==='tv'?'SERIES':'FILM'}</div>
      <h1>${t.title}</h1>
      <div class="hero-meta"><span class="match">${t.match}% Match</span><span>${t.year}</span><span class="age">${t.age}</span><span>${t.dur}</span><span class="hd">HD</span><span>⭐ ${t.rating.toFixed(1)}</span></div>
      <p>${t.desc}</p>
      <div class="hero-btns">
        <button class="btn btn-play" onclick="openPlayer(byId('${t.id}'))">▶ Play</button>
        <button class="btn btn-info" onclick="openModal(byId('${t.id}'))">ⓘ More Info</button>
      </div>
    </div>
    <div class="hero-age">${t.age}</div>
    <div class="hero-dots">${FEATURED.map((_,i)=>`<button class="${i===heroIdx?'on':''}" onclick="goHero(${i})" aria-label="Featured ${i+1}"></button>`).join('')}</div>`;
}
function goHero(i){heroIdx=i;renderHero();restartHero();}
function restartHero(){clearInterval(heroTimer);heroTimer=setInterval(()=>{heroIdx=(heroIdx+1)%FEATURED.length;renderHero();},7000);}

/* Nav filters + search */
let gridMode=null;
function showGrid(title,titles){
  gridMode={title,titles};
  document.getElementById('homeView').style.display='none';
  document.getElementById('hero').style.display='none';
  const g=document.getElementById('gridView');g.style.display='block';
  g.innerHTML=`<h2>${title}</h2>${titles.length?`<div class="grid">${titles.map(cardHTML).join('')}</div>`:`<p class="empty-msg">Nothing here yet. Explore titles and tap <b>+</b> to build your list.</p>`}`;
  bindCards(g);window.scrollTo({top:0});
}
function refreshGridIfOpen(){if(gridMode)showGrid(gridMode.title,gridMode.titles.map(t=>byId(t.id)).filter(t=>gridMode.title!=='My List'||myList.includes(t.id)));}
function showHome(){
  gridMode=null;
  document.getElementById('gridView').style.display='none';
  document.getElementById('homeView').style.display='block';
  document.getElementById('hero').style.display='block';
  document.querySelectorAll('#navLinks li').forEach(li=>li.classList.toggle('active',li.dataset.filter==='home'));
  window.scrollTo({top:0,behavior:'smooth'});
}
document.querySelectorAll('#navLinks li').forEach(li=>{
  li.onclick=()=>{
    document.querySelectorAll('#navLinks li').forEach(x=>x.classList.remove('active'));
    li.classList.add('active');
    const f=li.dataset.filter;
    if(f==='home')showHome();
    else if(f==='tv')showGrid('TV Shows',TITLES.filter(t=>t.type==='tv'));
    else if(f==='movie')showGrid('Movies',TITLES.filter(t=>t.type==='movie'));
    else if(f==='new')showGrid('New & Popular',TITLES.filter(t=>t.year>=2022));
    else if(f==='mylist')showGrid('My List',myList.map(byId));
  };
});
const searchBox=document.getElementById('searchBox'),searchInput=document.getElementById('searchInput');
document.getElementById('searchBtn').onclick=()=>{searchBox.classList.toggle('open');if(searchBox.classList.contains('open'))searchInput.focus();};
searchInput.addEventListener('input',()=>{
  const q=searchInput.value.trim().toLowerCase();
  if(!q){showHome();return;}
  const hits=TITLES.filter(t=>(t.title+' '+t.genres.join(' ')+' '+t.cast.join(' ')).toLowerCase().includes(q));
  showGrid(`Results for "${searchInput.value.trim()}"`,hits);
});

/* Notifications */
const NOTIFS=[
{id:'dune2',text:'<b>New arrival</b><br>Dune: Part Two is now streaming in HD.'},
{id:'squidgame',text:'<b>Top 10 in India</b><br>Squid Game is trending at #2 today.'},
{id:'rrr',text:'<b>Because you watched action</b><br>RRR — 97% match for you.'}];
document.getElementById('notifPanel').innerHTML=NOTIFS.map(n=>`<div class="notif" data-id="${n.id}"><img src="${P}${n.id}.jpg" alt=""><p>${n.text}</p></div>`).join('');
document.getElementById('bellBtn').onclick=e=>{e.stopPropagation();document.getElementById('notifPanel').classList.toggle('open');};
document.addEventListener('click',e=>{if(!e.target.closest('#notifPanel'))document.getElementById('notifPanel').classList.remove('open');});
document.querySelectorAll('.notif').forEach(n=>n.onclick=()=>{document.getElementById('notifPanel').classList.remove('open');openModal(byId(n.dataset.id));});

/* Modal */
function openModal(t){
  const inList=myList.includes(t.id);
  document.getElementById('modalBox').innerHTML=`
    <button class="modal-close" onclick="closeModal()">✕</button>
    <div class="modal-hero"><img src="${P}${t.id}.jpg" alt="${t.title}">
      <div class="modal-hero-content"><h2>${t.title}</h2>
        <div class="hero-btns">
          <button class="btn btn-play" onclick="closeModal();openPlayer(byId('${t.id}'))">▶ Play</button>
          <button class="round" style="width:44px;height:44px;font-size:20px" title="${inList?'Remove from My List':'Add to My List'}" onclick="toggleList(byId('${t.id}'));openModal(byId('${t.id}'))">${inList?'✓':'+'}</button>
        </div>
      </div>
    </div>
    <div class="modal-body">
      <div>
        <div class="meta"><span class="match">${t.match}% Match</span><span>${t.year}</span><span class="age">${t.age}</span><span>${t.dur}</span><span class="hd">HD</span><span>⭐ ${t.rating.toFixed(1)} IMDb</span></div>
        <p>${t.desc}</p>
      </div>
      <div class="modal-side">
        <div><b>Cast: </b>${t.cast.join(', ')}</div>
        <div><b>Genres: </b>${t.genres.join(', ')}</div>
        <div><b>This title is: </b>${t.type==='tv'?'Binge-worthy, Exciting':'Critically Acclaimed, Exciting'}</div>
      </div>
    </div>`;
  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow='hidden';
}
function closeModal(){document.getElementById('modalOverlay').classList.remove('open');document.body.style.overflow='';}
document.getElementById('modalOverlay').addEventListener('click',e=>{if(e.target.id==='modalOverlay')closeModal();});

/* Player */
let playerState=null;
function fmt(s){s=Math.max(0,Math.floor(s));const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return (h?h+':':'')+String(m).padStart(h?2:1,'0')+':'+String(x).padStart(2,'0');}
function openPlayer(t){
  const total=t.mins*60;
  playerState={t,total,pos:Math.floor(total*0.04),playing:true,timer:null};
  const pl=document.getElementById('player');
  pl.innerHTML=`
    <img class="bg" src="${P}${t.id}.jpg" alt="${t.title}">
    <div class="shade"></div>
    <div class="player-top">
      <button class="back-btn" onclick="closePlayer()" title="Back">←</button>
      <span class="now-badge">NOW PLAYING</span>
      <span class="player-title">${t.title}${t.type==='tv'?' · S1:E1':''}</span>
    </div>
    <button class="big-play" onclick="togglePlay()">▶</button>
    <div class="player-bottom">
      <div class="progress" id="progressBar"><div class="progress-fill" id="progressFill"></div></div>
      <div class="controls">
        <button id="playBtn" onclick="togglePlay()" title="Play/Pause">⏸</button>
        <button onclick="skip(-10)" title="Back 10 seconds">↺</button>
        <button onclick="skip(10)" title="Forward 10 seconds">↻</button>
        <button class="vol" onclick="toast('Volume 🔊 (demo player)')" title="Volume">🔊</button>
        <span class="time" id="timeLabel"></span>
        <span class="spacer"></span>
        <button onclick="toast('Subtitles: English [CC]')" title="Subtitles" style="font-size:19px">💬</button>
        <button onclick="toggleFullscreen()" title="Fullscreen">⛶</button>
      </div>
    </div>`;
  pl.classList.add('open','playing');pl.classList.remove('paused');
  document.body.style.overflow='hidden';
  document.getElementById('progressBar').onclick=e=>{
    const r=e.currentTarget.getBoundingClientRect();
    playerState.pos=playerState.total*(e.clientX-r.left)/r.width;updatePlayer();
  };
  pl.querySelector('img.bg').onclick=togglePlay;
  updatePlayer();
  playerState.timer=setInterval(()=>{if(playerState&&playerState.playing){playerState.pos+=1;if(playerState.pos>=playerState.total){playerState.pos=playerState.total;togglePlay(true);}updatePlayer();}},1000);
  toast(`▶ Now playing "${t.title}" (demo player)`);
}
function updatePlayer(){
  if(!playerState)return;
  document.getElementById('progressFill').style.width=(playerState.pos/playerState.total*100)+'%';
  document.getElementById('timeLabel').textContent=fmt(playerState.pos)+' / '+fmt(playerState.total);
}
function togglePlay(forcePause){
  if(!playerState)return;
  playerState.playing=forcePause?false:!playerState.playing;
  const pl=document.getElementById('player');
  pl.classList.toggle('playing',playerState.playing);
  pl.classList.toggle('paused',!playerState.playing);
  document.getElementById('playBtn').textContent=playerState.playing?'⏸':'▶';
}
function skip(s){if(playerState){playerState.pos=Math.min(playerState.total,Math.max(0,playerState.pos+s));updatePlayer();}}
function toggleFullscreen(){
  const pl=document.getElementById('player');
  if(document.fullscreenElement)document.exitFullscreen();
  else if(pl.requestFullscreen)pl.requestFullscreen();
}
function closePlayer(){
  if(playerState)clearInterval(playerState.timer);
  playerState=null;
  const pl=document.getElementById('player');
  pl.classList.remove('open','playing','paused');pl.innerHTML='';
  document.body.style.overflow='';
  if(document.fullscreenElement)document.exitFullscreen();
}
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){closePlayer();closeModal();}
  if(playerState&&e.key===' '&&e.target.tagName!=='INPUT'){e.preventDefault();togglePlay();}
});

/* Nav scroll + init */
window.addEventListener('scroll',()=>document.getElementById('nav').classList.toggle('solid',window.scrollY>40));
renderHero();restartHero();renderRows();
