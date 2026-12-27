// CONTENT SETUP: paste the published CSV URL for your Google Sheet below.
// Expected columns: Type, Title, Body, Reference
// Type should be "Song" or "Verse". Keep the sheet published as CSV for public reading.
const CONTENT_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vQENnCuWd9iehotE2HgfhUNEwDD605Faw2h_HtimR4ezNiEtWYbuP0lCPLG3nhZ0oFffITp2fKOe1Do/pub?gid=0&single=true&output=csv";

// The first number from the supplied trust banner is used for WhatsApp.
// Confirm that this number is WhatsApp-enabled before publishing.
const WHATSAPP_NUMBER = "919605937922";

const demoSongs = [];
const demoVerses = [];

let songs = demoSongs;
let verses = demoVerses;
const $ = (id) => document.getElementById(id);

function parseCSV(text) {
  const rows=[]; let row=[], cell="", quoted=false;
  for(let i=0;i<text.length;i++){
    const c=text[i], n=text[i+1];
    if(c === '"' && quoted && n === '"'){cell+='"';i++;}
    else if(c === '"'){quoted=!quoted;}
    else if(c === ',' && !quoted){row.push(cell);cell="";}
    else if((c === '\n' || c === '\r') && !quoted){if(c==='\r'&&n==='\n')i++;row.push(cell);if(row.some(v=>v.trim()))rows.push(row);row=[];cell="";}
    else cell+=c;
  }
  row.push(cell);if(row.some(v=>v.trim()))rows.push(row);
  if(!rows.length)return [];
  const headers=rows.shift().map(h=>h.trim().toLowerCase());
  return rows.map(r=>Object.fromEntries(headers.map((h,i)=>[h,(r[i]||"").trim()])));
}
function renderSongs(filter=""){
  const list=$("songList"); list.innerHTML="";
  const found=songs.filter(s=>(s.title||"").toLowerCase().includes(filter.toLowerCase()));
  if(!found.length){list.innerHTML='<p class="empty">No song lyrics have been added yet. Please check again later.</p>';return;}
  found.forEach(song=>{
    const b=document.createElement("button");b.className="resource-item";
    const left=document.createElement("span");const strong=document.createElement("strong");strong.textContent=song.title||"Untitled song";left.append(strong);
    const arrow=document.createElement("span");arrow.className="arrow";arrow.textContent="→";b.append(left,arrow);
    b.addEventListener("click",()=>{ $("songTitle").textContent=song.title||""; $("songLyrics").textContent=song.body||""; $("songList").hidden=true; $("songSearch").parentElement.hidden=true; $("songReader").hidden=false; });
    list.append(b);
  });
}
function renderVerses(filter=""){
  const list=$("verseList");list.innerHTML="";
  const found=verses.filter(v=>`${v.reference||""} ${v.title||""} ${v.body||""}`.toLowerCase().includes(filter.toLowerCase()));
  if(!found.length){list.innerHTML='<p class="empty">No Bible verses have been added yet. Please check again later.</p>';return;}
  found.forEach(v=>{
    const item=document.createElement("div");item.className="resource-item";item.style.display="block";item.style.cursor="default";
    const title=document.createElement("strong");title.textContent=v.reference||v.title||"Bible verse";
    const body=document.createElement("small");body.style.fontSize="12px";body.style.lineHeight="1.7";body.style.whiteSpace="pre-wrap";body.textContent=v.body||"";
    item.append(title,body);list.append(item);
  });
}
async function loadContent(){
  if(!CONTENT_CSV_URL.startsWith("https://")) {
    $("songList").innerHTML='<p class="empty">Song lyrics will appear here once the EGM content sheet is connected.</p>';
    $("verseList").innerHTML='<p class="empty">Bible verses will appear here once the EGM content sheet is connected.</p>';return;
  }
  try{
    const response=await fetch(CONTENT_CSV_URL,{cache:"no-store"});
    if(!response.ok)throw new Error("Could not load content");
    const data=parseCSV(await response.text());
    songs=data.filter(x=>(x.type||"").toLowerCase()==="song");
    verses=data.filter(x=>(x.type||"").toLowerCase()==="verse");
    renderSongs();renderVerses();
  }catch(e){
    $("songList").innerHTML='<p class="empty">Could not load song lyrics at the moment. Please try again later.</p>';
    $("verseList").innerHTML='<p class="empty">Could not load Bible verses at the moment. Please try again later.</p>';
  }
}
document.querySelectorAll(".resource-tab").forEach(tab=>tab.addEventListener("click",()=>{
  document.querySelectorAll(".resource-tab").forEach(t=>{t.classList.toggle("active",t===tab);t.setAttribute("aria-selected",t===tab?"true":"false")});
  document.querySelectorAll(".resource-content").forEach(c=>c.classList.toggle("active",c.id===tab.dataset.tab));
}));
$("songSearch").addEventListener("input",e=>renderSongs(e.target.value));
$("verseSearch").addEventListener("input",e=>renderVerses(e.target.value));
$("backSongs").addEventListener("click",()=>{$("songReader").hidden=true;$("songList").hidden=false;$("songSearch").parentElement.hidden=false});
document.querySelectorAll("[data-course]").forEach(link=>link.addEventListener("click",()=>{$("course").value=link.dataset.course}));
$("enquiryForm").addEventListener("submit",e=>{
  e.preventDefault();
  const name=$("name").value.trim(),phone=$("phone").value.trim(),course=$("course").value||"General enquiry",message=$("message").value.trim();
  const text=`Hello Eternal Glory Mission,\nI would like to make an enquiry.\nName: ${name}\nPhone: ${phone}\nProgramme: ${course}\nMessage: ${message}`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`,"_blank","noopener");
});
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target)}}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));
const toggle=document.querySelector(".menu-toggle"),nav=document.querySelector(".nav");
toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open))});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
$("year").textContent=new Date().getFullYear();
loadContent();
