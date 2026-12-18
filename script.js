const games = [
  {id:7,name:"Stick Shinobi Fighting (MOD, Unlimited Money)",image:"https://an1.com/uploads/posts/2025-01/1737984603_stick-shinobi-fighting.png",linkAndroid:"https://trkoffer.net/cl/i/1xj97k",type:"MOD"},
  {id:6,name:"Tank Busters : Combat de chars",image:"https://cdn-bgp.bluestacks.com/BGP/us/gametiles_com.tank.busters.jpg",linkAndroid:"https://apptrck.net/cl/i/1xj96x",type:"MOD"},
  {id:5,name:"Mini Soccer Star (MOD, Unlimited Coins/Gems) 1.96",image:"https://an1.com/uploads/posts/2026-05/1779246657_mini-soccer-star.png",linkAndroid:"https://appcomplete.org/cl/i/6njp5m",type:"MOD"},
  {id:4,name:"Mob Control v3.23.4 MOD APK (Unlimited Money)",image:"https://www.latestmodapks.com/wp-content/uploads/2023/04/Mob-Control-MOD-APK.jpg",linkAndroid:"https://trckapp.org/cl/i/o4ee1d",type:"MOD"},
  {id:3,name:"NBA 2K26 arcade edition",image:"https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/f6/d1/5f/f6d15fad-828c-2c49-d74c-865f10c728b9/NBA2K25_MTM_App-Store-Screenshots_2796x1290_7_EN.jpg/313x144bb.webp",linkAndroid:"https://applocked.store/cl/i/l77kdg",type:"MOD"},
  {id:2,name:"GTA San Andreas",image:"https://gtandreaspro.com/wp-content/uploads/2024/11/GTA-San-Logo.webp",linkAndroid:"https://applocked.store/cl/i/pqqok2",type:"MOD"},
  {id:1,name:"Marvels Spider-Man: Miles Morales APK",image:"https://m.media-amazon.com/images/M/MV5BZjhiMTJhZjUtOTZkNC00OGVkLThkNjctODQ4MGYzOWU3NGVkXkEyXkFqcGdeQVRoaXJkUGFydHlJbmdlc3Rpb25Xb3JrZmxvdw@@._V1_QL75_UX500_CR0,0,500,281_.jpg",linkAndroid:"https://applocked.store/cl/i/7jjnq9",type:"mobile"}
];

const container=document.getElementById('games-container');
const searchInput=document.getElementById('game-search');
const count=document.getElementById('games-count');
const empty=document.getElementById('no-results');
let activeFilter='all';
let lastFocused=null;

function renderGames(){
  const query=(searchInput.value||'').trim().toLowerCase();
  const visible=games.filter(g=>(activeFilter==='all'||g.type.toLowerCase()===activeFilter)&&g.name.toLowerCase().includes(query));
  container.replaceChildren(...visible.map(game=>{
    const card=document.createElement('button');
    card.className='game-card';card.type='button';
    card.setAttribute('aria-label',`View details for ${game.name}`);
    card.innerHTML=`
      <span class="game-media">
        <img src="${game.image}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer">
        <span class="badge ${game.type.toLowerCase()}">${game.type}</span>
      </span>
      <span class="game-info">
        <h3></h3>
        <span class="game-meta"><span>Android</span><span>Partner link</span></span>
        <span class="get-btn">View download</span>
        <span class="partner-note">Sponsored step may apply</span>
      </span>`;
    card.querySelector('h3').textContent=game.name;
    card.addEventListener('click',()=>openSheet(game));
    return card;
  }));
  count.textContent=`${visible.length} game${visible.length===1?'':'s'}`;
  empty.hidden=visible.length!==0;
}

const backdrop=document.getElementById('sheet-backdrop');
function openSheet(game){
  lastFocused=document.activeElement;
  document.getElementById('sheet-image').src=game.image;
  document.getElementById('sheet-image').alt=`${game.name} artwork`;
  document.getElementById('sheet-title').textContent=game.name;
  document.getElementById('sheet-type').textContent=game.type;
  document.getElementById('locker-fallback').href=game.linkAndroid;
  document.getElementById('sheet-continue').dataset.href=game.linkAndroid;
  document.getElementById('locker-frame-wrap').hidden=true;
  document.getElementById('locker-frame').removeAttribute('src');
  document.getElementById('sheet-continue').hidden=false;
  document.querySelector('.sheet-media').hidden=false;
  document.querySelector('.sheet-sub').hidden=false;
  document.getElementById('sheet-cancel').hidden=false;
  document.getElementById('partner-domain').textContent=new URL(game.linkAndroid).hostname;
  backdrop.hidden=false;
  document.body.style.overflow='hidden';
  document.getElementById('sheet-close').focus();
}
function closeSheet(){
  backdrop.hidden=true;
  document.body.style.overflow='';
  if(lastFocused) lastFocused.focus();
}
document.getElementById('sheet-close').addEventListener('click',closeSheet);
document.getElementById('sheet-cancel').addEventListener('click',closeSheet);
backdrop.addEventListener('click',e=>{if(e.target===backdrop)closeSheet()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!backdrop.hidden)closeSheet()});
searchInput.addEventListener('input',renderGames);
document.querySelectorAll('.chip').forEach(chip=>chip.addEventListener('click',()=>{
  document.querySelectorAll('.chip').forEach(c=>c.classList.remove('active'));
  chip.classList.add('active');activeFilter=chip.dataset.filter;renderGames();
}));

// Keep the TikTok in-app-browser guidance, without blocking the page permanently.
const ua=navigator.userAgent||'';
if(/TikTok|musical_ly|ByteDance/i.test(ua)){
  const overlay=document.getElementById('tiktok-overlay');
  overlay.hidden=false;
  document.getElementById('copy-link').addEventListener('click',async e=>{
    try{await navigator.clipboard.writeText(location.href);e.currentTarget.textContent='Link copied ✓';}
    catch{e.currentTarget.textContent='Copy this page URL from the address bar';}
  });
}
renderGames();


document.getElementById('sheet-continue').addEventListener('click',e=>{
  const wrap=document.getElementById('locker-frame-wrap');
  const frame=document.getElementById('locker-frame');
  frame.src=e.currentTarget.dataset.href;
  wrap.hidden=false;
  e.currentTarget.hidden=true;
  document.querySelector('.sheet-media').hidden=true;
  document.querySelector('.sheet-sub').hidden=true;
  document.getElementById('sheet-cancel').hidden=true;
});
