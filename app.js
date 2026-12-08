const state = {
  currentView: 'overview',
  theme: 'dark',
  user: {
    name: 'Aymira Yönetim',
    handle: 'aymira',
    role: 'Admin',
    department: 'Yönetim'
  },
  rooms: [],
  tasks: [
    { id: '1', code: 'cleaning', title: '305 numaralı oda temizliği', status: 'in_progress', priority: 'high', assigned_to: 'Kat Hizmetleri', time: '14:30' },
    { id: '2', code: 'technical_service', title: 'Banyo bakım kontrolü', status: 'review', priority: 'high', assigned_to: 'Ahmet Y.', time: '16:00' },
    { id: '3', code: 'administrative', title: 'Günlük operasyon raporunu hazırla', status: 'todo', priority: 'medium', assigned_to: 'Zeynep K.', time: '18:00' },
    { id: '4', code: 'cleaning', title: '203 numaralı oda kontrolü', status: 'todo', priority: 'medium', assigned_to: 'Ayşe M.', time: '19:30' },
    { id: '5', code: 'housekeeping', title: 'Lobi düzenlemesi tamamlandı', status: 'done', priority: 'low', assigned_to: 'Mehmet S.', time: '12:00' }
  ],
  repairs: [
    { id: 'R-1', product: 'Asansör A Blok', type: 'scheduled_maintenance', location: 'Merkez Blok', priority: 'high', status: 'open', reported_by: 'Güvenlik', date: '14 Kas' },
    { id: 'R-2', product: 'Klima Arızası', type: 'breakdown', location: 'Oda 204', priority: 'high', status: 'in_progress', reported_by: 'Housekeeping', date: '15 Kas' },
    { id: 'R-3', product: 'Banyo Musluk Contası', type: 'breakdown', location: 'Oda 108', priority: 'medium', status: 'open', reported_by: 'Ayşe M.', date: '15 Kas' },
    { id: 'R-4', product: 'Kazan Dairesi Periyodik Bakım', type: 'scheduled_maintenance', location: 'Bodrum Kat', priority: 'medium', status: 'resolved', reported_by: 'Teknik Servis', date: '10 Kas' }
  ],
  complaints: [
    { id: 'C-1', guest: 'John Doe', room: '302', contact: '+90 555 123 4567', category: 'technology', title: 'Wi-Fi sürekli kopuyor', status: 'open', date: 'Bugün 09:15' },
    { id: 'C-2', guest: 'Fatma Hanım', room: '205', contact: 'fatma@example.com', category: 'room_service', title: 'Sıcak su geç geliyor', status: 'in_progress', date: 'Dün 21:40' },
    { id: 'C-3', guest: 'Can Yılmaz', room: '112', contact: '+90 532 987 6543', category: 'noise', title: 'Yan odadan yüksek ses', status: 'resolved', date: '13 Kas' }
  ],
  notices: [
    { id: 'N-1', sender: 'Genel Müdür', title: 'Haftalık Koordinasyon Toplantısı', message: 'Tüm departman şefleri saat 15:00\'te toplantı salonunda hazır bulunsun.', expires: '18 saat kaldı' },
    { id: 'N-2', sender: 'Teknik Servis', title: 'Su Kesintisi Uyarısı', message: 'Yarın 04:00 - 05:00 saatleri arasında hidrofor bakımı yapılacaktır.', expires: '11 saat kaldı' },
    { id: 'N-3', sender: 'İnsan Kaynakları', title: 'Sağlık Raporu Yenilemeleri', message: 'Belge geçerliliği dolan personellerin İK ile ivedi iletişime geçmesi rica olunur.', expires: '23 saat kaldı' }
  ],
  lostFound: [
    { id: 'LF-1', type: 'found', item: 'Apple AirPods Pro', location: 'Lobi Dinlenme Alanı', guest: 'Bilinmiyor', status: 'unclaimed', date: 'Bugün 10:20' },
    { id: 'LF-2', type: 'lost', item: 'Siyah Deri Cüzdan', location: 'Restoran', guest: 'Meltem Arslan (+90 533 111 2233)', status: 'owner_found', date: 'Dün 19:00' },
    { id: 'LF-3', type: 'found', item: 'Güneş Gözlüğü (Ray-Ban)', location: 'Havuz Kenarı', guest: 'Oda 404', status: 'returned', date: '14 Kas' }
  ],
  inventory: [
    { id: 'I-1', name: 'Otel Şampuanı 50ml', category: 'Sarf', stock: 32, min: 50, unit: 'adet', alert: true },
    { id: 'I-2', name: 'Banyo Havlusu', category: 'Tekstil', stock: 120, min: 40, unit: 'adet', alert: false },
    { id: 'I-3', name: 'Fön Makinesi Demirbaş', category: 'Demirbaş', stock: 12, min: 5, unit: 'adet', alert: false },
    { id: 'I-4', name: 'Minibar Su 0.5L', category: 'Minibar', stock: 45, min: 80, unit: 'adet', alert: true },
    { id: 'I-5', name: 'Tuvalet Kağıdı (3 Kat)', category: 'Sarf', stock: 210, min: 100, unit: 'rulo', alert: false },
    { id: 'I-6', name: 'LED Ampul E27', category: 'Teknik', stock: 18, min: 20, unit: 'adet', alert: true }
  ],
  activeRoomChecklist: null
};

// --- Generate 84 Rooms (4 Suites, 2 Accessible, 78 Standard) ---
function init84Rooms() {
  const rooms = [];
  let roomCount = 0;
  const statuses = ['available', 'occupied', 'cleaning', 'dirty', 'inspected'];

  for (let floor = 1; floor <= 4; floor++) {
    for (let r = 1; r <= 21; r++) {
      roomCount++;
      const num = `${floor}${r < 10 ? '0' + r : r}`;
      let type = 'Standard';
      if (roomCount <= 4) type = 'Suite';
      else if (roomCount === 5 || roomCount === 6) type = 'Engelli';

      // Pick a realistic status distribution
      let status = 'available';
      if (roomCount % 7 === 0) status = 'dirty';
      else if (roomCount % 5 === 0) status = 'occupied';
      else if (roomCount % 9 === 0) status = 'cleaning';
      else if (roomCount % 11 === 0) status = 'inspected';

      rooms.push({
        id: `room-${num}`,
        number: num,
        type: type,
        floor: floor,
        status: status,
        checklist: [
          { name: 'Havlu sayısı kontrolü (4 adet)', checked: status === 'available' || status === 'inspected', missing: false, broken: false },
          { name: 'Şampuan & duş jeli dolduruldu', checked: status === 'available' || status === 'inspected', missing: false, broken: false },
          { name: 'Tuvalet kağıdı tamam', checked: status === 'available' || status === 'inspected', missing: false, broken: false },
          { name: 'Fön makinesi çalışıyor', checked: true, missing: false, broken: false },
          { name: 'Yatak çarşafları yenilendi', checked: status === 'available', missing: false, broken: false },
          { name: 'Minibar kontrol & tamamlama', checked: true, missing: false, broken: false },
          { name: 'Banyo ve zemin dezenfekte edildi', checked: status === 'available', missing: false, broken: false }
        ]
      });
    }
  }
  state.rooms = rooms;
}

const KEY='aymira-portal-pastel-v1';
try { const saved=JSON.parse(localStorage.getItem(KEY)); if(saved){for(const k of ['rooms','tasks','repairs','complaints','notices','lostFound','inventory']) if(Array.isArray(saved[k])) state[k]=saved[k];} } catch(e){console.warn('Kayıt okunamadı',e)}
if(!state.rooms.length)init84Rooms();
function save(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){toast('Tarayıcı depolaması kullanılamıyor')}}
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>String(Date.now())+'-'+Math.random().toString(36).slice(2,6);
const labels={checklist:'Checklist',board:'Görev Panosu',dashboard:'Genel Bakış',schedule:'Durum Takibi',assign:'Görev Ata',housekeeping:'Housekeeping',tasks:'Görevler',repairs:'Arıza ve Bakım',inventory:'Stok ve Tedarik',complaints:'Şikayetler',notices:'Duyuru Panosu',lostFound:'Kayıp ve Bulunan',messages:'Mesajlar',settings:'Ayarlar'};
const navIconPaths={
 board:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
 dashboard:'<rect x="3" y="3" width="7" height="18" rx="1"/><rect x="14" y="3" width="7" height="18" rx="1"/>',
 schedule:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18M8 14h3M14 14h3"/>',
 housekeeping:'<path d="M3 21v-9M21 21V12M3 16h18M5 9V6h14v3M5 9h14a2 2 0 0 1 2 2v5H3v-5a2 2 0 0 1 2-2Z"/>',
 tasks:'<rect x="4" y="4" width="16" height="16" rx="2"/><path d="m8 12 3 3 5-6"/>',
 repairs:'<path d="m14 6 4-4 4 4-4 4M6 14l-4 4 4 4 4-4M7 17 17 7M4 4l16 16"/>',
 inventory:'<path d="m12 3 9 5-9 5-9-5 9-5ZM3 8v9l9 5 9-5V8M12 13v9"/>',
 complaints:'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>',
 notices:'<circle cx="12" cy="12" r="9"/><path d="M12 3v9l6 6"/>',
 lostFound:'<circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/>',
 messages:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="m3 7 9 7 9-7"/>',
 settings:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1"/>'
};
const icons=Object.fromEntries(Object.entries(navIconPaths).map(([k,p])=>[k,'<svg class="nav-svg" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.9" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>']));
let view='dashboard',query='',roomFilter='all',inventoryFilter='all';
const $=id=>document.getElementById(id);
function toast(message){const t=$('toast');t.textContent=message;t.style.display='block';clearTimeout(window._toast);window._toast=setTimeout(()=>t.style.display='none',2600)}
function nav(){
const groups=[['İletişim ve görevler',[['notices','Duyuru Panosu','Tüm ekibe duyuru paylaşın'],['assign','Görev Ata','Kişiye veya ekibe görev verin'],['tasks','Görevler','Size atanan ve sürekli görevler'],['schedule','Durum Takibi','Görevlerin haftalık durumu'],['messages','Mesajlar','Yazışma ve sistem bildirimleri']]],['Bakım ve hizmet',[['repairs','Arıza ve Bakım','Arıza kaydı ve planlı bakım'],['complaints','Şikayetler','Misafir şikayetlerini takip edin'],['lostFound','Kayıp ve Bulunan','Eşya kayıtları tek listede']]],['Otel operasyonu',[['housekeeping','Housekeeping','Oda durumlarını izleyin'],['checklist','Checklist','Vardiya temizlik listesi'],['inventory','Stok ve Tedarik','Kritik eşik ve tedarik süresi']]]];
const item=([k,n,d])=>'<button class="hotel-menu-item '+(view===k?'selected':'')+'" data-nav="'+k+'"><span class="hotel-menu-icon">'+(icons[k]||icons.tasks)+'</span><span><b>'+n+'</b><small>'+d+'</small></span></button>';
$('nav').innerHTML='<button class="hotel-nav-trigger '+(['dashboard','board'].includes(view)?'selected':'')+'" data-nav="dashboard">Genel Bakış</button>'+groups.map(([n,items],i)=>'<details class="hotel-group '+(i===0?'wide-menu':'')+'"><summary class="hotel-nav-trigger '+(items.some(x=>x[0]===view)?'selected':'')+'">'+n+' <span>⌄</span></summary><div class="hotel-dropdown">'+items.map(item).join('')+'</div></details>').join('')+'<details class="hotel-group"><summary class="hotel-nav-trigger">⋯</summary><div class="hotel-dropdown">'+item(['board','Görev Panosu','Kanban görünümü'])+item(['settings','Ayarlar','Yerel demo ayarları'])+'</div></details>';
document.querySelectorAll('[data-nav]').forEach(b=>b.onclick=()=>osGo(b.dataset.nav));document.querySelectorAll('.hotel-group').forEach(d=>d.ontoggle=()=>{if(d.open)document.querySelectorAll('.hotel-group').forEach(o=>{if(o!==d)o.open=false})});
}
function toolbar(title,subtitle,button,action){return `<div class="toolbar"><div><h2>${title}</h2><p>${subtitle}</p></div>${button?`<button class="btn" data-add="${action}">＋ ${button}</button>`:''}</div>`}
const statusLabels={todo:'Yapılacak',in_progress:'Devam Ediyor',review:'İncelemede',done:'Tamamlandı',open:'Açık',resolved:'Çözüldü',available:'Müsait',occupied:'Dolu',dirty:'Kirli',cleaning:'Temizleniyor',inspected:'Kontrol Edildi',unclaimed:'Sahibi Bekleniyor',owner_found:'Sahibi Bulundu',returned:'Teslim Edildi'};
const st=s=>statusLabels[s]||s;
const statusBadge=s=>`<span class="status ${esc(s)}">${esc(st(s))}</span>`;
function render(){nav();$('pageTitle').textContent=labels[view];document.body.classList.toggle('board-mode',view==='board');$('pageSubtitle').textContent=view==='board'?'Otel operasyonlarınızı tek ekrandan takip edin':'';$('search').placeholder=view==='board'?'Görevlerde ara...':'Görev, oda, kayıt ara...';const fn={board:renderBoard,dashboard:renderDashboard,schedule:osSchedule,assign:osAssign,housekeeping:renderHousekeeping,checklist:hkChecklist,tasks:osTasks,repairs:hotelRepairs,inventory:hotelStock,complaints:hotelComplaints,notices:osNotices,lostFound:hotelLost,messages:osMessages,settings:renderSettings}[view];$('content').innerHTML=fn();osBind();hotelBind();ckBind();stockBind();document.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>openForm(b.dataset.add));document.querySelectorAll('[data-act]').forEach(b=>b.onclick=()=>act(b.dataset.act,b.dataset.id,b.dataset.value));document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{if(view==='housekeeping')roomFilter=b.dataset.filter;else inventoryFilter=b.dataset.filter;render()});document.querySelectorAll('[data-room]').forEach(b=>b.onclick=()=>roomDialog(b.dataset.room));document.querySelectorAll('[data-task]').forEach(b=>b.onclick=e=>{e.stopPropagation();taskDialog(b.dataset.task)});document.querySelectorAll('.task-card').forEach(card=>{card.ondragstart=e=>e.dataTransfer.setData('text/plain',card.dataset.task);card.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();taskDialog(card.dataset.task)}}});document.querySelectorAll('[data-drop]').forEach(lane=>{lane.ondragover=e=>e.preventDefault();lane.ondrop=e=>{e.preventDefault();const task=state.tasks.find(t=>t.id===e.dataTransfer.getData('text/plain'));if(task){task.status=lane.dataset.drop;save();render();toast('Görev taşındı')}}})}
const match=(...xs)=>xs.some(x=>String(x??'').toLocaleLowerCase('tr').includes(query));
function renderBoard(){
 const lanes=[['todo','Yapılacak','bed'],['in_progress','Devam Ediyor','bell'],['review','Kontrol Bekliyor','shield'],['done','Tamamlandı','check']];
 const icons={
  bed:'<path d="M3 20V8M21 20V8M3 16h18M5 11h14a2 2 0 0 1 2 2v3H3v-3a2 2 0 0 1 2-2ZM6 11V8h12v3"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18M8 14h3M14 14h3"/>',
  check:'<circle cx="12" cy="12" r="9"/><path d="m7.5 12 3 3 6-7"/>',
  alert:'<circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 17h.01"/>',
  bell:'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>',
  shield:'<path d="m12 2 9 4v6c0 5-3 8-9 10-6-2-9-5-9-10V6zM8 12l3 3 5-6"/>'
 };
 const svg=p=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+icons[p]+'</svg>';
 const count=[state.tasks.length,state.tasks.filter(t=>t.status==='in_progress').length,state.tasks.filter(t=>t.status==='done').length,state.tasks.filter(t=>t.status==='review').length];
 const names=['Toplam Görev','Devam Eden','Tamamlanan','Bekleyen'];
 const symbols=['bed','calendar','check','alert'];
 const summary='<div class="stats board-stats">'+names.map((name,i)=>'<div class="stat"><div class="stat-icon">'+svg(symbols[i])+'</div><div class="stat-copy"><strong>'+String(count[i]).padStart(2,'0')+'</strong><span>'+name+'</span></div><svg class="stat-wave" viewBox="0 0 75 35" aria-hidden="true"><path d="M0 30 C15 27 17 6 33 12 S54 27 75 3"/></svg></div>').join('')+'</div>';
 const categoryNames={administrative:'YÖNETİM',cleaning:'KAT HİZMETLERİ',housekeeping:'KAT HİZMETLERİ',technical_service:'TEKNİK SERVİS',customer_request:'MİSAFİR TALEBİ',other:'DİĞER',spa:'HİZMET / SPA'};
 const clock='<svg class="task-clock" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l4 2"/></svg>';
 const columns=lanes.map(([key,title,symbol])=>{
  const tasks=state.tasks.filter(t=>t.status===key&&match(t.title,t.assigned_to,t.code));
  return '<section class="lane" data-drop="'+key+'"><div class="lane-head"><span class="lane-symbol" aria-hidden="true">'+svg(symbol)+'</span><span class="lane-title">'+title+'</span><small>'+String(tasks.length).padStart(2,'0')+'</small></div>'+tasks.map(t=>{
    const category=categoryNames[t.code]||String(t.code||'DİĞER').replaceAll('_',' ').toLocaleUpperCase('tr-TR');
    const pr=t.priority==='high'?'Yüksek':t.priority==='medium'?'Orta':'Düşük';
    return '<article class="task-card" draggable="true" data-task="'+esc(t.id)+'" tabindex="0" role="button" aria-label="'+esc(t.title)+' görev detayını aç" title="Öncelik: '+pr+' · Atanan: '+esc(t.assigned_to)+'"><span class="task-category">'+esc(category)+'</span><h3>'+esc(t.title)+'</h3><div class="card-footer"><span class="task-time">'+clock+esc(t.time||'Bugün')+'</span><button class="tiny-btn" type="button" data-task="'+esc(t.id)+'" aria-label="'+esc(t.title)+' detaylar">•••</button></div></article>';
  }).join('')+(tasks.length?'':'<div class="empty">Bu sütunda görev bulunmuyor</div>')+'<button class="lane-add" type="button" data-add="task">＋ &nbsp;Görev Ekle</button></section>';
 }).join('');
 return summary+toolbar('Operasyon Görevleri','Güncel görevlerinizi 4 sütunda inceleyin.').replace('class="toolbar"','class="toolbar board-toolbar"')+'<div class="board">'+columns+'</div>';
}
function renderDashboard(){const occupied=state.rooms.filter(r=>r.status==='occupied').length;return toolbar('Otelin Güncel Durumu','Operasyonlarını tek ekrandan takip et.')+`<div class="stats"><div class="stat"><span>Toplam Oda</span><strong>${state.rooms.length}</strong></div><div class="stat"><span>Dolu Oda</span><strong>${occupied}</strong></div><div class="stat"><span>Açık Görev</span><strong>${state.tasks.filter(t=>t.status!=='done').length}</strong></div><div class="stat"><span>Bekleyen Arıza</span><strong>${state.repairs.filter(t=>t.status!=='resolved').length}</strong></div></div><div class="panel"><h3>Son Görevler</h3>${state.tasks.slice(0,6).map(t=>`<div class="check-row"><span>${esc(t.title)}</span>${statusBadge(t.status)}<button class="tiny-btn" data-task="${esc(t.id)}">Aç</button></div>`).join('')}</div>`}
function renderSchedule(){return toolbar('Günlük Plan','Görevleri saat ve durumlarına göre görüntüle.','Görev Ekle','task')+`<div class="panel">${state.tasks.filter(t=>match(t.title,t.assigned_to,t.time)).slice().sort((a,b)=>(a.time||'').localeCompare(b.time||'')).map(t=>`<div class="check-row"><b>${esc(t.time||'—')}</b><span>${esc(t.title)} <small>• ${esc(t.assigned_to)}</small></span>${statusBadge(t.status)}<button class="tiny-btn" data-task="${esc(t.id)}">Aç</button></div>`).join('')||'<div class="empty">Kayıt yok</div>'}</div>`}
let hkSelected='204';
const hkStates=[['available','T','Temiz'],['dirty','K','Kirli'],['cleaning','KB','Kontrol bekliyor'],['inspected','KE','Kontrol edildi'],['occupied','RE','Rahatsız etmeyin'],['broken','A','Arızalı']];
function hkStatus(r){return state.repairs.some(x=>x.status!=='resolved'&&String(x.location).trim()==='Oda '+r.number)?'broken':r.status}
function hkInfo(r){return hkStates.find(x=>x[0]===hkStatus(r))||hkStates[0]}
function hkPick(n){hkSelected=String(n);render()}
function hkChange(s){const r=state.rooms.find(x=>x.number===hkSelected);if(!r||hkStatus(r)==='broken')return;r.status=s;save();render()}
function renderHousekeeping(){const rooms=state.rooms.filter(r=>r.floor>=1&&r.floor<=4);const r=rooms.find(x=>x.number===hkSelected)||rooms[0];if(!r)return '<p>Oda bulunamadı.</p>';hkSelected=r.number;const info=hkInfo(r);return osWrap('<div class="hk-legend os-panel">'+hkStates.map(([s,k,n])=>'<span><i class="hk-'+s+'"></i><b>'+k+'</b> '+n+' ('+rooms.filter(x=>hkStatus(x)===s).length+')</span>').join('')+'<b>'+rooms.length+' oda · 4 kat</b></div><div class="hk-layout"><section class="os-panel hk-board">'+[1,2,3,4].map(f=>'<div class="hk-floor"><b>Kat '+f+'</b><div class="hk-rooms">'+rooms.filter(x=>Number(x.floor)===f).sort((a,b)=>Number(a.number)-Number(b.number)).map(x=>{const [s,k,n]=hkInfo(x);return '<button class="hk-room hk-'+s+(x===r?' hk-selected':'')+'" aria-label="Oda '+esc(x.number)+', '+n+'" title="Oda '+esc(x.number)+' · '+n+'" onclick="hkPick('+Number(x.number)+')"><b>'+esc(x.number)+'</b><small>'+k+'</small></button>'}).join('')+'</div></div>').join('')+'</section><section class="os-panel hk-detail"><div class="os-head"><b>Oda '+esc(r.number)+'</b><span class="hk-tag hk-'+info[0]+'">'+info[2]+'</span></div><div class="os-body"><div class="hotel-detail os-row"><span>Oda tipi</span><b>'+esc(({Standard:'Standart',Suite:'Suit oda'})[r.type]||r.type)+'</b></div><div class="hotel-detail os-row"><span>Kat</span><b>'+r.floor+'. kat</b></div><b>Durumu güncelle</b><div class="hk-actions">'+hkStates.slice(0,5).map(([s,k,n])=>'<button class="os-btn '+(info[0]===s?'hk-current':'')+'" '+(info[0]==='broken'?'disabled':'')+' onclick="hkChange(\''+s+'\')">'+n+'</button>').join('')+'</div><button class="os-btn primary" style="width:100%" onclick="osGo(\'checklist\')">Checklist’i aç</button></div></section></div>')}

/* Referans: oda bazlı Checklist, tamam/eksik seçimleri ve vardiya kaydı (yerel demo) */
const checklistDefs=[
 {id:'bed',name:'Yatak düzeni ve çarşaf',group:'ODA GENEL'},
 {id:'bin',name:'Çöp kutusu boşaltıldı',group:'ODA GENEL'},
 {id:'floor',name:'Yatak altı ve zemin temizliği',group:'ODA GENEL'},
 {id:'window',name:'Pencere ve perde kontrolü',group:'ODA GENEL'},
 {id:'shampoo',name:'Şampuan',group:'BANYO',items:['Şampuan']},
 {id:'soap',name:'Sabun',group:'BANYO',items:['Sabun']},
 {id:'paper',name:'Tuvalet kağıdı',group:'BANYO',items:['Tuvalet Kağıdı']},
 {id:'towels',name:'Havlu sayısı (2 adet)',group:'BANYO',items:['Havlu']},
 {id:'dryer',name:'Saç kurutma makinesi',group:'ODADAKİ DEMİRBAŞLAR',device:true},
 {id:'minibar',name:'Minibar: su ve çikolata',group:'ODADAKİ DEMİRBAŞLAR',items:['Su','Çikolata']}
];
const checklistKey='aymira-checklist-front-v2',shiftKey='aymira-shift-front-v2';
function localRead(key,fallback){try{return JSON.parse(localStorage.getItem(key))||fallback}catch(e){return fallback}}
let checklistStore=localRead(checklistKey,{}),shiftStore=localRead(shiftKey,[]);
const exampleShift=[{room:'203',by:'Cansu A.',time:'10:42',missing:[]},{room:'202',by:'Cansu A.',time:'10:05',missing:['Havlu']},{room:'118',by:'Eda A.',time:'09:30',missing:[]}];
function checklistPersist(){try{localStorage.setItem(checklistKey,JSON.stringify(checklistStore));localStorage.setItem(shiftKey,JSON.stringify(shiftStore))}catch(e){toast('Tarayıcıya kaydedilemedi')}}
function ckRoom(){return state.rooms.find(x=>x.number===hkSelected)||state.rooms[0]}
function ckProgress(entry){return checklistDefs.filter(x=>entry.answers[x.id]==='done'||entry.answers[x.id]==='missing').length}

/* Stok ve Tedarik: referans tablo, filtreler, canlı etiketler, yerel satın alma demo akışı */
let stockTab='Tümü',stockPrefill=null;
const stockTypes=['Tümü','Sarf','Tekstil','Minibar','Teknik yedek'];
const stockExamples=[
 {id:'DEMO-STOCK-WATER',name:'Su',category:'Minibar',stock:300,min:200,unit:'adet',lead:2,demo:true},
 {id:'DEMO-STOCK-CHOCOLATE',name:'Çikolata',category:'Minibar',stock:90,min:120,unit:'adet',lead:3,demo:true},
 {id:'DEMO-STOCK-SODA',name:'Meşrubat',category:'Minibar',stock:180,min:150,unit:'adet',lead:2,demo:true}
];
function stockCategory(item){const cat=(item.category||'').toLocaleLowerCase('tr-TR');if(cat.includes('minibar'))return 'Minibar';if(cat.includes('tekstil'))return 'Tekstil';if(cat.includes('teknik')||cat.includes('demirbaş'))return 'Teknik yedek';return 'Sarf'}
function stockState(item){return item.stock<item.min?{name:'Kritik',key:'critical',rank:0}:item.stock<item.min*1.25?{name:'Düşük',key:'low',rank:1}:{name:'Yeterli',key:'enough',rank:2}}
function seedReferenceStock(){
 let added=false;
 for(const x of stockExamples){if(!state.inventory.some(it=>it.id===x.id||it.name===x.name&&it.category===x.category)){state.inventory.push({...x});added=true}}
 if(added)save();
}
seedReferenceStock();
function hotelStock(){
 const all=state.inventory;
 const critical=all.filter(i=>stockState(i).rank===0).length,low=all.filter(i=>stockState(i).rank===1).length;
 const average=all.reduce((n,i)=>n+Number(i.lead||4),0)/(all.length||1);
 const visible=all.filter(i=>(stockTab==='Tümü'||stockCategory(i)===stockTab)&&match(i.name,i.category)).slice().sort((a,b)=>stockTab==='Minibar' && (a.demo||b.demo) ? (stockExamples.findIndex(x=>x.id===a.id)===-1?100:stockExamples.findIndex(x=>x.id===a.id))-(stockExamples.findIndex(x=>x.id===b.id)===-1?100:stockExamples.findIndex(x=>x.id===b.id)) : stockState(a).rank-stockState(b).rank || a.stock/(a.min||1)-b.stock/(b.min||1));
 return osWrap('<div class="stock-screen"><div class="stock-stats">'+[
  ['Takip edilen kalem',all.length,'4 kategori'],
  ['Kritik eşik altında',critical,'Sipariş gerekli'],
  ['Eşiğe yaklaşan',low,'Takipte'],
  ['Ortalama tedarik süresi',average.toLocaleString('tr-TR',{minimumFractionDigits:1,maximumFractionDigits:1})+' gün','Sipariş sonrası']
 ].map((x,i)=>'<div class="stock-stat os-panel"><small>'+x[0]+'</small><strong>'+x[1]+'</strong><span>'+x[2]+'</span></div>').join('')+'</div>'+
 '<div class="stock-controls"><div class="stock-tabs">'+stockTypes.map(n=>'<button class="'+(stockTab===n?'active':'')+'" data-stock-tab="'+n+'">'+n+'</button>').join('')+'</div><button class="os-btn" id="stockAdd">Kalem ekle</button></div>'+
 '<div class="stock-table-wrap os-panel"><table class="stock-table"><thead><tr><th>ÜRÜN</th><th>KATEGORİ</th><th>MEVCUT / KRİTİK EŞİK</th><th>DURUM</th><th>TEDARİK</th><th></th></tr></thead><tbody>'+
 visible.map(item=>{const status=stockState(item),width=Math.min(100,Math.max(0,item.stock/Math.max(1,item.min*2)*100));return '<tr><td class="stock-name"><b>'+esc(item.name)+'</b></td><td>'+esc(stockCategory(item))+'</td><td><span class="stock-numbers">'+item.stock+' / '+item.min+'</span><div class="stock-meter"><span style="width:'+width+'%"></span></div></td><td><span class="stock-chip '+status.key+'">'+status.name+'</span></td><td>'+esc(String(item.lead||4))+' gün</td><td><button class="os-btn stock-purchase" data-stock-assign="'+esc(item.id)+'">Satın almaya ata</button></td></tr>'}).join('')+
 (visible.length?'':'<tr><td colspan="6" class="stock-empty">Bu kategoride ürün bulunamadı.</td></tr>')+'</tbody></table></div><p class="stock-note">Örnek stok ve sipariş işlemleri yalnızca bu tarayıcıda çalışır.</p></div>');
}
function stockAssign(id){
 const item=state.inventory.find(i=>i.id===id);if(!item)return;
 const type=stockState(item);
 stockPrefill={
 title:item.name+' siparişini onayla',
 code:'Stok / tedarik',
 priority:type.rank===0?'high':type.rank===1?'medium':'low',
 assigned_to:'Tüm Satın Alma ekibi',
 description:'Mevcut '+item.stock+' / eşik '+item.min+'. Tedarik süresi '+(item.lead||4)+' gün.'
 };
 osGo('assign');
}
function stockNewItem(){
 openModal('Yeni stok kalemi','<form class="os-modal" id="stockNewForm"><label>Ürün adı<input name="name" required maxlength="100"></label><label>Kategori<select name="category">'+stockTypes.slice(1).map(c=>'<option>'+c+'</option>').join('')+'</select></label><div class="os-fields"><label>Mevcut stok<input name="stock" required type="number" min="0" value="0"></label><label>Kritik eşik<input name="min" required type="number" min="1" value="10"></label></div><label>Tedarik süresi (gün)<input name="lead" type="number" min="1" value="4"></label><div class="os-actions"><button type="button" class="os-btn" id="stockCancel">Vazgeç</button><button class="os-btn red">Kaydet</button></div></form>');
 $('stockCancel').onclick=closeModal;
 $('stockNewForm').onsubmit=e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.target));state.inventory.unshift({id:uid(),name:d.name,category:d.category,stock:Number(d.stock),min:Number(d.min),lead:Number(d.lead),unit:'adet'});save();closeModal();render();toast('Stok kalemi eklendi (yerel demo)')};
}
function stockBind(){
 document.querySelectorAll('[data-stock-tab]').forEach(b=>b.onclick=()=>{stockTab=b.dataset.stockTab;render()});
 document.querySelectorAll('[data-stock-assign]').forEach(b=>b.onclick=()=>stockAssign(b.dataset.stockAssign));
 if($('stockAdd'))$('stockAdd').onclick=stockNewItem;
 const f=$('osAssignForm');if(f&&stockPrefill){
  for(const [k,v] of Object.entries(stockPrefill)){const field=f.elements[k];if(field){field.value=v;if(field.value!==v && field.tagName==='SELECT'){const option=[...field.options].find(x=>x.textContent===v);if(option)field.value=option.value}}}
  stockPrefill=null;
 }
}
function hkChecklist(){
 const r=ckRoom();if(!r)return '<p>Oda bulunamadı.</p>';hkSelected=r.number;
 const entry=checklistStore[r.number]||{answers:{},approved:false},done=ckProgress(entry),missing=checklistDefs.filter(x=>entry.answers[x.id]==='missing');
 const rows=checklistDefs.map((d,i)=>{const selected=entry.answers[d.id]||'';return (i===0||checklistDefs[i-1].group!==d.group?'<div class="ck-section">'+d.group+'</div>':'')+
 '<div class="ck-row"><span>'+esc(d.name)+'</span><div class="ck-switch" role="group" aria-label="'+esc(d.name)+'"><button class="'+(selected==='done'?'selected':'')+'" data-ck-choice="'+d.id+'" data-value="done" '+(entry.approved?'disabled':'')+'>Tamam</button><button class="'+(selected==='missing'?'selected':'')+'" data-ck-choice="'+d.id+'" data-value="missing" '+(entry.approved?'disabled':'')+'>Eksik</button></div></div>'+
 (selected==='missing'&&d.items?'<div class="ck-stock-note">Stok çıkış kaydı oluşturuldu: ana depodan 1 adet düşülecek. (Yerel demo)</div>':'')+
 (selected==='missing'&&d.device?'<div class="ck-stock-note ck-device"><span>Çalışmayan demirbaş için Teknik Servis kaydı oluşturun.</span><button class="os-btn" data-ck-repair="'+d.id+'">Arıza bildir</button></div>':'')}).join('');
 const logs=[...shiftStore,...exampleShift].slice(0,6);
 return osWrap('<div class="ck-layout"><section class="os-panel ck-main"><div class="ck-header"><div><h2>Oda '+esc(r.number)+' · Konaklamalı temizlik</h2><p>Gündüz vardiyası · Cansu Akgündüz</p></div><span class="ck-count">'+done+' / '+checklistDefs.length+' yapıldı</span></div>'+
 '<div class="ck-content"><div class="ck-room-select"><label>Kat<select id="ckFloor">'+[1,2,3,4].map(f=>'<option value="'+f+'" '+(Number(r.floor)===f?'selected':'')+'>Kat '+f+'</option>').join('')+'</select></label><label>Oda<select id="ckRoom">'+state.rooms.filter(x=>x.floor===r.floor).map(x=>'<option value="'+esc(x.number)+'" '+(x===r?'selected':'')+'>Oda '+esc(x.number)+' · '+hkInfo(x)[2]+'</option>').join('')+'</select></label><span class="ck-room-state">'+esc(hkInfo(r)[2])+'</span></div>'+
 '<div class="ck-progress"><span style="width:'+(done/checklistDefs.length*100)+'%"></span></div><div class="ck-infotip"><b>EKSİK Mİ, ARIZA MI?</b><p>Eksik veya bitmiş sarf malzeme: "Eksik" işaretleyin, stoktan otomatik düşer. Çalışmayan veya kırık demirbaş: arıza formu açın, Teknik Servis’e görev düşer.</p><small>Bu sürümde işlemler yalnızca tarayıcınızdaki demo verilerine işlenir.</small></div>'+rows+
 '<div class="ck-footer"><span>'+ (entry.approved?'Checklist onaylandı':done<checklistDefs.length?(checklistDefs.length-done)+' madde cevap bekliyor':missing.length+' eksik tespit edildi')+'</span><button class="os-btn primary" id="ckApprove" '+(done<checklistDefs.length||entry.approved?'disabled':'')+'>Checklist’i onayla</button></div></div></section>'+
 '<aside class="os-panel ck-log"><div class="os-head"><b>Vardiya kaydı</b></div>'+logs.map(log=>'<button class="ck-log-row" data-ck-log="'+esc(log.room)+'"><span class="ck-person">'+esc(log.by.split(' ').map(x=>x[0]).join('').slice(0,2))+'</span><span class="ck-log-copy"><b>Oda '+esc(log.room)+'</b><small>'+esc(log.by)+' · '+esc(log.time)+' · '+(log.missing.length?log.missing.length+' eksik ('+esc(log.missing[0])+')':'eksik yok')+'</small></span><span class="os-pill '+(log.missing.length?'medium':'done')+'">'+(log.missing.length?'Eksik var':'Tamam')+'</span></button>').join('')+
 '<p class="ck-log-foot">Vardiya değişiminde bilgi aktarmaya gerek kalmaz. Şikayet gelince hangi işi kimin yaptığı kayıtlıdır.</p></aside></div>');
}
function ckStockItem(label){
 const term=label.toLocaleLowerCase('tr-TR');
 return state.inventory.find(x=>x.name.toLocaleLowerCase('tr-TR').includes(term) && (term!=='su'||x.category==='Minibar'))||null;
}
function ckSet(id,value){
 const room=ckRoom(),entry=checklistStore[room.number]||{answers:{},approved:false};
 if(entry.approved)return;const d=checklistDefs.find(x=>x.id===id);if(!d)return;
 const before=entry.answers[id],after=before===value?'':value;
 if(d.items&&(before==='missing'||after==='missing')&&before!==after){
  const delta=after==='missing'?-1:1;
  for(const label of d.items){const item=ckStockItem(label);if(item){if(delta<0&&item.stock<1){toast(label+' stoğu sıfır; demo stok düşümü yapılamadı');continue}item.stock+=delta}}
  save();
 }
 entry.answers[id]=after;checklistStore[room.number]=entry;checklistPersist();render();
}
function ckApprove(){
 const room=ckRoom(),entry=checklistStore[room.number];if(!entry||entry.approved||ckProgress(entry)!==checklistDefs.length)return;
 const missing=checklistDefs.filter(d=>entry.answers[d.id]==='missing').map(d=>d.name);
 entry.approved=true;entry.approvedAt=new Date().toLocaleString('tr-TR');room.status='cleaning';
 shiftStore.unshift({room:room.number,by:'Cansu A.',time:new Date().toLocaleTimeString('tr-TR',{hour:'2-digit',minute:'2-digit'}),missing});
 checklistPersist();save();render();toast('Checklist onaylandı · Kontrol bekliyor (yerel demo)');
}
function ckBind(){
 const floor=$('ckFloor'),room=$('ckRoom');
 if(floor)floor.onchange=()=>{const target=state.rooms.find(x=>x.floor===Number(floor.value));if(target)hkPick(target.number)};
 if(room)room.onchange=()=>hkPick(room.value);
 document.querySelectorAll('[data-ck-choice]').forEach(b=>b.onclick=()=>ckSet(b.dataset.ckChoice,b.dataset.value));
 document.querySelectorAll('[data-ck-log]').forEach(b=>b.onclick=()=>{hkSelected=b.dataset.ckLog;render()});
 document.querySelectorAll('[data-ck-repair]').forEach(b=>b.onclick=()=>{const d=checklistDefs.find(x=>x.id===b.dataset.ckRepair);hotelForm('repair');const f=$('hotelForm');if(f){f.elements.location.value='Oda '+ckRoom().number;f.elements.product.value=d.name}});
 if($('ckApprove'))$('ckApprove').onclick=ckApprove;
}
function table(headers,rows){return `<div class="table-wrap"><table><thead><tr>${headers.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.join('')||`<tr><td colspan="${headers.length}" class="empty">Kayıt bulunamadı</td></tr>`}</tbody></table></div>`}
function renderTasks(){return toolbar('Tüm Görevler','Görevleri yönet, durumlarını güncelle.','Yeni Görev','task')+table(['Görev','Atanan','Öncelik','Durum','İşlem'],state.tasks.filter(t=>match(t.title,t.assigned_to,t.code)).map(t=>`<tr><td><b>${esc(t.title)}</b><br><small>${esc(t.code)}</small></td><td>${esc(t.assigned_to)}</td><td>${esc(t.priority)}</td><td>${statusBadge(t.status)}</td><td><button class="tiny-btn" data-task="${esc(t.id)}">Düzenle</button></td></tr>`))}
function renderRepairs(){return toolbar('Arızalar ve Bakım','Teknik servis talepleri ve bakım kayıtları.','Yeni Arıza','repair')+table(['Arıza','Konum','Öncelik','Durum','Bildiren','İşlem'],state.repairs.filter(r=>match(r.product,r.location,r.reported_by)).map(r=>`<tr><td><b>${esc(r.product)}</b></td><td>${esc(r.location)}</td><td>${esc(r.priority)}</td><td>${statusBadge(r.status)}</td><td>${esc(r.reported_by)}</td><td>${r.status!=='resolved'?`<button class="tiny-btn" data-act="resolveRepair" data-id="${esc(r.id)}">Çözüldü</button>`:'✓'}</td></tr>`))}
function renderInventory(){return toolbar('Stok & Envanter','Kritik stokları ve malzeme kayıtlarını takip et.','Yeni Malzeme','inventory')+table(['Ürün','Kategori','Stok','Minimum','Durum','İşlem'],state.inventory.filter(r=>match(r.name,r.category)).map(r=>`<tr><td><b>${esc(r.name)}</b></td><td>${esc(r.category)}</td><td>${r.stock} ${esc(r.unit)}</td><td>${r.min}</td><td>${r.stock<r.min?statusBadge('open'):statusBadge('done')}</td><td><button class="tiny-btn" data-act="restock" data-id="${esc(r.id)}">Stok Ekle</button></td></tr>`))}
function renderComplaints(){return toolbar('Misafir Şikâyetleri','Misafir geri bildirimlerini takip et.','Yeni Şikâyet','complaint')+table(['Misafir','Oda','Şikâyet','Kategori','Durum','İşlem'],state.complaints.filter(r=>match(r.guest,r.room,r.title)).map(r=>`<tr><td>${esc(r.guest)}</td><td>${esc(r.room)}</td><td><b>${esc(r.title)}</b></td><td>${esc(r.category)}</td><td>${statusBadge(r.status)}</td><td>${r.status!=='resolved'?`<button class="tiny-btn" data-act="resolveComplaint" data-id="${esc(r.id)}">Çözüldü</button>`:'✓'}</td></tr>`))}
function renderNotices(){return toolbar('Duyuru Panosu','Otel içi bilgilendirmeler ve duyurular.','Yeni Duyuru','notice')+`<div class="grid">${state.notices.filter(n=>match(n.title,n.message,n.sender)).map(n=>`<article class="notice"><small>${esc(n.sender)} • ${esc(n.expires)}</small><h3>${esc(n.title)}</h3><p>${esc(n.message)}</p></article>`).join('')}</div>`}
function renderLostFound(){return toolbar('Kayıp & Bulunan Eşya','Eşya kayıtlarını ve teslim durumlarını yönet.','Yeni Kayıt','lost')+table(['Eşya','Konum','Misafir','Tür','Durum','İşlem'],state.lostFound.filter(r=>match(r.item,r.location,r.guest)).map(r=>`<tr><td><b>${esc(r.item)}</b></td><td>${esc(r.location)}</td><td>${esc(r.guest)}</td><td>${r.type==='found'?'Bulundu':'Kayıp'}</td><td>${statusBadge(r.status)}</td><td>${r.status!=='returned'?`<button class="tiny-btn" data-act="return" data-id="${esc(r.id)}">Teslim Et</button>`:'✓'}</td></tr>`))}
function renderMessages(){return toolbar('Dahili Mesajlar','Bu sürümde mesajlar yalnızca bu tarayıcıda saklanır.')+`<div class="panel"><div id="messagesList">${(JSON.parse(localStorage.getItem('aymira-messages')||'[]')).map(m=>`<div class="check-row"><span>${esc(m.text)}</span><small>${esc(m.date)}</small></div>`).join('')||'<div class="empty">Henüz mesaj yok</div>'}</div><form id="messageForm" style="display:flex;gap:10px;margin-top:15px"><input class="select" name="message" required placeholder="Mesaj yaz..." style="flex:1"><button class="btn">Gönder</button></form></div>`}
function renderSettings(){return toolbar('Ayarlar','Yerel demo verilerini yönet.')+`<div class="panel"><h3>Veri saklama</h3><p>Bu sürümde bilgiler yalnızca bu tarayıcıda saklanır. Başka cihazlara otomatik aktarılmaz.</p><button class="btn secondary" data-act="export">JSON Yedek İndir</button> <button class="btn danger" data-act="reset">Örnek Verilere Dön</button></div>`}
function openModal(title,body){$('modalTitle').textContent=title;$('modalBody').innerHTML=body;$('modal').classList.remove('hidden')}
function closeModal(){$('modal').classList.add('hidden')}
function field(label,name,type='text',value='',options){return `<label class="field">${label}${options?`<select name="${name}" required>${options.map(([k,v])=>`<option value="${esc(k)}" ${k===value?'selected':''}>${v}</option>`).join('')}</select>`:type==='textarea'?`<textarea name="${name}" required>${esc(value)}</textarea>`:`<input name="${name}" type="${type}" value="${esc(value)}" required>`}</label>`}
const priorityOptions=[['low','Düşük'],['medium','Orta'],['high','Yüksek']];
function openForm(type){const forms={task:['Yeni Görev',field('Görev adı','title')+field('Atanan personel','assigned_to')+field('Kategori','code','text','administrative')+field('Öncelik','priority','text','medium',priorityOptions)+field('Saat','time','time','12:00')],repair:['Yeni Arıza',field('Arıza / Ürün','product')+field('Konum','location')+field('Bildiren','reported_by')+field('Öncelik','priority','text','medium',priorityOptions)],inventory:['Yeni Malzeme',field('Malzeme adı','name')+field('Kategori','category')+field('Stok miktarı','stock','number','0')+field('Minimum stok','min','number','10')+field('Birim','unit','text','adet')],complaint:['Yeni Şikâyet',field('Misafir adı','guest')+field('Oda','room')+field('Şikâyet','title')+field('İletişim','contact')+field('Kategori','category','text','room_service')],notice:['Yeni Duyuru',field('Başlık','title')+field('Gönderen','sender','text','Yönetim')+field('Açıklama','message','textarea')],lost:['Yeni Eşya Kaydı',field('Eşya','item')+field('Konum','location')+field('Misafir','guest','text','Bilinmiyor')+field('Tür','type','text','found',[['found','Bulundu'],['lost','Kayıp']])]} ;const [title,fields]=forms[type];openModal(title,`<form id="createForm">${fields}<div class="form-actions"><button type="button" class="btn secondary" id="cancelForm">Vazgeç</button><button class="btn">Kaydet</button></div></form>`);$('cancelForm').onclick=closeModal;$('createForm').onsubmit=e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.target));if(type==='task')state.tasks.unshift({id:uid(),status:'todo',...d});if(type==='repair')state.repairs.unshift({id:uid(),type:'breakdown',status:'open',date:new Date().toLocaleDateString('tr-TR'),...d});if(type==='inventory')state.inventory.unshift({id:uid(),...d,stock:Number(d.stock),min:Number(d.min)});if(type==='complaint')state.complaints.unshift({id:uid(),status:'open',date:new Date().toLocaleDateString('tr-TR'),...d});if(type==='notice')state.notices.unshift({id:uid(),expires:'Yeni',...d});if(type==='lost')state.lostFound.unshift({id:uid(),status:'unclaimed',date:new Date().toLocaleDateString('tr-TR'),...d});save();closeModal();render();toast('Kayıt eklendi')}}
function taskDialog(id){const t=state.tasks.find(t=>t.id===id);if(!t)return;openModal('Görev Detayı',`<form id="editTask">${field('Görev','title','text',t.title)}${field('Atanan','assigned_to','text',t.assigned_to)}${field('Öncelik','priority','text',t.priority,priorityOptions)}${field('Durum','status','text',t.status,[['todo','Yapılacak'],['in_progress','Devam Ediyor'],['review','İncelemede'],['done','Tamamlandı']])}<div class="form-actions"><button type="button" class="btn danger" id="deleteTask">Sil</button><button class="btn">Kaydet</button></div></form>`);$('editTask').onsubmit=e=>{e.preventDefault();Object.assign(t,Object.fromEntries(new FormData(e.target)));save();closeModal();render();toast('Görev güncellendi')};$('deleteTask').onclick=()=>{if(confirm('Görev silinsin mi?')){state.tasks=state.tasks.filter(x=>x.id!==id);save();closeModal();render()}}}
function roomDialog(number){const r=state.rooms.find(r=>r.number===number);if(!r)return;openModal(`Oda ${number} • Kontrol Listesi`,`<form id="roomForm">${field('Oda durumu','status','text',r.status,[['available','Müsait'],['occupied','Dolu'],['dirty','Kirli'],['cleaning','Temizleniyor'],['inspected','Kontrol Edildi']])}<h3>Temizlik kontrolü</h3>${r.checklist.map((item,i)=>`<div class="check-row"><input type="checkbox" name="checked-${i}" ${item.checked?'checked':''}><span>${esc(item.name)}</span><label><input type="checkbox" name="missing-${i}" ${item.missing?'checked':''}> Eksik</label><label><input type="checkbox" name="broken-${i}" ${item.broken?'checked':''}> Hasarlı</label></div>`).join('')}<div class="form-actions"><button class="btn">Kontrolü Kaydet</button></div></form>`);$('roomForm').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);r.status=f.get('status');r.checklist.forEach((item,i)=>{const wasBroken=item.broken;item.checked=f.has('checked-'+i);item.missing=f.has('missing-'+i);item.broken=f.has('broken-'+i);if(item.broken&&!wasBroken)state.repairs.unshift({id:uid(),product:item.name,type:'breakdown',location:'Oda '+number,priority:'high',status:'open',reported_by:'Kat Hizmetleri',date:'Yeni'})});save();closeModal();render();toast('Oda kaydedildi; yeni hasarlar arızalara eklendi')}}
function act(action,id){if(action==='export'){const blob=new Blob([JSON.stringify(state,null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='aymira-yedek.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);return}if(action==='reset'){if(confirm('Tüm yerel değişiklikler silinsin mi?')){localStorage.removeItem(KEY);location.reload()}return}const collections={resolveRepair:'repairs',resolveComplaint:'complaints',return:'lostFound',restock:'inventory'};const item=state[collections[action]]?.find(x=>x.id===id);if(!item)return;if(action==='restock'){const n=Number(prompt('Eklenecek stok miktarı:',10));if(!Number.isFinite(n)||n<=0)return;item.stock+=n}else item.status=action==='return'?'returned':'resolved';save();render();toast('Kayıt güncellendi')}

/* Yeni ekranlar: yalnızca tarayıcı içi demo */
const osPeople=['Kaan Emeç','Canan Ertaş','Enes Tikbaş','Seher Kurt','Ayşe Özdemir','Cansu Akgündüz'];
const osDeps=['Teknik Servis','Housekeeping','Satın Alma','Ön Büro','Housekeeping','Housekeeping'];
const osInitial=n=>String(n||'?').split(' ').map(x=>x[0]).slice(0,2).join('');
const osAvatar=n=>'<span class="os-avatar">'+esc(osInitial(n))+'</span>';
const osWrap=s=>'<div class="os-view">'+s+'</div>';
const osStatus=t=>t.status==='done'?'Tamamlandı':t.status==='in_progress'?'Devam ediyor':t.status==='late'?'Gecikti':'Bekliyor';
let osTab=0,osWeek=0,osContact=0;
function osGo(v){view=v;query='';$('search').value='';render()}
function osNotices(){return osWrap('<div class="os-masonry"><button class="os-add" onclick="osNoticeForm()">＋ Yeni duyuru ekle</button>'+state.notices.filter(n=>match(n.title,n.message,n.sender)).map((n,i)=>'<article class="os-notice '+(['black','gold','red','brown','sand'][i%5])+'"><div class="os-row"><div class="os-person">'+osAvatar(n.sender)+'<div><b>'+esc(n.sender)+'</b><br><small>Örnek duyuru</small></div></div></div><h3>'+esc(n.title)+'</h3><p>'+esc(n.message)+'</p><small>'+esc(n.expires)+'</small></article>').join('')+'</div>')}
function osNoticeForm(){openModal('Yeni duyuru','<form class="os-modal" id="osNotice"><label>Başlık<input name="title" required maxlength="80"></label><label>İçerik<textarea name="message" required maxlength="400"></textarea></label><small>Duyuru 24 saat sonra otomatik silinir. (Demo: otomatik silme etkin değil.)</small><div class="os-actions"><button type="button" class="os-btn" onclick="closeModal()">Vazgeç</button><button class="os-btn red">Gönder</button></div></form>');$('osNotice').onsubmit=e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.target));state.notices.unshift({id:uid(),sender:state.user.name,expires:'24 sa kaldı',...d});save();closeModal();render()}}
function osAssign(){return osWrap('<div class="os-formgrid"><section class="os-panel"><div class="os-head"><b>Yeni görev</b></div><form class="os-body" id="osAssignForm"><div class="os-fields"><label>Görev türü<select name="code">'+['Müşteri isteği','Arıza / teknik','Temizlik','Stok / tedarik','Bakım','Genel','Sürekli'].map(x=>'<option>'+x+'</option>').join('')+'</select></label><label>Öncelik<select name="priority"><option value="low">Düşük</option><option value="medium">Orta</option><option value="high">Yüksek</option></select></label><label class="wide">Görev başlığı<input name="title" required maxlength="100" placeholder="Örn. Teras bitkilerini sula"></label><label class="wide">Açıklama<textarea name="description" placeholder="İşin kısa tanımı"></textarea></label><label>Atanan kişi veya ekip<select name="assigned_to" required><option value="">Seçin</option>'+[...new Set(osDeps)].map(d=>'<optgroup label="'+d+'"><option>Tüm '+d+' ekibi</option>'+osPeople.filter((p,i)=>osDeps[i]===d).map(p=>'<option>'+p+'</option>').join('')+'</optgroup>').join('')+'</select></label><label>Konum veya oda<input name="location" placeholder="Örn. Oda 204, Lobi"></label><label>Son tarih<input type="date" name="deadline"></label><label>Son saat<input type="time" name="time"></label></div><div class="os-actions"><button type="reset" class="os-btn">Temizle</button><button class="os-btn primary">Görevi ata</button></div></form></section><section class="os-panel" style="align-self:start"><div class="os-head"><b>Görev nasıl ilerler?</b></div><div class="os-body os-steps">'+[['Atanır','Form doldurulur, görev kişinin Görevler sayfasına düşer.'],['Durum sayfasında izlenir','Kişi başlatınca Devam ediyor, bitirince Tamamlandı görünür.'],['Süre dolarsa','Kişiye bildirim gider; atayan yeni son tarih seçebilir.'],['Tamamlanınca','Duyuru panosunda bildirim çıkar.']].map((x,i)=>'<div class="os-person"><span class="os-avatar">'+(i+1)+'</span><div><b>'+x[0]+'</b><p class="os-muted">'+x[1]+'</p></div></div>').join('')+'</div></section></div>')}
function osTasks(){const ts=state.tasks.filter(t=>match(t.title,t.assigned_to,t.code)).filter(t=>osTab===2?t.code==='Sürekli':osTab===1?!!t.osAssigned:t.code!=='Sürekli');return osWrap('<div class="os-row" style="margin-bottom:20px"><div class="os-tabs">'+['Bana atananlar','Benim atadıklarım','Sürekli görevler'].map((x,i)=>'<button class="'+(i===osTab?'active':'')+'" onclick="osTab='+i+';render()">'+x+'</button>').join('')+'</div><button class="os-btn red" onclick="osGo(\'assign\')">Yeni görev ata</button></div><div class="os-grid">'+ts.map(t=>'<article class="os-card"><div class="os-row"><div class="os-person"><span class="os-avatar">✓</span><div><h3>'+esc(t.title)+'</h3><small>'+esc(t.code)+' · Son tarih: '+esc(t.deadline||t.time||'—')+'</small></div></div><span class="os-pill '+esc(t.priority)+'">'+({high:'Yüksek',medium:'Orta',low:'Düşük'}[t.priority]||'Orta')+'</span></div><p>'+esc(t.description||'Görev açıklaması')+'</p><div class="os-progress">'+['Gönderildi','Görüldü','Bitti'].map((x,i)=>'<span class="'+(i===0||t.status==='done'||i===1&&t.status==='in_progress'?'active':'')+'"><b>'+x+'</b><small>'+esc(i===0?t.sent||'—':i===1?t.seen||'—':t.finished||'—')+'</small></span>').join('')+'</div><div class="os-person">'+osAvatar(t.assigned_to)+'<span>'+esc(t.assigned_to)+'</span></div><div class="os-row"><button class="os-btn" data-task="'+esc(t.id)+'">Detaylar</button><button class="os-btn primary" '+(t.status==='done'||osTab===1?'disabled':'')+' data-os-advance="'+esc(t.id)+'">'+(t.status==='done'?'Tamamlandı':t.status==='in_progress'?'Görevi bitir':'Görevi başlat')+'</button></div></article>').join('')+(ts.length?'':'<p class="os-empty">Bu sekmede görev yok.</p>')+'</div>')}
function osSchedule(){const start=new Date();start.setHours(12,0,0,0);start.setDate(start.getDate()-((start.getDay()+6)%7)+osWeek*7);const days=Array.from({length:7},(_,i)=>{const d=new Date(start);d.setDate(d.getDate()+i);return d});const dateKey=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');const lists=days.map((d,i)=>state.tasks.filter((t,j)=>t.deadline?t.deadline===dateKey(d):osWeek===0&&j%7===i));const all=lists.flat();return osWrap('<div class="os-grid os-summary">'+['Tamamlandı','Devam ediyor','Bekliyor','Gecikti'].map(s=>'<div class="os-card"><small>'+s+'</small><strong>'+all.filter(t=>osStatus(t)===s).length+'</strong></div>').join('')+'</div><section class="os-panel"><div class="os-head"><div><b>'+ (osWeek===0?'Bu hafta, ':'')+days[0].toLocaleDateString('tr-TR',{day:'numeric',month:'short'})+' – '+days[6].toLocaleDateString('tr-TR',{day:'numeric',month:'short'})+'</b><p class="os-muted">Atadığınız ve size atanan görevler, tarihe göre</p></div><div class="os-row"><button class="os-btn" onclick="osWeek--;render()">Önceki hafta</button><button class="os-btn" onclick="osWeek=0;render()">Bugün</button><button class="os-btn" onclick="osWeek++;render()">Sonraki hafta</button></div></div><div class="os-week">'+days.map((d,i)=>'<div class="os-day"><b>'+d.toLocaleDateString('tr-TR',{weekday:'short',day:'numeric',month:'short'})+'</b>'+lists[i].map(t=>'<div class="os-day-card" data-task="'+esc(t.id)+'"><b>'+esc(t.title)+'</b><div class="os-person">'+osAvatar(t.assigned_to)+'<small>'+esc(t.assigned_to)+'</small></div><span class="os-pill '+esc(t.status)+'">'+osStatus(t)+'</span></div>').join('')+'</div>').join('')+'</div><div class="os-head"><small>Örnek görev takvimi · Tarihi olmayan görevler bu haftaya dağıtılmıştır.</small></div></section>')}
const osChats=[[{text:'Oda 201 klima için filtre değişimi gerekebilir, parça var mı?',time:'10:12'},{text:'Depoda var, Satın Alma’ya gerek yok. Misafir akşam girmeden bakabilir misin?',time:'10:15',me:true},{text:'Tamam, öğleden sonra bakıyorum.',time:'10:16'}],[],[],[],[],[]];
function osMessages(){return osWrap('<div class="os-panel os-chat"><section><div class="os-head"><b>Sohbetler</b><button class="os-btn" onclick="osNewMessage()">Yeni mesaj</button></div>'+osPeople.slice(0,4).map((p,i)=>'<button class="os-contact '+(i===osContact?'active':'')+'" onclick="osContact='+i+';render()">'+osAvatar(p)+'<div><b>'+p+'</b><small>'+osDeps[i]+'</small></div></button>').join('')+'</section><section class="os-thread"><div class="os-head"><div class="os-person">'+osAvatar(osPeople[osContact])+'<div><b>'+osPeople[osContact]+'</b><p class="os-muted">'+osDeps[osContact]+'</p></div></div></div><div class="os-bubbles">'+(osContact===0?'<div class="os-bubble"><span class="os-pill medium">Arıza görevi</span> Oda 201<br><b>Klima soğutmuyor</b><p>Görevle ilgili mesajlar bu yazışmada toplanır.</p></div>':'')+osChats[osContact].map(m=>'<div class="os-bubble '+(m.me?'me':'')+'">'+esc(m.text)+'<small>'+esc(m.time)+'</small></div>').join('')+'</div><form class="os-compose" id="osCompose"><input name="message" required maxlength="1000" placeholder="Mesaj yazın"><button class="os-btn primary">Gönder</button></form></section><section><div class="os-head"><b>Sistem bildirimleri</b><span class="os-pill high">3 yeni</span></div>'+[['Belge süresi','İşyeri hekimi muayenesinin süresi 17 gün içinde doluyor.','Belge sahibine ve İK’ya gider'],['Bakım','Jeneratör bakım tarihi 36 gün geçti.','Teknik Servis ve yöneticiye gider'],['Kayıp eşya','Kayıp ve Bulunan’a yeni giriş yapıldı.','Resepsiyon ve Housekeeping’e gider']].map(x=>'<div class="os-alert"><span class="os-pill medium">'+x[0]+'</span><p>'+x[1]+'</p><small>'+x[2]+'</small></div>').join('')+'</section></div>')}
function osNewMessage(){openModal('Yeni mesaj','<div class="os-modal">'+osPeople.map((p,i)=>'<button class="os-btn" onclick="osContact='+i+';closeModal();render()">'+p+' · '+osDeps[i]+'</button>').join('')+'</div>')}
function osBind(){const f=$('osAssignForm');if(f)f.onsubmit=e=>{e.preventDefault();const d=Object.fromEntries(new FormData(f));state.tasks.unshift({id:uid(),status:'todo',osAssigned:true,sent:new Date().toLocaleTimeString('tr-TR',{hour:'2-digit',minute:'2-digit'}),...d});save();osTab=1;osGo('tasks');toast('Görev atandı (demo)')};const m=$('osCompose');if(m)m.onsubmit=e=>{e.preventDefault();const value=m.elements.message.value.trim();if(!value)return;osChats[osContact].push({text:value,me:true,time:new Date().toLocaleTimeString('tr-TR',{hour:'2-digit',minute:'2-digit'})});render()};document.querySelectorAll('[data-os-advance]').forEach(b=>b.onclick=()=>{const t=state.tasks.find(x=>x.id===b.dataset.osAdvance);if(!t)return;const now=new Date().toLocaleTimeString('tr-TR',{hour:'2-digit',minute:'2-digit'});if(t.status==='in_progress'){t.status='done';t.finished=now}else{t.status='in_progress';t.seen=now}save();render()})}


let hotelLostTab=0,hotelRepairId='',hotelComplaintTab=0;
const hotelPriority=t=>({high:'Yüksek',medium:'Orta',low:'Düşük'}[t]||'Orta');
const hotelCategories={room_service:'Oda hizmeti',technology:'Teknolojik eşyalar',food:'Yemek',noise:'Gürültü',other:'Diğer'};
const hotelPanel=(title,sub,action,body)=>'<section class="os-panel"><div class="os-head"><div><b>'+title+'</b><p class="os-muted">'+sub+'</p></div>'+action+'</div>'+body+'</section>';
function hotelLost(){const all=state.lostFound,closed=r=>r.status==='returned',sets=[all,all.filter(r=>!closed(r)&&r.type==='lost'),all.filter(r=>!closed(r)&&r.type==='found'),all.filter(closed)];return osWrap('<div class="os-row hotel-toolbar"><div class="os-tabs">'+['Tümü','Kayıp','Bulundu','Tamamlanan'].map((n,i)=>'<button class="'+(hotelLostTab===i?'active':'')+'" onclick="hotelLostTab='+i+';render()">'+n+' '+sets[i].length+'</button>').join('')+'</div><button class="os-btn red" onclick="hotelForm(\'lost\')">Kayıt ekle</button></div><section class="os-panel">'+(sets[hotelLostTab].filter(r=>match(r.item,r.location,r.guest)).map(r=>'<div class="hotel-record"><div class="os-person"><span class="hotel-menu-icon '+(closed(r)?'green':r.type==='lost'?'gold':'')+'">'+icons.lostFound+'</span><div><b>'+esc(r.item)+'</b><p class="os-muted">'+esc(r.location)+' · '+esc(r.guest)+' · '+esc(r.date)+'</p></div></div><div class="os-row"><span class="os-pill '+(closed(r)?'done':r.type==='lost'?'medium':'')+'">'+(closed(r)?'Tamamlandı':r.type==='lost'?'Kayıp':'Bulundu')+'</span><button class="os-btn" '+(closed(r)?'disabled':'')+' data-hotel-close="'+esc(r.id)+'">'+(closed(r)?'Kapatıldı':r.type==='lost'?'Eşya bulundu':'Sahibi bulundu')+'</button></div></div>').join('')||'<p class="os-empty">Bu sekmede kayıt yok.</p>')+'</section>')}
function hotelComplaints(){const all=state.complaints,rows=all.filter(r=>match(r.title,r.guest,r.category)).filter(r=>hotelComplaintTab===0|| (hotelComplaintTab===2)===(r.status==='resolved'));const counts=Object.entries(hotelCategories).map(([k,n])=>[n,all.filter(r=>r.category===k).length]);const max=Math.max(1,...counts.map(x=>x[1]));return osWrap('<div class="os-formgrid">'+hotelPanel('Misafir şikayetleri','Şikayet formdan kaydedilir, burada takip edilir','<button class="os-btn red" onclick="hotelForm(\'complaint\')">Şikayet ekle</button>','<div class="os-body"><div class="os-tabs">'+['Tümü','Açık','Çözülen'].map((n,i)=>'<button class="'+(hotelComplaintTab===i?'active':'')+'" onclick="hotelComplaintTab='+i+';render()">'+n+'</button>').join('')+'</div></div>'+rows.map(r=>'<div class="hotel-record"><div><div class="os-row" style="justify-content:flex-start"><span class="os-pill '+(r.status==='resolved'?'done':r.status==='in_progress'?'medium':'high')+'">'+(r.status==='resolved'?'Çözüldü':r.status==='escalated'?'Yükseltildi':r.status==='in_progress'?'İşlemde':'Çözülmedi')+'</span><span class="os-pill">'+esc(hotelCategories[r.category]||r.category)+'</span></div><h3>'+esc(r.title)+'</h3><p class="os-muted">'+esc(r.description||'Oda '+(r.room||'—'))+'</p><small>'+esc(r.date)+' · Kaydeden: '+esc(r.reported_by||state.user.name)+'</small>'+(r.solution?'<p>'+esc(r.solution)+'</p>':'')+'</div><div class="os-row"><button class="os-btn" data-hotel-escalate="'+esc(r.id)+'" '+(['resolved','escalated'].includes(r.status)?'disabled':'')+'>Yükselt</button><button class="os-btn primary" data-hotel-solve="'+esc(r.id)+'" '+(r.status==='resolved'?'disabled':'')+'>Çözüm ekle</button></div></div>').join(''))+hotelPanel('En çok şikayet edilen alanlar','','','<div class="os-body os-steps">'+counts.map(([n,v])=>'<div><div class="os-row"><span>'+n+'</span><b>'+v+'</b></div><div class="hotel-bar"><span style="width:'+v/max*100+'%"></span></div></div>').join('')+'<p class="os-muted">Misafire hızlı geri dönüş, sorun çözülmese bile memnuniyeti artırır.</p></div>')+'</div>')}
function hotelRepairs(){const rows=state.repairs.filter(r=>r.status!=='resolved'&&r.type!=='scheduled_maintenance'&&match(r.product,r.location));const selected=rows.find(r=>r.id===hotelRepairId)||rows[0];return osWrap('<div class="os-formgrid"><div class="os-steps">'+hotelPanel('Planlı bakımlar','Asansör gibi düzenli bakım gerektiren sistemler','','<div class="os-body os-grid">'+['Jeneratör','HVAC sistemi','Asansör #1, ana bina'].map((n,i)=>'<div class="hotel-maint"><b>'+n+'</b><p><span class="os-pill '+['high','medium','done'][i]+'">'+['36 gün gecikti','16 gün kaldı','30 gün kaldı'][i]+'</span></p><small>'+[6,12,6][i]+' ayda bir · Örnek bakım kaydı</small><button class="os-btn" onclick="openModal(\'Bakım geçmişi\',\'<p>Örnek bakım geçmişi — gerçek kayıt henüz bağlı değil.</p>\')">Bakım geçmişi</button></div>').join('')+'</div>')+hotelPanel('Aktif arızalar','Teknik Servis arıza kayıtları','<button class="os-btn red" onclick="hotelForm(\'repair\')">Yeni hasar bildir</button>',rows.map(r=>'<button class="hotel-record hotel-select '+(selected===r?'selected':'')+'" data-hotel-repair="'+esc(r.id)+'"><div class="os-person"><span class="hotel-menu-icon '+(r.priority==='high'?'pink':r.priority==='low'?'green':'gold')+'">'+icons.repairs+'</span><div><b>'+esc(r.location)+' · '+esc(r.product)+'</b><p class="os-muted">'+esc(r.description||r.product)+'</p></div></div><div class="os-row"><span class="os-pill '+esc(r.priority)+'">'+hotelPriority(r.priority)+'</span><small>'+esc(r.date)+'</small></div></button>').join('')||'<p class="os-empty">Şu an açık arıza yok.</p>')+'</div>'+hotelPanel('Arıza detayı','',selected?'<span class="os-pill '+esc(selected.priority)+'">'+hotelPriority(selected.priority)+'</span>':'',selected?'<div class="os-body os-steps">'+[['Konum',selected.location],['Arızalı ürün',selected.product],['Bildiren personel',selected.reported_by],['Durum',st(selected.status)]].map(([k,v])=>'<div class="hotel-detail os-row"><span class="os-muted">'+k+'</span><b>'+esc(v)+'</b></div>').join('')+'<div><b>Açıklama</b><p class="os-muted">'+esc(selected.description||selected.product)+'</p></div><div class="os-row"><button class="os-btn" onclick="hotelPhoto()">Fotoğraf ekle</button><button class="os-btn" onclick="osGo(\'messages\')">Mesaj yaz</button><button class="os-btn" data-act="resolveRepair" data-id="'+esc(selected.id)+'">Kapat</button></div></div>':'<p class="os-empty">Arıza seçin.</p>')+'</div>')}
function hotelPhoto(){openModal('Fotoğraf ekle','<div class="os-modal"><input type="file" accept="image/jpeg,image/png"><small>Demo: dosya sunucuya yüklenmez.</small></div>')}
function hotelForm(type){const f=(label,name,req=true)=>'<label>'+label+'<input name="'+name+'" '+(req?'required':'')+'></label>';const area=(label,name)=>'<label>'+label+'<textarea name="'+name+'" required maxlength="1000"></textarea></label>';const photo='<label>Fotoğraf ekle (isteğe bağlı)<input type="file" accept="image/jpeg,image/png"></label>';const forms={lost:['Eşya kaydı','<label>Kayıt türü<select name="type"><option value="found">Eşya bulundu</option><option value="lost">Eşya kayboldu</option></select></label>'+f('Eşyanın adı','item')+f('Bulunan veya kaybolan konum','location')+'<div class="os-fields">'+f('Misafir adı','guest',false)+f('İletişim bilgisi','contact',false)+'</div>'+photo],complaint:['Şikayet formu','<label>İlgili alan<select name="category">'+Object.entries(hotelCategories).map(([k,n])=>'<option value="'+k+'">'+n+'</option>').join('')+'</select></label>'+f('Şikayet başlığı','title')+area('Şikayet açıklaması','description')+f('Misafir iletişim bilgisi','contact',false)+'<small>İsteğe bağlı. Sorunun giderildiğini misafire bildirmek için kullanılır.</small>'],repair:['Hasar formu','<div class="os-fields">'+f('Konum veya oda','location')+f('Arızalı ürün','product')+'</div><label>Öncelik<select name="priority"><option value="low">Düşük</option><option value="medium" selected>Orta</option><option value="high">Yüksek</option></select></label>'+area('Açıklama','description')+photo]};openModal(forms[type][0],'<form class="os-modal" id="hotelForm">'+forms[type][1]+'<div class="os-actions"><button type="button" class="os-btn" onclick="closeModal()">Vazgeç</button><button class="os-btn red">'+(type==='repair'?'Teknik Servise gönder':'Kaydet')+'</button></div></form>');$('hotelForm').onsubmit=e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.target)),base={id:uid(),date:new Date().toLocaleDateString('tr-TR'),reported_by:state.user.name};if(type==='lost'){if(d.type==='lost'&&(!d.guest.trim()||!d.contact.trim())){toast('Misafir adı ve iletişim zorunludur');return}state.lostFound.unshift({...base,...d,status:'unclaimed'})}if(type==='complaint')state.complaints.unshift({...base,...d,status:'open'});if(type==='repair'){state.repairs.unshift({...base,...d,type:'breakdown',status:'open'});hotelRepairId=base.id;state.tasks.unshift({id:uid(),code:'technical_service',title:d.location+' · '+d.product,description:d.description,priority:d.priority,assigned_to:'Teknik Servis',status:'todo'})}save();closeModal();render();toast('Kayıt eklendi (demo)')}}
function hotelBind(){for(const [attr,fn] of [['repair',id=>{hotelRepairId=id;render()}],['close',id=>{const r=state.lostFound.find(x=>x.id===id);const n=prompt('Teslim veya bulunma notu');if(n===null)return;r.status='returned';r.note=n;save();render()}],['escalate',id=>{if(confirm('Şikayeti yöneticiye yükseltmek istiyor musunuz?')){state.complaints.find(x=>x.id===id).status='escalated';save();render()}}],['solve',id=>{const n=prompt('Çözüm notu');if(!n?.trim())return;const r=state.complaints.find(x=>x.id===id);r.status='resolved';r.solution=n;save();render()}]])document.querySelectorAll('[data-hotel-'+attr+']').forEach(b=>b.onclick=()=>fn(b.getAttribute('data-hotel-'+attr)))}
$('headerCreate').onclick=()=>osGo('assign');$('search').oninput=e=>{query=e.target.value.trim().toLocaleLowerCase('tr');render()};$('closeModal').onclick=closeModal;$('modal').onclick=e=>{if(e.target===$('modal'))closeModal()};$('theme').onclick=()=>{document.body.classList.toggle('dark');localStorage.setItem('aymira-theme',document.body.classList.contains('dark')?'dark':'light')};$('notifyBtn').onclick=()=>toast(`Açık görev: ${state.tasks.filter(t=>t.status!=='done').length} • Bekleyen arıza: ${state.repairs.filter(r=>r.status!=='resolved').length}`);$('today').textContent=new Date().toLocaleDateString('tr-TR',{day:'numeric',month:'long',year:'numeric'});if(localStorage.getItem('aymira-theme')==='dark')document.body.classList.add('dark');document.addEventListener('submit',e=>{if(e.target.id==='messageForm'){e.preventDefault();const input=e.target.elements.message;const messages=JSON.parse(localStorage.getItem('aymira-messages')||'[]');messages.push({text:input.value,date:new Date().toLocaleString('tr-TR')});localStorage.setItem('aymira-messages',JSON.stringify(messages));render();toast('Mesaj yerel olarak kaydedildi')}});render();