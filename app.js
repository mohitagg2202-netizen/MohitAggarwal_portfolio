
// Mohit Portfolio App — static, zero-dependency
const state = {
  posts: [],
  vertical: 'All',
  search: '',
  sort: 'date-desc'
};

const $ = sel => document.querySelector(sel);
const $$ = sel => document.querySelectorAll(sel);

async function loadPosts(){
  try{
    const res = await fetch('content/posts.json?ts=' + Date.now());
    const data = await res.json();
    state.posts = data.posts || [];
    renderTabs(data.verticals || []);
    render();
  }catch(e){
    console.error('Failed to load posts.json', e);
    $('.grid').innerHTML = '<div class="banner">Create <code>content/posts.json</code> to populate your portfolio.</div>';
  }
}

function renderTabs(verticals){
  const tabs = ['All', ...verticals];
  const el = $('.tabs');
  el.innerHTML = '';
  tabs.forEach(v=>{
    const t = document.createElement('button');
    t.className = 'tab' + (state.vertical===v?' active':'');
    t.textContent = v;
    t.addEventListener('click', ()=>{state.vertical=v; document.querySelectorAll('.tab').forEach(x=>x.classList.remove('active')); t.classList.add('active'); render();});
    el.appendChild(t);
  });
}

function render(){
  const grid = $('.grid');
  const q = state.search.trim().toLowerCase();
  let rows = state.posts.slice();

  // filter
  if(state.vertical!=='All'){
    rows = rows.filter(p=>p.vertical===state.vertical);
  }
  if(q){
    rows = rows.filter(p=> (p.title+p.summary+(p.tags||[]).join(' ')).toLowerCase().includes(q));
  }

  // sort
  const sorter = state.sort;
  rows.sort((a,b)=>{
    if(sorter==='date-desc') return (b.date||'').localeCompare(a.date||'');
    if(sorter==='date-asc') return (a.date||'').localeCompare(b.date||'');
    if(sorter==='title-asc') return (a.title||'').localeCompare(b.title||'');
    if(sorter==='title-desc') return (b.title||'').localeCompare(a.title||'');
    return 0;
  });

  // render cards
  grid.innerHTML = '';
  if(!rows.length){
    grid.innerHTML = '<div class="banner">No posts match your filters. Adjust search or vertical.</div>';
    return;
  }
  rows.forEach(p=> grid.appendChild(card(p)));
}

function card(p){
  const div = document.createElement('div');
  div.className = 'card';
  div.innerHTML = `
    <div class="card-media">
      <img src="${p.cover_image || 'assets/placeholder.svg'}" alt="${p.title}" style="object-fit:cover;width:100%;height:100%"/>
    </div>
    <div class="card-body">
      <div class="badge">${p.vertical}</div>
      <h3 class="title">${p.title}</h3>
      <div class="meta">
        <span>${fmtDate(p.date)}</span>
        <span>${p.ticker ? p.ticker : ''}</span>
      </div>
      <p style="color:#cbd5e1;margin:0">${p.summary || ''}</p>
      <div class="tags">${(p.tags||[]).map(t=>`<span class="tag">${t}</span>`).join('')}</div>
      <div class="card-actions">
        <a class="btn primary" href="#post/${encodeURIComponent(p.id)}">Open</a>
        ${ (p.files||[]).length ? `<a class="btn" href="${p.files[0].path}" download>Download</a>` : '' }
      </div>
    </div>
  `;
  return div;
}

function fmtDate(d){
  if(!d) return '';
  try{
    const dt = new Date(d + 'T00:00:00Z');
    return dt.toLocaleDateString(undefined, { year:'numeric', month:'short', day:'2-digit' });
  }catch{return d}
}

// Router (hash-based)
window.addEventListener('hashchange', handleRoute);
function handleRoute(){
  const h = location.hash.slice(1);
  if(h.startsWith('post/')){
    const id = decodeURIComponent(h.replace('post/',''));
    const p = state.posts.find(x=>x.id===id);
    if(p) openModal(p);
  }
}

function openModal(p){
  const modal = $('.modal');
  const body = $('#modalBody');
  modal.classList.add('open');
  body.innerHTML = `
    <div>
      <div class="badge">${p.vertical}</div>
      <h2 style="margin:8px 0 10px 0">${p.title}</h2>
      <div class="meta"><span>${fmtDate(p.date)}</span><span>${p.ticker? p.ticker : ''}</span></div>
      <div style="margin-top:12px">${p.body_html || ''}</div>
      ${ (p.embeds||[]).map(e=>`
        <div class="embed" style="margin-top:12px">
          <iframe src="${e.url}" title="${e.label}" width="100%" height="100%" frameborder="0" allowfullscreen></iframe>
        </div>`).join('')
      }
    </div>
    <aside>
      <div class="banner"><strong>Files</strong><div style="font-size:12px;color:#94a3b8">Downloads & viewers</div></div>
      <div style="display:flex;flex-direction:column;gap:10px">
        ${(p.files||[]).map(f=>`<a class="btn" href="${f.path}" download>${f.label}</a>`).join('')}
        ${(p.embeds||[]).map(e=>`<a class="btn" href="${e.url}" target="_blank" rel="noopener">Open: ${e.label}</a>`).join('')}
      </div>
      <div class="banner notice">Tip: For live web viewing of PPTX/XLSX, upload files so they have a public URL, then use Office Web Viewer:<br>
        <code>https://view.officeapps.live.com/op/embed.aspx?src=YOUR_PUBLIC_FILE_URL</code>
      </div>
    </aside>
  `;
}
$('.modal-close').addEventListener('click', ()=>$('.modal').classList.remove('open'));

// Controls
$('.search').addEventListener('input', (e)=>{state.search = e.target.value; render();});
$('#sort').addEventListener('change', (e)=>{state.sort = e.target.value; render();});

loadPosts();
handleRoute();
