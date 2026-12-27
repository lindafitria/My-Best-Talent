const KEY="mybesttalent.v1";
const seed=()=>({users:[
 {id:1,nama:"Admin Sekolah",nis:"-",email:"admin@sekolah.id",password:"admin123",role:"admin"},
 {id:2,nama:"Siswa Contoh",nis:"2024001",email:"siswa@sekolah.id",password:"siswa123",role:"siswa"}],
 ekskul:[
 {id:1,nama:"Basket",kategori:"Olahraga",jadwal:"Senin, 15.30",pembina:"Pak Hendra",kuota:20,deskripsi:"Latihan dasar, strategi, dan pertandingan antar kelas."},
 {id:2,nama:"Paduan Suara",kategori:"Seni",jadwal:"Selasa, 15.00",pembina:"Bu Sari",kuota:30,deskripsi:"Belajar vokal dan harmoni untuk tampil di acara sekolah."},
 {id:3,nama:"Robotika",kategori:"Akademik",jadwal:"Rabu, 15.30",pembina:"Pak Dimas",kuota:15,deskripsi:"Merakit dan memprogram robot sederhana."},
 {id:4,nama:"Pramuka",kategori:"Kepemimpinan",jadwal:"Jumat, 14.30",pembina:"Bu Wati",kuota:40,deskripsi:"Kepanduan, kemah, dan latihan kepemimpinan."},
 {id:5,nama:"Fotografi",kategori:"Seni",jadwal:"Kamis, 15.00",pembina:"Pak Rudi",kuota:12,deskripsi:"Teknik memotret dan mengedit foto."}],
 daftar:[],session:null,seq:{u:3,e:6,d:1}});
let db;
try{db=JSON.parse(localStorage.getItem(KEY))}catch(e){db=null}
if(!db||!db.users)db=seed();
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(db))}catch(e){}};
let view="beranda",mode="masuk",q="",kat="";
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const me=()=>db.users.find(u=>u.id===db.session);
const terisi=id=>db.daftar.filter(d=>d.ekskul===id&&d.status==="diterima").length;
const sisa=e=>Math.max(0,e.kuota-terisi(e.id));
const aktif=(u,e)=>db.daftar.find(d=>d.user===u&&d.ekskul===e&&d.status!=="dibatalkan");
function toast(t){const el=$("#toast");el.textContent=t;el.classList.add("on");clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove("on"),2200)}
function go(v){view=v;render()}

function render(){const u=me();$("#app").innerHTML=u?shell(u):authView();bind()}

function authView(){const m=mode==="masuk";return `<div class="auth">
<h1 class="logo" style="font-size:2rem;margin-bottom:14px">My <b>Best</b> Talent</h1>
<form id="authForm">
<h2>${m?"Masuk":"Buat akun siswa"}</h2>
${m?"":`<label>Nama lengkap<input name="nama" required></label><label>NIS<input name="nis" required inputmode="numeric"></label>`}
<label>Email<input name="email" type="email" required></label>
<label>Kata sandi<input name="password" type="password" required minlength="6"></label>
<button class="btn primary">${m?"Masuk":"Daftar akun"}</button>
<button type="button" class="btn" id="switch">${m?"Belum punya akun? Daftar":"Sudah punya akun? Masuk"}</button>
</form>
<p class="hint">Akun contoh: siswa@sekolah.id / siswa123 atau admin@sekolah.id / admin123. Data tersimpan di browser ini.</p></div>`}

function shell(u){const adm=u.role==="admin";
const tabs=adm?[["beranda","Ekstrakurikuler"],["kelola","Kelola & peserta"]]:[["beranda","Ekstrakurikuler"],["riwayat","Pendaftaran saya"],["profil","Profil"]];
if(!tabs.some(t=>t[0]===view))view="beranda";
return `<header class="top"><div class="logo">My <b>Best</b> Talent</div><nav>
${tabs.map(t=>`<button class="tab" data-v="${t[0]}" ${view===t[0]?'aria-current="page"':""}>${t[1]}</button>`).join("")}
<button class="btn" id="out">Keluar</button></nav></header>
${view==="beranda"?home(u):view==="riwayat"?hist(u):view==="profil"?prof(u):manage()}`}

function home(u){const kats=[...new Set(db.ekskul.map(e=>e.kategori))];
const list=db.ekskul.filter(e=>(!kat||e.kategori===kat)&&e.nama.toLowerCase().includes(q.toLowerCase()));
return `<section class="hero"><h1>Halo, ${esc(u.nama.split(" ")[0])}. Pilih bakatmu.</h1><p>Lihat sisa kuota setiap ekstrakurikuler sebelum mendaftar.</p></section>
<div class="bar"><input id="q" placeholder="Cari ekstrakurikuler" value="${esc(q)}" aria-label="Cari"><select id="kat" aria-label="Kategori"><option value="">Semua kategori</option>${kats.map(k=>`<option ${k===kat?"selected":""}>${esc(k)}</option>`).join("")}</select></div>
<div class="grid">${list.map(e=>card(e,u)).join("")||'<div class="empty">Tidak ada ekstrakurikuler yang cocok.</div>'}</div>`}

function card(e,u){const t=terisi(e.id),s=sisa(e),full=s===0,my=aktif(u.id,e.id),pct=Math.min(100,t/e.kuota*100);
let act="";
if(u.role==="siswa"){act=my?`<button class="btn danger" data-batal="${e.id}">Batalkan</button>`:`<button class="btn primary" data-daftar="${e.id}" ${full?"disabled":""}>${full?"Kuota penuh":"Daftar"}</button>`}
return `<article class="card"><div class="row"><h3>${esc(e.nama)}</h3><span class="badge ${full?"bad":"ok"}">${full?"Penuh":"Tersedia"}</span></div>
<div class="meta">${esc(e.kategori)} · ${esc(e.jadwal)} · ${esc(e.pembina)}</div>
<p style="margin:0">${esc(e.deskripsi)}</p>
<div><div class="row meta"><span>Terisi ${t} dari ${e.kuota}</span><b>Sisa ${s}</b></div><div class="meter ${full?"full":""}"><i style="width:${pct}%"></i></div></div>
${my?`<span class="badge ${my.status==="diterima"?"ok":"warn"}" style="align-self:start">Status: ${my.status}</span>`:""}${act}</article>`}

function hist(u){const r=db.daftar.filter(d=>d.user===u.id).sort((a,b)=>b.id-a.id);
return `<h2 style="margin-bottom:14px">Pendaftaran saya</h2>`+(r.length?`<div class="scroll"><table><tr><th>Ekstrakurikuler</th><th>Tanggal</th><th>Status</th></tr>${r.map(d=>{const e=db.ekskul.find(x=>x.id===d.ekskul);return `<tr><td>${esc(e?e.nama:"(dihapus)")}</td><td>${esc(d.tanggal)}</td><td><span class="badge ${d.status==="diterima"?"ok":d.status==="dibatalkan"?"bad":"warn"}">${d.status}</span></td></tr>`}).join("")}</table></div>`:`<div class="empty card">Belum ada pendaftaran. Buka daftar ekstrakurikuler dan pilih satu.</div>`)}

function prof(u){return `<h2 style="margin-bottom:14px">Profil</h2><form id="pf" class="card" style="max-width:420px">
<label>Nama<input name="nama" value="${esc(u.nama)}" required></label><label>NIS<input name="nis" value="${esc(u.nis)}" required></label>
<label>Email<input value="${esc(u.email)}" disabled></label><label>Kata sandi baru<input name="password" type="password" minlength="6" placeholder="Kosongkan jika tidak diubah"></label>
<button class="btn primary">Simpan perubahan</button></form>`}

function manage(){return `<div class="row" style="margin-bottom:14px"><h2>Kelola ekstrakurikuler</h2><button class="btn primary" data-edit="0">Tambah ekstrakurikuler</button></div>
<div class="scroll"><table><tr><th>Nama</th><th>Kuota</th><th>Terisi</th><th></th></tr>${db.ekskul.map(e=>`<tr><td>${esc(e.nama)}<div class="meta">${esc(e.pembina)}</div></td><td>${e.kuota}</td><td>${terisi(e.id)}</td><td style="text-align:right;white-space:nowrap"><button class="btn" data-peserta="${e.id}">Peserta</button> <button class="btn" data-edit="${e.id}">Ubah</button> <button class="btn danger" data-hapus="${e.id}">Hapus</button></td></tr>`).join("")||'<tr><td colspan="4" class="empty">Belum ada data.</td></tr>'}</table></div>`}

function dlg(html){const d=$("#dlg");d.innerHTML=html;d.showModal();return d}
function bind(){
 document.querySelectorAll("[data-v]").forEach(b=>b.onclick=()=>go(b.dataset.v));
 const out=$("#out");if(out)out.onclick=()=>{db.session=null;save();render()};
 const sw=$("#switch");if(sw)sw.onclick=()=>{mode=mode==="masuk"?"daftar":"masuk";render()};
 const af=$("#authForm");if(af)af.onsubmit=ev=>{ev.preventDefault();const f=Object.fromEntries(new FormData(af));
  if(mode==="masuk"){const u=db.users.find(x=>x.email===f.email.trim()&&x.password===f.password);if(!u)return toast("Email atau kata sandi salah");db.session=u.id}
  else{if(db.users.some(x=>x.email===f.email.trim()))return toast("Email sudah terdaftar");const u={id:db.seq.u++,nama:f.nama.trim(),nis:f.nis.trim(),email:f.email.trim(),password:f.password,role:"siswa"};db.users.push(u);db.session=u.id}
  save();view="beranda";render()};
 const qi=$("#q");if(qi)qi.oninput=()=>{q=qi.value;const p=qi.selectionStart;render();const n=$("#q");n.focus();n.setSelectionRange(p,p)};
 const ks=$("#kat");if(ks)ks.onchange=()=>{kat=ks.value;render()};
 document.querySelectorAll("[data-daftar]").forEach(b=>b.onclick=()=>{const id=+b.dataset.daftar,e=db.ekskul.find(x=>x.id===id);
  if(sisa(e)===0)return toast("Kuota sudah penuh");if(aktif(db.session,id))return;
  db.daftar.push({id:db.seq.d++,user:db.session,ekskul:id,tanggal:new Date().toLocaleDateString("id-ID"),status:"diterima"});save();render();toast("Berhasil mendaftar "+e.nama)});
 document.querySelectorAll("[data-batal]").forEach(b=>b.onclick=()=>{const d=aktif(db.session,+b.dataset.batal);if(d){d.status="dibatalkan";save();render();toast("Pendaftaran dibatalkan")}});
 const pf=$("#pf");if(pf)pf.onsubmit=ev=>{ev.preventDefault();const f=Object.fromEntries(new FormData(pf)),u=me();u.nama=f.nama.trim();u.nis=f.nis.trim();if(f.password)u.password=f.password;save();render();toast("Profil disimpan")};
 document.querySelectorAll("[data-hapus]").forEach(b=>b.onclick=()=>{const id=+b.dataset.hapus,e=db.ekskul.find(x=>x.id===id);
  const d=dlg(`<form method="dialog"><h3>Hapus ${esc(e.nama)}?</h3><p class="meta" style="margin:0">Data pendaftarannya ikut terhapus.</p><div class="row"><button class="btn" value="x">Batal</button><button class="btn danger" id="yes" value="y">Hapus</button></div></form>`);
  $("#yes").onclick=()=>{db.ekskul=db.ekskul.filter(x=>x.id!==id);db.daftar=db.daftar.filter(x=>x.ekskul!==id);save();render();toast("Ekstrakurikuler dihapus")}});
 document.querySelectorAll("[data-peserta]").forEach(b=>b.onclick=()=>{const id=+b.dataset.peserta,e=db.ekskul.find(x=>x.id===id);
  const r=db.daftar.filter(d=>d.ekskul===id&&d.status==="diterima");
  dlg(`<form method="dialog"><h3>Peserta ${esc(e.nama)}</h3>${r.length?`<div class="scroll"><table><tr><th>Nama</th><th>NIS</th></tr>${r.map(d=>{const u=db.users.find(x=>x.id===d.user)||{};return `<tr><td>${esc(u.nama||"-")}</td><td>${esc(u.nis||"-")}</td></tr>`}).join("")}</table></div>`:'<p class="meta">Belum ada peserta.</p>'}<button class="btn primary">Tutup</button></form>`)});
 document.querySelectorAll("[data-edit]").forEach(b=>b.onclick=()=>{const id=+b.dataset.edit,e=db.ekskul.find(x=>x.id===id)||{nama:"",kategori:"",jadwal:"",pembina:"",kuota:20,deskripsi:""};
  const d=dlg(`<form id="ef"><h3>${id?"Ubah":"Tambah"} ekstrakurikuler</h3>
  <label>Nama<input name="nama" value="${esc(e.nama)}" required></label><label>Kategori<input name="kategori" value="${esc(e.kategori)}" required></label>
  <label>Jadwal<input name="jadwal" value="${esc(e.jadwal)}" required></label><label>Pembina<input name="pembina" value="${esc(e.pembina)}" required></label>
  <label>Kuota<input name="kuota" type="number" min="1" value="${e.kuota}" required></label><label>Deskripsi<textarea name="deskripsi" rows="3">${esc(e.deskripsi)}</textarea></label>
  <div class="row"><button type="button" class="btn" id="cx">Batal</button><button class="btn primary">Simpan</button></div></form>`);
  $("#cx").onclick=()=>d.close();
  $("#ef").onsubmit=ev=>{ev.preventDefault();const f=Object.fromEntries(new FormData(ev.target));f.kuota=Math.max(1,+f.kuota);
   if(id)Object.assign(db.ekskul.find(x=>x.id===id),f);else db.ekskul.push({id:db.seq.e++,...f});
   save();d.close();render();toast("Data disimpan")}});
}
render();
