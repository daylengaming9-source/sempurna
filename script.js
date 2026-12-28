const pages = [...document.querySelectorAll(".page")];
let currentPage = document.querySelector(".page.active")?.id || "page1";
let pageTurning = false;

function showPage(id, direction = "next") {
  if (pageTurning || id === currentPage) return;
  const outgoing = document.getElementById(currentPage);
  const incoming = document.getElementById(id);
  if (!outgoing || !incoming) return;

  pageTurning = true;
  const outClass = direction === "prev" ? "flip-out-prev" : "flip-out-next";
  const inClass = direction === "prev" ? "flip-in-prev" : "flip-in-next";

  // Put the new sheet underneath, then turn the current sheet over it.
  incoming.classList.add("active", inClass);
  outgoing.classList.add(outClass);
  window.scrollTo({ top: 0, behavior: "auto" });

  setTimeout(() => {
    outgoing.classList.remove("active", outClass);
    incoming.classList.remove(inClass);
    currentPage = id;
    pageTurning = false;
  }, 1060);
}
document.getElementById("homeLink").addEventListener("click", e => { e.preventDefault(); showPage("page1", "prev"); });
document.getElementById("openStory").addEventListener("click", () => showPage("page2", "next"));
document.getElementById("backCover").addEventListener("click", () => showPage("page1", "prev"));
document.getElementById("openMusic").addEventListener("click", () => showPage("musicPage", "next"));
document.getElementById("backToWords").addEventListener("click", () => showPage("page2", "prev"));
document.getElementById("toPage3").addEventListener("click", () => showPage("page3", "next"));
document.getElementById("backPage2").addEventListener("click", () => showPage("page2", "prev"));
document.getElementById("toPage4").addEventListener("click", () => showPage("page4", "next"));
document.getElementById("backPage3").addEventListener("click", () => showPage("page3", "prev"));
document.getElementById("toPage5").addEventListener("click", () => showPage("page5", "next"));
document.getElementById("backPage4").addEventListener("click", () => showPage("page4", "prev"));
document.getElementById("restart").addEventListener("click", () => showPage("page1", "prev"));

const audio = document.getElementById("audioPlayer");
const playBtn = document.getElementById("playBtn");
const stopBtn = document.getElementById("stopBtn");
const repeatBtn = document.getElementById("repeatBtn");
const vinyl = document.getElementById("vinyl");

// Musik otomatis memakai file yang ditentukan di atribut src pada index.html.
audio.addEventListener("loadedmetadata", () => {
  document.getElementById("duration").textContent = formatTime(audio.duration);
});
audio.addEventListener("error", () => {
  document.getElementById("songStatus").textContent = "Pastikan file MP3 ada di folder music dan nama filenya sesuai dengan src di index.html.";
});
playBtn.addEventListener("click", async () => {
  if (!audio.src) return;
  if (audio.paused) {
    try {
      await audio.play();
      playBtn.textContent = "Ⅱ";
      vinyl.classList.add("playing");
    } catch {
      document.getElementById("songStatus").textContent = "Periksa file lagu di folder music.";
    }
  } else {
    audio.pause();
    playBtn.textContent = "▶";
    vinyl.classList.remove("playing");
  }
});
stopBtn.addEventListener("click", () => {
  audio.pause();
  audio.currentTime = 0;
  playBtn.textContent = "▶";
  vinyl.classList.remove("playing");
});
repeatBtn.addEventListener("click", () => {
  audio.loop = !audio.loop;
  repeatBtn.classList.toggle("active", audio.loop);
  repeatBtn.setAttribute("aria-pressed", String(audio.loop));
  document.getElementById("songStatus").textContent = audio.loop ? "Repeat is on" : "A song chosen just for this moment";
});
audio.addEventListener("timeupdate", () => {
  if (audio.duration) document.getElementById("progressBar").style.width = `${audio.currentTime / audio.duration * 100}%`;
  document.getElementById("currentTime").textContent = formatTime(audio.currentTime);
});
audio.addEventListener("ended", () => {
  playBtn.textContent = "▶";
  vinyl.classList.remove("playing");
});

function formatTime(s) { if (!Number.isFinite(s)) return "0:00"; return `${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,"0")}`; }

