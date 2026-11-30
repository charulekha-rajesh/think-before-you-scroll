// ------------------------------------------------------------
// Where the videos are loaded from.
// Online, they come from jsDelivr (a free, fast CDN that serves files from this
// GitHub repo) because GitHub Pages itself can be very slow at sending videos.
// VIDEO_COMMIT is the commit whose videos jsDelivr serves. If you change or add
// a video: commit and push it first, then put that commit's ID here and push again.
// Opened from your own computer (double-clicking index.html), the local videos/ folder is used.
// ------------------------------------------------------------
const VIDEO_COMMIT = "1ba99f84ff96ce88f92934f7c923fb8711e82257";
const VIDEO_BASE = location.protocol === "file:"
  ? "videos/"
  : `https://cdn.jsdelivr.net/gh/charulekha-rajesh/think-before-you-scroll@${VIDEO_COMMIT}/videos/`;

// ------------------------------------------------------------
// Reels data: edit captions, usernames and comments here.
// ------------------------------------------------------------
const REELS = [
  {
    video: "reel1.mp4",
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
    video: "reel2.mp4",
    user: "campus.street.talks",
    initials: "CS",
    color: "linear-gradient(135deg,#f093fb,#f5576c)",
    verified: false,
    caption: "Average package ₹30 LPA?! 🤯 Batch of 21: 18 people got ₹5 lakhs and three got ₹1.8 crore. The mean is ₹30 LPA, the median is ₹5 LPA. Nobody lied, but the average hides almost everyone. Always ask for the median ☕ #averages #statistics #criticalthinking",
    audio: "campus.street.talks · Original audio",
    likes: 5637,
    commentCount: 187,
    shares: 642,
    comments: [
      { user: "meera.v", initials: "MV", color: "#fd1d1d", text: "mean ₹30 LPA, median ₹5 LPA. that salary chart said everything 😭", when: "1h", likes: 356 },
      { user: "aditya_k", initials: "AK", color: "#fcaf45", text: "'so nobody lied' is the scariest line in statistics", when: "4h", likes: 290 },
      { user: "zoya.sketches", initials: "ZS", color: "#5851db", text: "every college brochure needs to watch this", when: "4h", likes: 88 },
      { user: "dev.patel_", initials: "DP", color: "#1abc9c", text: "he really should be on YouTube though ☕📈", when: "8h", likes: 141 },
      { user: "sana.writes", initials: "SW", color: "#c13584", text: "median > mean, I'll die on this hill 📊", when: "1d", likes: 57 },
    ],
  },
  {
    video: "reel3.mp4",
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
  {
    video: "reel4.mp4",
    user: "proof.or.promo",
    initials: "PP",
    color: "linear-gradient(135deg,#f7971e,#ffd200)",
    verified: false,
    caption: "\"92% said HAY Protein worked!\" 💪 …in a poll of followers who already lift six days a week, while everyone who quit in week one never voted. A poll of your own fans isn't proof. Always ask who's missing from the sample. #biasedsample #influencers #digitalliteracy",
    audio: "proof.or.promo · Original audio",
    likes: 9731,
    commentCount: 268,
    shares: 1377,
    comments: [
      { user: "vikram.lifts", initials: "VL", color: "#e67e22", text: "92% of people who were already jacked say the protein made them jacked. groundbreaking 😭", when: "45m", likes: 912 },
      { user: "nisha.p", initials: "NP", color: "#c13584", text: "'look at these guns' with the group grunting in the background killed me 💀", when: "2h", likes: 487 },
      { user: "aarav.reviews", initials: "AR", color: "#3897f0", text: "the skincare before/after where only the lighting changed… every influencer ever", when: "4h", likes: 263 },
      { user: "quit.in.week.one", initials: "QW", color: "#7f8c8d", text: "I quit in week one and nobody asked me either 🙋", when: "6h", likes: 1418 },
      { user: "riya.teaches", initials: "RT", color: "#16a085", text: "'ask who's missing from the sample' should be a poster in every classroom", when: "1d", likes: 155 },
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
  play: '<svg viewBox="0 0 24 24"><path class="fill" d="M8 5.2v13.6L19.2 12z"/></svg>',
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

let muted = true; // browsers only allow autoplay while muted; use the speaker button to turn sound on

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
  // Split out hashtags first, then escape each piece, so an apostrophe (&#39;) is never mistaken for a hashtag
  return text.split(/(#\w+)/).map(part =>
    part.startsWith("#") ? `<span class="tag">${escapeHTML(part)}</span>` : escapeHTML(part)
  ).join("");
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
// The feed is laid out as: [copy of last reel] reel 1, reel 2, reel 3 [copy of first reel].
// When you land on a copy we silently jump to the real reel, so scrolling loops forever
// in both directions.
// ------------------------------------------------------------
const feed = document.getElementById("feed");
const N = REELS.length;
const ORDER = [N - 1, ...REELS.map((_, i) => i), 0];

function buildReel(i) {
  const reel = REELS[i];
  const s = reelState(i);
  const el = document.createElement("section");
  el.className = "reel";
  el.dataset.index = i;
  el.innerHTML = `
    <div class="stage">
      <video src="${VIDEO_BASE + reel.video}" loop muted playsinline preload="metadata"></video>
      <div class="tap-layer"></div>
      <div class="play-pill">${ICON.play}</div>
      <div class="mute-pill">${ICON.muted}</div>
      <button class="sound-btn" aria-label="Turn sound on"><span>${ICON.muted}</span></button>
      <div class="progress"><div></div></div>
    </div>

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
  `;
  return el;
}

ORDER.forEach(i => {
  const el = buildReel(i);
  feed.appendChild(el);
  wireReel(el, i);
});
REELS.forEach((_, i) => syncReel(i));

// Every copy of reel i on the page (the real one plus any loop copy)
function sectionsFor(i) {
  return feed.querySelectorAll(`.reel[data-index="${i}"]`);
}

// Bring likes, saves, follows and counts up to date on every copy of reel i
function syncReel(i) {
  const s = reelState(i);
  const reel = REELS[i];
  sectionsFor(i).forEach(el => {
    el.querySelector(".like-btn").classList.toggle("liked", s.liked);
    el.querySelector(".save-btn").classList.toggle("saved", s.saved);
    const follow = el.querySelector(".follow-btn");
    follow.textContent = s.following ? "Following" : "Follow";
    follow.classList.toggle("following", s.following);
    el.querySelector(".like-count").textContent = formatCount(reel.likes + (s.liked ? 1 : 0));
    el.querySelector(".comment-count").textContent = formatCount(reel.commentCount + s.myComments.length);
  });
}
const updateCounts = syncReel;

function setLiked(i, liked, fromEl) {
  reelState(i).liked = liked;
  saveState();
  syncReel(i);
  if (liked) popAnimation((fromEl || current || sectionsFor(i)[0]).querySelector(".like-btn"));
}

function togglePause(el) {
  if (!el) return;
  const video = el.querySelector("video");
  if (video.paused) {
    video.play().catch(() => {});
    el.classList.remove("paused");
  } else {
    video.pause();
    el.classList.add("paused");
  }
}

function toggleMute(el) {
  muted = !muted;
  applyMute();
  if (!el) return;
  const pill = el.querySelector(".mute-pill");
  pill.innerHTML = muted ? ICON.muted : ICON.sound;
  pill.classList.add("show");
  clearTimeout(pill._t);
  pill._t = setTimeout(() => pill.classList.remove("show"), 700);
}

function wireReel(el, i) {
  const video = el.querySelector("video");
  const tap = el.querySelector(".tap-layer");
  const bar = el.querySelector(".progress div");

  // Single tap = pause/play, double tap = like with a heart burst
  let lastTap = 0, singleTimer;
  tap.addEventListener("click", e => {
    const now = Date.now();
    if (now - lastTap < 280) {
      clearTimeout(singleTimer);
      lastTap = 0;
      showBurst(el, e);
      if (!reelState(i).liked) setLiked(i, true, el);
      return;
    }
    lastTap = now;
    singleTimer = setTimeout(() => togglePause(el), 280);
  });

  el.querySelector(".sound-btn").addEventListener("click", () => toggleMute(el));
  el.querySelector(".like-btn").addEventListener("click", () => setLiked(i, !reelState(i).liked, el));
  el.querySelector(".comment-btn").addEventListener("click", () => openComments(i));

  el.querySelector(".save-btn").addEventListener("click", e => {
    const s = reelState(i);
    s.saved = !s.saved;
    saveState();
    syncReel(i);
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

  el.querySelector(".follow-btn").addEventListener("click", () => {
    const s = reelState(i);
    s.following = !s.following;
    saveState();
    syncReel(i);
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
  feed.querySelectorAll(".reel").forEach(r => {
    r.querySelector("video").muted = muted;
    const btn = r.querySelector(".sound-btn");
    btn.querySelector("span").innerHTML = muted ? ICON.muted : ICON.sound;
    btn.setAttribute("aria-label", muted ? "Turn sound on" : "Turn sound off");
  });
}

// ------------------------------------------------------------
// Only fully download the reel on screen and the ones just above and below it.
// Loading every video at once makes them all fight for bandwidth and stutter online.
// ------------------------------------------------------------
function warmUp(el) {
  [el, el.previousElementSibling, el.nextElementSibling].forEach(r => {
    const v = r && r.querySelector("video");
    if (v && v.preload !== "auto") v.preload = "auto";
  });
}

// ------------------------------------------------------------
// Play only the reel that's on screen
// ------------------------------------------------------------
let currentIndex = 0;
let current = null;
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    const el = entry.target;
    const video = el.querySelector("video");
    if (entry.isIntersecting) {
      current = el;
      currentIndex = Number(el.dataset.index);
      warmUp(el);
      el.classList.remove("paused");
      // After a loop jump, carry on from where the copy was instead of restarting
      video.currentTime = el.dataset.carry ? Number(el.dataset.carry) : 0;
      delete el.dataset.carry;
      video.muted = muted;
      video.play().catch(() => {
        // Some browsers block sound-on autoplay; fall back to muted
        muted = true; applyMute(); video.play().catch(() => {});
      });
    } else {
      video.pause();
      el.classList.remove("paused");
    }
  });
}, { root: feed, threshold: 0.6 });
feed.querySelectorAll(".reel").forEach(r => observer.observe(r));

// ------------------------------------------------------------
// Endless loop: swap a copy for the real reel once scrolling stops
// ------------------------------------------------------------
function feedPos() {
  return Math.round(feed.scrollTop / feed.clientHeight);
}
function jumpTo(pos) {
  const from = feed.children[feedPos()];
  const to = feed.children[pos];
  to.dataset.carry = from.querySelector("video").currentTime;
  feed.scrollTop = pos * feed.clientHeight;
}
function onSettle() {
  const pos = feedPos();
  if (pos === 0) jumpTo(N);            // copy of the last reel -> real last reel
  else if (pos === N + 1) jumpTo(1);   // copy of the first reel -> real first reel
}
let settleTimer;
feed.addEventListener("scroll", () => {
  clearTimeout(settleTimer);
  settleTimer = setTimeout(onSettle, 120);
}, { passive: true });
feed.addEventListener("scrollend", () => {
  clearTimeout(settleTimer);
  onSettle();
});

// Start on the real first reel, and stay on the same reel if the window resizes
feed.scrollTop = feed.clientHeight;
let lastPos = 1;
feed.addEventListener("scroll", () => { lastPos = feedPos(); }, { passive: true });
window.addEventListener("resize", () => { feed.scrollTop = lastPos * feed.clientHeight; });

// Keyboard on a laptop: arrows to move, space or K to pause, M to mute, L to like
document.addEventListener("keydown", e => {
  if (document.body.classList.contains("sheet-open") || document.activeElement.tagName === "INPUT") return;
  if (e.key === "ArrowDown" || e.key === "ArrowUp") {
    e.preventDefault();
    const next = Math.max(0, Math.min(N + 1, feedPos() + (e.key === "ArrowDown" ? 1 : -1)));
    feed.children[next].scrollIntoView({ behavior: "smooth" });
  } else if (e.key === " " || e.key === "k") {
    if (document.activeElement.tagName === "BUTTON") return;
    e.preventDefault();
    togglePause(current);
  } else if (e.key === "l") {
    setLiked(currentIndex, !reelState(currentIndex).liked);
  } else if (e.key === "m") {
    toggleMute(current);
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
