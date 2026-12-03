// Tambahkan foto teman di folder photos, lalu daftarkan di array ini.
const friends=[
{name:"Nama Teman 1",note:"Momen bersama teman",category:"teman",image:"photos/teman-1.jpg"},
{name:"Nama Teman 2",note:"Kenangan di kampus",category:"kampus",image:"photos/teman-2.jpg"},
{name:"Nama Teman 3",note:"Kegiatan bersama",category:"kegiatan",image:"photos/teman-3.jpg"},
{name:"Nama Teman 4",note:"Momen kebersamaan",category:"teman",image:"photos/teman-4.jpg"},
{name:"Nama Teman 5",note:"Aktivitas kampus",category:"kampus",image:"photos/teman-5.jpg"},
{name:"Nama Teman 6",note:"Hari yang berkesan",category:"kegiatan",image:"photos/teman-6.jpg"},
{name:"Nama Teman 7",note:"Sahabat dan cerita",category:"teman",image:"photos/teman-7.jpg"},
{name:"Nama Teman 8",note:"Kenangan kuliah",category:"kampus",image:"photos/teman-8.jpg"}
];
let shown=[...friends],index=0;
const grid=document.getElementById("galleryGrid"),box=document.getElementById("lightbox"),big=document.getElementById("big"),caption=document.getElementById("caption");
function render(filter="all"){shown=friends.filter(p=>filter==="all"||p.category===filter);grid.innerHTML="";shown.forEach((p,i)=>{let card=document.createElement("figure");card.className="card";card.innerHTML=`<img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.onerror=null;this.src='avatar.svg'"><figcaption>${p.name}<small>${p.note}</small></figcaption>`;card.onclick=()=>openPhoto(i);grid.appendChild(card)})}
render();
document.querySelectorAll(".filters button").forEach(b=>b.onclick=()=>{document.querySelectorAll(".filters button").forEach(x=>x.classList.remove("active"));b.classList.add("active");render(b.dataset.filter)});
function openPhoto(i){index=i;updatePhoto();box.classList.add("open")}
function updatePhoto(){let p=shown[index];big.src=p.image;big.alt=p.name;caption.textContent=p.name+" — "+p.note}
function close(){box.classList.remove("open")}
document.getElementById("close").onclick=close;
document.getElementById("prev").onclick=()=>{index=(index-1+shown.length)%shown.length;updatePhoto()};
document.getElementById("next").onclick=()=>{index=(index+1)%shown.length;updatePhoto()};
box.onclick=e=>{if(e.target===box)close()};
document.addEventListener("keydown",e=>{if(e.key==="Escape")close();if(box.classList.contains("open")&&e.key==="ArrowLeft")document.getElementById("prev").click();if(box.classList.contains("open")&&e.key==="ArrowRight")document.getElementById("next").click()});
document.getElementById("menu").onclick=()=>document.getElementById("links").classList.toggle("open");
document.querySelectorAll("#links a").forEach(a=>a.onclick=()=>document.getElementById("links").classList.remove("open"));
document.getElementById("year").textContent=new Date().getFullYear();