// ------------------------------------------------------------
// Reels data: edit captions, usernames and comments here.
// ------------------------------------------------------------
const REELS = [
  {
    video: "videos/reel1.mp4",
    user: "office.chaos.daily",
    initials: "OC",
    color: "linear-gradient(135deg,#4facfe,#00c6fb)",
    verified: true,
    caption: "\"Happiness is up!\" 📈 …from 50.1 to 50.3 😐 No labels, no units, and a y-axis that's been zoomed in until a tiny change looks like a miracle. Always check the axis. #misleadinggraphs #digitalliteracy #checktheaxis",
    audio: "office.chaos.daily · Original audio",
    likes: 8214,
    commentCount: 312,
    shares: 1048,
    comments: [
      { user: "priya.codes", initials: "PC", color: "#e1306c", text: "50.1 → 50.3 and they threw a whole city-wide party 😭😭", when: "2h", likes: 482 },
      { user: "rahul_m", initials: "RM", color: "#f77737", text: "the boss dancing on the table while the intern does all the work is too real 💀", when: "3h", likes: 219 },
      { user: "ananya.reads", initials: "AR", color: "#833ab4", text: "'what is this even measuring?' is going to be my reaction to every chart now", when: "5h", likes: 97 },
      { user: "the.real.intern", initials: "TI", color: "#405de6", text: "the guy running down the road shouting HUSS is me after the presentation", when: "6h", likes: 1203 },
      { user: "kabir.sh", initials: "KS", color: "#2ecc71", text: "my company's quarterly report has entered the chat", when: "1d", likes: 64 },
    ],
  },
  {
    video: "videos/reel2.mp4",
    user: "campus.street.talks",
    initials: "CS",
    color: "linear-gradient(135deg,#f093fb,#f5576c)",
    verified: false,
    caption: "Average package ₹30 lakhs?? 🤯 Batch of 21, three people got ₹1.8 crore… so nobody lied, but the average still tells you almost nothing. Ask for the median ☕ #averages #statistics #criticalthinking",
    audio: "campus.street.talks · Original audio",
    likes: 5637,
    commentCount: 187,
    shares: 642,
    comments: [
      { user: "meera.v", initials: "MV", color: "#fd1d1d", text: "bhaiya's chai average being ₹209 because of ONE customer is sending me 😂", when: "1h", likes: 356 },
      { user: "aditya_k", initials: "AK", color: "#fcaf45", text: "'so nobody lied' is the scariest line in statistics", when: "4h", likes: 290 },
      { user: "zoya.sketches", initials: "ZS", color: "#5851db", text: "every college brochure needs to watch this", when: "4h", likes: 88 },
      { user: "dev.patel_", initials: "DP", color: "#1abc9c", text: "he really should be on YouTube though ☕📈", when: "8h", likes: 141 },
      { user: "sana.writes", initials: "SW", color: "#c13584", text: "median > mean, I'll die on this hill 📊", when: "1d", likes: 57 },
    ],
  },
  {
    video: "videos/reel3.mp4",
    user: "think.before.you.share",
    initials: "TB",
    color: "linear-gradient(135deg,#43e97b,#38f9d7)",
    verified: true,
    caption: "Sneeze causes bad luck?! 🤧 Happened after ≠ caused by. Two things happening back to back is a sequence, not proof. Before you buy into a spicy viral trend, check if there's actually a cause. #correlationvscausation #medialiteracy",
    audio: "think.before.you.share · Original audio",
    likes: 12480,
    commentCount: 426,
    shares: 2311,
    comments: [
      { user: "arjun.nair", initials: "AN", color: "#3897f0", text: "ice cream sales and shark attacks both go up in summer. checkmate 🦈🍦", when: "30m", likes: 734 },
      { user: "isha.k", initials: "IK", color: "#e1306c", text: "showing this to my uncle who forwards everything on whatsapp", when: "2h", likes: 1092 },
      { user: "nikhil_r", initials: "NR", color: "#f56040", text: "Exhibit 02 with her head on the table is the most dramatic evidence I've ever seen 😂", when: "3h", likes: 205 },
      { user: "tanvi.studies", initials: "TS", color: "#8e44ad", text: "the case-file graphics are so good, explained better than 3 stats lectures", when: "7h", likes: 318 },
      { user: "rohan.x", initials: "RX", color: "#27ae60", text: "I sneezed this morning and then my exam got postponed. coincidence? (yes)", when: "1d", likes: 76 },
    ],
  },
];

const EMOJIS = ["❤️", "🙌", "🔥", "👏", "😢", "😍", "😮", "😂"];

// ------------------------------------------------------------
// Icons
// ------------------------------------------------------------
const ICON = {
  heart: '<svg viewBox="0 0 24 24"><path d="M12 20.5s-7.5-4.6-9.3-9.6C1.6 7.6 3.7 4 7.2 4c2 0 3.6 1.1 4.8 2.8C13.2 5.1 14.8 4 16.8 4c3.5 0 5.6 3.6 4.5 6.9-1.8 5-9.3 9.6-9.3 9.6z"/></svg>',
  comment: '<svg viewBox="0 0 24 24"><path d="M20.7 16.4A9 9 0 1 0 17 20l4 1z"/></svg>',
  share: '<svg viewBox="0 0 24 24"><path d="M21.5 3L10 14.2M21.5 3l-7 18-4.5-6.8L3 10z"/></svg>',
  save: '<svg viewBox="0 0 24 24"><path d="M19 21l-7-6-7 6V4.5A1.5 1.5 0 0 1 6.5 3h11A1.5 1.5 0 0 1 19 4.5z"/></svg>',
  more: '<svg viewBox="0 0 24 24"><circle class="fill" cx="12" cy="5" r="1.7"/><circle class="fill" cx="12" cy="12" r="1.7"/><circle class="fill" cx="12" cy="19" r="1.7"/></svg>',
  music: '<svg viewBox="0 0 24 24"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg>',
  verified: '<svg class="verified" viewBox="0 0 24 24"><path class="fill" d="M12 1.5l2.6 1.9 3.2-.1 1 3 2.6 1.9-1 3.1 1 3.1-2.6 1.9-1 3-3.2-.1L12 22.5l-2.6-1.9-3.2.1-1-3-2.6-1.9 1-3.1-1-3.1 2.6-1.9 1-3 3.2.1z"/><path d="M8 12.2l2.7 2.6L16.2 9" stroke="#fff" stroke-width="2.2"/></svg>',
  muted: '<svg viewBox="0 0 24 24"><path class="fill" d="M3 9.5h4l5-4.5v14l-5-4.5H3z"/><path d="M16 9l5 6M21 9l-5 6"/></svg>',
  sound: '<svg viewBox="0 0 24 24"><path class="fill" d="M3 9.5h4l5-4.5v14l-5-4.5H3z"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12"/></svg>',
  heartSolid: '<svg viewBox="0 0 24 24"><path d="M12 20.5s-7.5-4.6-9.3-9.6C1.6 7.6 3.7 4 7.2 4c2 0 3.6 1.1 4.8 2.8C13.2 5.1 14.8 4 16.8 4c3.5 0 5.6 3.6 4.5 6.9-1.8 5-9.3 9.6-9.3 9.6z"/></svg>',
};

// ------------------------------------------------------------
// Saved state (likes, saves, follows, your comments)
// ------------------------------------------------------------
const STORE_KEY = "reels-state-v1";
let state = {};
try { state = JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch { state = {}; }
function saveState() { try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch {} }
function reelState(i) {
  return (state[i] ||= { liked: false, saved: false, following: false, myComments: [], likedComments: {} });
}

let muted = true; // browsers only allow autoplay while muted; tap a reel to turn sound on

// ------------------------------------------------------------
// Helpers
// ------------------------------------------------------------
function formatCount(n) {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1).replace(/\.0$/, "") + "M";
  if (n >= 10_000) return (n / 1000).toFixed(1).replace(/\.0$/, "") + "K";
  return n.toLocaleString("en-US");
}
function escapeHTML(s) {
  return s.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function formatCaption(text) {
  return escapeHTML(text).replace(/#\w+/g, t => `<span class="tag">${t}</span>`);
}
const toastEl = document.getElementById("toast");
let toastTimer;
function toast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 1800);
}
function popAnimation(el) {
  el.classList.remove("pop");
  void el.offsetWidth;
  el.classList.add("pop");
}

// ------------------------------------------------------------
// Build the feed
// ------------------------------------------------------------
const feed = document.getElementById("feed");

REELS.forEach((reel, i) => {
  const s = reelState(i);
  const el = document.createElement("section");
  el.className = "reel";
  el.dataset.index = i;
  el.innerHTML = `
    <video src="${reel.video}" loop muted playsinline preload="auto"></video>
    <div class="tap-layer"></div>
    <div class="mute-pill">${ICON.muted}</div>
    <div class="sound-hint">${ICON.muted}</div>

    <div class="rail">
      <button class="rail-item like-btn ${s.liked ? "liked" : ""}" aria-label="Like">${ICON.heart}<span class="like-count"></span></button>
      <button class="rail-item comment-btn" aria-label="Comment">${ICON.comment}<span class="comment-count"></span></button>
      <button class="rail-item share-btn" aria-label="Share">${ICON.share}<span>${formatCount(reel.shares)}</span></button>
      <button class="rail-item save-btn ${s.saved ? "saved" : ""}" aria-label="Save">${ICON.save}</button>
      <button class="rail-item more-btn" aria-label="More">${ICON.more}</button>
      <div class="audio-disc" style="background:${reel.color}">${reel.initials}</div>
    </div>

    <div class="info">
      <div class="user-row">
        <span class="avatar" style="background:${reel.color}">${reel.initials}</span>
        <span class="username">${reel.user}${reel.verified ? ICON.verified : ""}</span>
        <button class="follow-btn ${s.following ? "following" : ""}">${s.following ? "Following" : "Follow"}</button>
      </div>
      <p class="caption">${formatCaption(reel.caption)}</p>
      <div class="audio-row">${ICON.music}<div class="marquee"><span>${escapeHTML(reel.audio)}</span><span>${escapeHTML(reel.audio)}</span></div></div>
    </div>

    <div class="progress"><div></div></div>
  `;
  feed.appendChild(el);
  updateCounts(i);
  wireReel(el, i);
});

function updateCounts(i) {
  const el = feed.children[i];
  const s = reelState(i);
  const reel = REELS[i];
  el.querySelector(".like-count").textContent = formatCount(reel.likes + (s.liked ? 1 : 0));
  el.querySelector(".comment-count").textContent = formatCount(reel.commentCount + s.myComments.length);
}

function setLiked(i, liked) {
  const s = reelState(i);
  s.liked = liked;
  saveState();
  const btn = feed.children[i].querySelector(".like-btn");
  btn.classList.toggle("liked", liked);
  if (liked) popAnimation(btn);
  updateCounts(i);
}

function wireReel(el, i) {
  const video = el.querySelector("video");
  const tap = el.querySelector(".tap-layer");
  const pill = el.querySelector(".mute-pill");
  const bar = el.querySelector(".progress div");
  const s = reelState(i);

  // Single tap = mute/unmute, double tap = like with a heart burst
  let lastTap = 0, singleTimer;
  tap.addEventListener("click", e => {
    const now = Date.now();
    if (now - lastTap < 280) {
      clearTimeout(singleTimer);
      lastTap = 0;
      showBurst(el, e);
      if (!reelState(i).liked) setLiked(i, true);
      return;
    }
    lastTap = now;
    singleTimer = setTimeout(() => {
      muted = !muted;
      applyMute();
      pill.innerHTML = muted ? ICON.muted : ICON.sound;
      pill.classList.add("show");
      setTimeout(() => pill.classList.remove("show"), 700);
    }, 280);
  });

  el.querySelector(".like-btn").addEventListener("click", () => setLiked(i, !reelState(i).liked));
  el.querySelector(".comment-btn").addEventListener("click", () => openComments(i));

  el.querySelector(".save-btn").addEventListener("click", e => {
    s.saved = !s.saved;
    saveState();
    e.currentTarget.classList.toggle("saved", s.saved);
    popAnimation(e.currentTarget);
    toast(s.saved ? "Saved to your collection" : "Removed from saved");
  });

  el.querySelector(".share-btn").addEventListener("click", () => {
    const url = location.href.split("#")[0];
    Promise.resolve(navigator.clipboard?.writeText(url))
      .then(() => toast("Link copied"))
      .catch(() => toast("Couldn't copy the link"));
  });

  el.querySelector(".more-btn").addEventListener("click", () => toast("More options coming soon"));

  el.querySelector(".follow-btn").addEventListener("click", e => {
    s.following = !s.following;
    saveState();
    e.currentTarget.textContent = s.following ? "Following" : "Follow";
    e.currentTarget.classList.toggle("following", s.following);
  });

  el.querySelector(".caption").addEventListener("click", e => e.currentTarget.classList.toggle("open"));

  video.addEventListener("timeupdate", () => {
    if (video.duration) bar.style.width = (video.currentTime / video.duration) * 100 + "%";
  });
}

function showBurst(el, e) {
  const rect = el.getBoundingClientRect();
  const b = document.createElement("div");
  b.className = "burst";
  b.style.left = e.clientX - rect.left + "px";
  b.style.top = e.clientY - rect.top + "px";
  b.style.setProperty("--tilt", (Math.random() * 30 - 15).toFixed(0) + "deg");
  b.innerHTML = ICON.heartSolid;
  el.appendChild(b);
  b.addEventListener("animationend", () => b.remove());
}

function applyMute() {
  document.querySelectorAll(".reel").forEach(r => {
    r.querySelector("video").muted = muted;
    r.querySelector(".sound-hint").innerHTML = muted ? ICON.muted : ICON.sound;
  });
}

// ------------------------------------------------------------
// Play only the reel that's on screen
// ------------------------------------------------------------
let currentIndex = 0;
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    const video = entry.target.querySelector("video");
    if (entry.isIntersecting) {
      currentIndex = Number(entry.target.dataset.index);
      video.currentTime = 0;
      video.muted = muted;
      video.play().catch(() => {
        // Some browsers block sound-on autoplay; fall back to muted
        muted = true; applyMute(); video.play().catch(() => {});
      });
    } else {
      video.pause();
    }
  });
}, { root: feed, threshold: 0.6 });
document.querySelectorAll(".reel").forEach(r => observer.observe(r));

// Arrow keys on a laptop
document.addEventListener("keydown", e => {
  if (document.body.classList.contains("sheet-open") || document.activeElement.tagName === "INPUT") return;
  if (e.key === "ArrowDown" || e.key === "ArrowUp") {
    e.preventDefault();
    const next = Math.max(0, Math.min(REELS.length - 1, currentIndex + (e.key === "ArrowDown" ? 1 : -1)));
    feed.children[next].scrollIntoView({ behavior: "smooth" });
  } else if (e.key === "l") {
    setLiked(currentIndex, !reelState(currentIndex).liked);
  } else if (e.key === "m") {
    muted = !muted; applyMute();
  }
});

// ------------------------------------------------------------
// Comments sheet
// ------------------------------------------------------------
const app = document.body;
const list = document.getElementById("commentList");
const form = document.getElementById("commentForm");
const input = document.getElementById("commentInput");
const postBtn = document.getElementById("postBtn");
let openIndex = null;

document.getElementById("emojiBar").innerHTML = EMOJIS.map(e => `<button type="button">${e}</button>`).join("");
document.getElementById("emojiBar").addEventListener("click", e => {
  if (e.target.tagName !== "BUTTON") return;
  input.value += e.target.textContent;
  postBtn.disabled = !input.value.trim();
  input.focus();
});

function commentHTML(c, key, liked, isNew) {
  const likes = c.likes + (liked ? 1 : 0);
  return `
    <li class="comment ${isNew ? "new" : ""}" data-key="${key}">
      <span class="avatar small" style="background:${c.color}">${c.initials}</span>
      <div class="c-body">
        <div class="c-head"><b>${escapeHTML(c.user)}</b><span class="when">${c.when}</span></div>
        <div class="c-text">${escapeHTML(c.text)}</div>
        <div class="c-meta"><button type="button" class="reply">Reply</button></div>
      </div>
      <button type="button" class="c-like ${liked ? "liked" : ""}" aria-label="Like comment">${ICON.heart}<span>${likes ? formatCount(likes) : ""}</span></button>
    </li>`;
}

function renderComments(i) {
  const s = reelState(i);
  const mine = s.myComments.map((c, n) => commentHTML(c, "m" + n, !!s.likedComments["m" + n], false));
  const theirs = REELS[i].comments.map((c, n) => commentHTML(c, "c" + n, !!s.likedComments["c" + n], false));
  list.innerHTML = mine.reverse().join("") + theirs.join("");
}

function openComments(i) {
  openIndex = i;
  renderComments(i);
  input.placeholder = `Add a comment for ${REELS[i].user}…`;
  list.scrollTop = 0;
  app.classList.add("sheet-open");
}
function closeComments() {
  app.classList.remove("sheet-open");
  input.blur();
  openIndex = null;
}
document.getElementById("sheetBackdrop").addEventListener("click", closeComments);
document.addEventListener("keydown", e => { if (e.key === "Escape") closeComments(); });

// Swipe the sheet down to close it
const sheet = document.getElementById("sheet");
let dragStartY = null;
sheet.addEventListener("touchstart", e => {
  if (e.target.closest(".comment-list, .comment-form, .emoji-bar")) return;
  dragStartY = e.touches[0].clientY;
});
sheet.addEventListener("touchend", e => {
  if (dragStartY !== null && e.changedTouches[0].clientY - dragStartY > 60) closeComments();
  dragStartY = null;
});

list.addEventListener("click", e => {
  const s = reelState(openIndex);
  const li = e.target.closest(".comment");
  if (!li) return;
  const key = li.dataset.key;

  if (e.target.closest(".c-like")) {
    s.likedComments[key] = !s.likedComments[key];
    saveState();
    const isMine = key.startsWith("m");
    const c = isMine ? s.myComments[Number(key.slice(1))] : REELS[openIndex].comments[Number(key.slice(1))];
    const btn = li.querySelector(".c-like");
    btn.classList.toggle("liked", s.likedComments[key]);
    const likes = c.likes + (s.likedComments[key] ? 1 : 0);
    btn.querySelector("span").textContent = likes ? formatCount(likes) : "";
    if (s.likedComments[key]) popAnimation(btn);
  } else if (e.target.closest(".reply")) {
    const name = li.querySelector(".c-head b").textContent;
    input.value = `@${name} `;
    postBtn.disabled = false;
    input.focus();
  }
});

input.addEventListener("input", () => { postBtn.disabled = !input.value.trim(); });

form.addEventListener("submit", e => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text || openIndex === null) return;
  const s = reelState(openIndex);
  s.myComments.push({ user: "you", initials: "DL", color: "linear-gradient(135deg,#7f5cff,#ff5c8a)", text, when: "now", likes: 0 });
  saveState();
  input.value = "";
  postBtn.disabled = true;
  renderComments(openIndex);
  list.firstElementChild?.classList.add("new");
  list.scrollTop = 0;
  updateCounts(openIndex);
});
