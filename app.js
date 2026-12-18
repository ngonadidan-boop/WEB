const KEYS = {
  users: "lyricspot_v16_users",
  session: "lyricspot_v16_session",
  profile: "lyricspot_v16_profile",
  premium: "lyricspot_v16_premium",
  playlists: "lyricspot_v16_playlists",
  recents: "lyricspot_v16_recents",
  following: "lyricspot_v16_following",
  taste: "lyricspot_v16_taste",
  searchHistory: "lyricspot_v16_search_history",
  lastPlayed: "lyricspot_v16_last_played",
  audioMode: "lyricspot_v16_audio_mode",
};

const POPULAR_50_ARTISTS = [
  "The Weeknd", "Drake", "Taylor Swift", "Burna Boy", "Wizkid",
  "Tems", "Billie Eilish", "Kendrick Lamar", "SZA", "Rema",
  "Davido", "Asake", "Ayra Starr", "Bad Bunny", "Rihanna",
  "Beyonce", "Chris Brown", "Travis Scott", "Future", "J. Cole",
  "Eminem", "Kanye West", "Nas", "2Pac", "The Notorious B.I.G.",
  "Snoop Dogg", "50 Cent", "Lil Wayne", "Nicki Minaj", "Doja Cat",
  "Ariana Grande", "Dua Lipa", "Justin Bieber", "Ed Sheeran", "Bruno Mars",
  "Frank Ocean", "Tyler, The Creator", "Central Cee", "Dave", "Stormzy",
  "Omah Lay", "Fireboy DML", "Tyla", "Uncle Waffles", "Adele",
  "Coldplay", "Imagine Dragons", "Tame Impala", "Post Malone", "Metro Boomin",
];

const SEARCH_HUB_CARDS = [
  { title: "Music", sub: "Songs, albums & 50 artists", color: "linear-gradient(135deg,#1db954,#0d4f25)", cat: "music" },
  { title: "Podcasts", sub: "Shows, culture & interviews", color: "linear-gradient(135deg,#7c3aed,#312e81)", cat: "podcast" },
  { title: "Audiobooks", sub: "Bestsellers & stories", color: "linear-gradient(135deg,#0284c7,#0f172a)", cat: "audiobook" },
  { title: "Live Events", sub: "Tours, concerts & live sets", color: "linear-gradient(135deg,#db2777,#581c87)", cat: "live" },
];

const BROWSE_TWO_COL = [
  { name: "Made For You", query: "Tems", color: "#1e3a8a" },
  { name: "2026 in Music", query: "pop hits 2026", color: "#15803d" },
  { name: "2026 in Podcasts", query: "podcast interview", color: "#6d28d9" },
  { name: "Upcoming Releases", query: "new album 2026", color: "#be185d" },
  { name: "New Releases", query: "latest hits", color: "#047857" },
  { name: "Afro", query: "Afrobeats", color: "#b45309" },
  { name: "Pop", query: "Pop hits", color: "#db2777" },
  { name: "Grand Theft Auto VI", query: "Miami synthwave hip hop", color: "#ec4899" },
  { name: "Comedy", query: "stand up comedy", color: "#d97706" },
  { name: "Educational", query: "science history podcast", color: "#0284c7" },
  { name: "Hip-Hop", query: "Hip-Hop", color: "#991b1b" },
  { name: "Party", query: "Party dance", color: "#c026d3" },
  { name: "Mood", query: "Mood chill", color: "#4f46e5" },
  { name: "Gospel", query: "Gospel worship", color: "#ca8a04" },
  { name: "Discover", query: "Indie discovery", color: "#0d9488" },
  { name: "R&B", query: "R&B soul", color: "#7e22ce" },
  { name: "Chill", query: "Chill lofi", color: "#0369a1" },
  { name: "Rock", query: "Rock anthems", color: "#52525b" },
  { name: "Jazz", query: "Jazz instrumental", color: "#92400e" },
  { name: "Anime", query: "Anime soundtrack", color: "#e11d48" },
  { name: "Gaming", query: "Gaming electronic", color: "#16a34a" },
  { name: "K-Pop", query: "K-Pop", color: "#f43f5e" },
  { name: "Latin", query: "Reggaeton Latin", color: "#ea580c" },
  { name: "Metal", query: "Heavy Metal", color: "#27272a" },
  { name: "Classical", query: "Classical symphony", color: "#334155" },
];

const WEEKDAY = new Date().toLocaleDateString("en-US", { weekday: "long" });

const HOME_SHELVES = [
  { id: "liked_albums", title: "Albums featuring songs you like", query: "Billie Eilish", premium: false },
  { id: "more_like", title: "More like your taste", query: "Frank Ocean", premium: false },
  { id: "pop_radio", title: "Popular radio", query: "Bruno Mars", premium: false },
  { id: "pop_albums", title: "Popular albums and singles", query: "top hits 2026", premium: true },
  { id: "made_for_you", title: "Made For You", query: "Tems", premium: false },
  { id: "soundtrack_day", title: `Soundtrack your ${WEEKDAY}`, query: "good vibes", premium: false },
  { id: "top_picks", title: "Top picks in music", query: "The Weeknd", premium: true },
  { id: "throwback", title: "Throwback (Classic Rappers)", query: "90s hip hop classic", premium: false },
  { id: "todays_hits", title: "Today's Biggest Hits", query: "pop hits 2026", premium: true },
  { id: "workout", title: "Workout", query: "gym workout hip hop", premium: false },
  { id: "chill", title: "Chill", query: "chill lofi r&b", premium: false },
  { id: "party", title: "Party", query: "dance party anthems", premium: false },
  { id: "sad", title: "Sad Songs", query: "sad acoustic ballad", premium: false },
  { id: "sing", title: "Sing Along", query: "karaoke pop classics", premium: false },
  { id: "discover", title: "Discover New Songs", query: "new music 2026", premium: true },
  { id: "genres", title: "Explore your genres", query: "indie alternative rock", premium: false },
  { id: "instrumental", title: "Instrumental", query: "instrumental piano beats", premium: false },
  { id: "party_essentials", title: "Party Essentials", query: "club hits", premium: false },
];

const SVG_PLAY = `<path d="M7.05 3.606l13.49 7.788a.7.7 0 0 1 0 1.212L7.05 20.394A.7.7 0 0 1 6 19.788V4.212a.7.7 0 0 1 1.05-.606z"/>`;
const SVG_PAUSE = `<path d="M5.7 3a.7.7 0 0 0-.7.7v16.6a.7.7 0 0 0 .7.7h2.6a.7.7 0 0 0 .7-.7V3.7a.7.7 0 0 0-.7-.7H5.7zm10 0a.7.7 0 0 0-.7.7v16.6a.7.7 0 0 0 .7.7h2.6a.7.7 0 0 0 .7-.7V3.7a.7.7 0 0 0-.7-.7h-2.6z"/>`;
const SVG_HEART = `<path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>`;

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function userKey(base, email) {
  return `${base}_${encodeURIComponent((email || "guest").toLowerCase())}`;
}

let activeAccount = readStorage(KEYS.session, { email: "guest", name: "Member" });

function loadUserState(email) {
  const id = email || "guest";
  return {
    profile: readStorage(userKey(KEYS.profile, id), {
      name: activeAccount?.name || "Member",
      bio: "Music lover",
      color: "#1db954",
    }),
    premium: readStorage(userKey(KEYS.premium, id), { active: false, plan: "Free" }),
    playlists: readStorage(userKey(KEYS.playlists, id), [{ id: "liked", name: "Liked Songs", tracks: [] }]),
    recents: readStorage(userKey(KEYS.recents, id), []),
    following: readStorage(userKey(KEYS.following, id), []),
    taste: readStorage(userKey(KEYS.taste, id), {}),
    searchHistory: readStorage(userKey(KEYS.searchHistory, id), { songs: [], albums: [], playlists: [] }),
    lastPlayed: readStorage(userKey(KEYS.lastPlayed, id), null),
  };
}

let userState = loadUserState(activeAccount?.email);
let profile = userState.profile;
let premium = userState.premium;
let playlists = userState.playlists;
let recents = userState.recents;
let following = userState.following;
let taste = userState.taste;
let searchHistory = userState.searchHistory;
let lastPlayed = userState.lastPlayed;
let audioMode = localStorage.getItem(KEYS.audioMode) || "full_first";

let currentSong = null;
let currentQueue = [];
let activePlaylistId = "liked";
let activeArtistName = "";
let activeArtistTracks = [];
let syncedLines = [];
let activeLyricIndex = -1;
let lyricsVisible = false;
let userScrolledLyricsAt = 0;
let lyricsRafId = null;
let selectedPlan = { name: "Individual", price: "$11.99/mo" };
let toastTimer;
let popupTimer;
let searchRequestToken = 0;
let playRequestToken = 0;
const fullAudioCache = new Map();

const audioPlayer = document.getElementById("audioPlayer");
const toastEl = document.getElementById("toast");
const searchInput = document.getElementById("searchInput");
const searchPopup = document.getElementById("searchPopup");
const clearSearchBtn = document.getElementById("clearSearchBtn");
const nowPlayingModal = document.getElementById("nowPlayingModal");
const miniLikeBtn = document.getElementById("miniLikeBtn");
const npLikeBtn = document.getElementById("npLikeBtn");
const seekBar = document.getElementById("seekBar");
const npSeekBar = document.getElementById("npSeekBar");
const toggleLyricsBtn = document.getElementById("toggleLyricsBtn");
const npLyricsCard = document.getElementById("npLyricsCard");
const npLyricsBox = document.getElementById("npLyricsBox");

const searchHubGridEl = document.getElementById("searchHubGrid");
const recentSearchesSectionEl = document.getElementById("recentSearchesSection");
const browseHeadingEl = Array.from(document.querySelectorAll("#view-search .section-title"))
  .find((el) => el.textContent.trim() === "Browse all");
const browseTwoColGridEl = document.getElementById("browseTwoColGrid");

function saveState() {
  try {
    const id = activeAccount?.email || "guest";
    localStorage.setItem(KEYS.session, JSON.stringify(activeAccount));
    localStorage.setItem(userKey(KEYS.profile, id), JSON.stringify(profile));
    localStorage.setItem(userKey(KEYS.premium, id), JSON.stringify(premium));
    localStorage.setItem(userKey(KEYS.playlists, id), JSON.stringify(playlists));
    localStorage.setItem(userKey(KEYS.recents, id), JSON.stringify(recents));
    localStorage.setItem(userKey(KEYS.following, id), JSON.stringify(following));
    localStorage.setItem(userKey(KEYS.taste, id), JSON.stringify(taste));
    localStorage.setItem(userKey(KEYS.searchHistory, id), JSON.stringify(searchHistory));
    localStorage.setItem(userKey(KEYS.lastPlayed, id), JSON.stringify(lastPlayed));
    localStorage.setItem(KEYS.audioMode, audioMode);
  } catch {}
}

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.add("hidden"), 2500);
}

function hiRes(url) {
  return url ? url.replace("100x100", "400x400") : "";
}

function splitArtists(str) {
  if (!str) return [];
  return str
    .split(/\s*(?:,|&|feat\.?|ft\.?| x | with )\s*/i)
    .map((s) => s.trim())
    .filter(Boolean);
}

function getFollowerCount(name) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = (hash * 31 + name.charCodeAt(i)) % 95000000;
  const total = 1200000 + hash + (isFollowing(name) ? 1 : 0);
  if (total >= 1e6) return `${(total / 1e6).toFixed(1)}M followers`;
  return `${Math.round(total / 1e3)}K followers`;
}

function isFollowing(name) {
  return following.some((a) => a.toLowerCase() === name.toLowerCase());
}

function toggleFollow(name, btnEl) {
  if (isFollowing(name)) {
    following = following.filter((a) => a.toLowerCase() !== name.toLowerCase());
    showToast(`Unfollowed ${name}`);
  } else {
    following.unshift(name);
    showToast(`Following ${name}`);
  }
  saveState();
  if (btnEl) {
    const f = isFollowing(name);
    btnEl.textContent = f ? "Following" : "Follow";
    btnEl.classList.toggle("following", f);
  }
  if (activeArtistName.toLowerCase() === name.toLowerCase()) {
    document.getElementById("artistFollowersText").textContent = getFollowerCount(name);
  }
}

function createSvg(pathMarkup, className = "") {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  if (className) svg.setAttribute("class", className);
  svg.innerHTML = pathMarkup;
  return svg;
}

function setSearchBrowseClutterHidden(hidden) {
  [searchHubGridEl, recentSearchesSectionEl, browseHeadingEl, browseTwoColGridEl].forEach((el) => {
    if (el) el.classList.toggle("hidden", hidden);
  });
}

// Navigation
function switchView(view) {
  document.querySelectorAll(".view").forEach((v) => v.classList.add("hidden"));
  document.getElementById(`view-${view}`).classList.remove("hidden");
  document.querySelectorAll(".b-nav-btn").forEach((b) => b.classList.toggle("active", b.dataset.view === view));
  if (view === "library") renderLibrary();
  if (view === "playlist") renderPlaylistView(activePlaylistId);
  if (view === "search") {
    renderRecentSearches();
    if (document.getElementById("searchResultsWrap").classList.contains("hidden")) {
      setSearchBrowseClutterHidden(false);
    }
  }
  document.getElementById("mainScroll").scrollTop = 0;
}

document.querySelectorAll(".b-nav-btn").forEach((btn) => {
  btn.addEventListener("click", () => switchView(btn.dataset.view));
});

// Top Chips
document.querySelectorAll(".top-chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".top-chip").forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    const cat = chip.dataset.cat;
    if (cat === "all" || cat === "music") switchView("home");
    else loadCategoryView(cat);
  });
});

async function loadCategoryView(cat) {
  switchView("category");
  const grid = document.getElementById("catGrid");
  grid.textContent = "";
  const hint = document.createElement("p");
  hint.className = "hint";
  hint.textContent = "Loading...";
  grid.appendChild(hint);

  const titles = {
    podcast: ["Podcasts", "Top shows & conversations", "podcast", "music interview"],
    audiobook: ["Audiobooks", "Bestsellers & stories", "audiobook", "bestseller fiction"],
    live: ["Live Events", "Tours, concerts & live recordings", "song", "live concert"],
  };
  const [title, sub, media, term] = titles[cat] || titles.podcast;
  document.getElementById("catTitle").textContent = title;
  document.getElementById("catSubtitle").textContent = sub;

  try {
    const res = await fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(term)}&media=${media}&limit=16`);
    const data = await res.json();
    grid.textContent = "";
    (data.results || []).forEach((item) => {
      const card = document.createElement("div");
      card.className = "media-card";
      const img = document.createElement("img");
      img.className = "media-art";
      img.src = hiRes(item.artworkUrl100 || item.artworkUrl600);
      img.alt = item.collectionName || item.trackName || "Cover";
      const st = document.createElement("strong");
      st.textContent = item.collectionName || item.trackName || "Untitled";
      const sp = document.createElement("span");
      sp.textContent = item.artistName || "";
      card.append(img, st, sp);
      card.addEventListener("click", () => {
        if (item.previewUrl) {
          playSong({
            trackId: item.trackId || item.collectionId,
            trackName: item.trackName || item.collectionName,
            artistName: item.artistName,
            artworkUrl100: item.artworkUrl100,
            previewUrl: item.previewUrl,
          }, [], false);
        } else {
          showToast("Preview unavailable");
        }
      });
      grid.appendChild(card);
    });
  } catch {
    grid.textContent = "";
    const err = document.createElement("p");
    err.className = "hint";
    err.textContent = "Could not load items.";
    grid.appendChild(err);
  }
}

// Profile & Premium
function applyProfileUI() {
  const av = document.getElementById("topAvatar");
  if (av) {
    av.textContent = (profile.name || "U").charAt(0).toUpperCase();
    av.style.background = profile.color || "#1db954";
  }
}

const profileModal = document.getElementById("profileModal");
document.getElementById("topProfileBtn").addEventListener("click", () => {
  document.getElementById("profName").value = profile.name;
  document.getElementById("profBio").value = profile.bio || "";
  document.getElementById("profColor").value = profile.color || "#1db954";
  profileModal.classList.remove("hidden");
});
document.getElementById("closeProfileModal").addEventListener("click", () => profileModal.classList.add("hidden"));
document.getElementById("profileForm").addEventListener("submit", (e) => {
  e.preventDefault();
  profile = {
    name: document.getElementById("profName").value.trim() || "Member",
    bio: document.getElementById("profBio").value.trim(),
    color: document.getElementById("profColor").value,
  };
  saveState();
  applyProfileUI();
  buildHomePage();
  profileModal.classList.add("hidden");
  showToast("Profile updated");
});

function applyPremiumUI() {
  const status = document.getElementById("premiumStatusText");
  const cancelBtn = document.getElementById("cancelPremiumBtn");
  if (premium.active) {
    status.textContent = `Active Plan: ${premium.plan} — all new releases unlocked!`;
    cancelBtn.classList.remove("hidden");
  } else {
    status.textContent = "You are currently on the Free plan. New releases require Premium.";
    cancelBtn.classList.add("hidden");
  }
}

document.querySelectorAll(".plan-card").forEach((c) => {
  c.addEventListener("click", () => {
    document.querySelectorAll(".plan-card").forEach((x) => x.classList.remove("selected"));
    c.classList.add("selected");
    selectedPlan = { name: c.dataset.plan, price: c.dataset.price };
    document.getElementById("selectedPlanLabel").textContent = `${selectedPlan.name} (${selectedPlan.price})`;
  });
});

document.getElementById("paymentForm").addEventListener("submit", (e) => {
  e.preventDefault();
  premium = { active: true, plan: selectedPlan.name };
  saveState();
  applyPremiumUI();
  e.target.reset();
  showToast(`Premium ${premium.plan} activated!`);
});

document.getElementById("cancelPremiumBtn").addEventListener("click", () => {
  premium = { active: false, plan: "Free" };
  saveState();
  applyPremiumUI();
  showToast("Switched to Free");
});

// Home Page (NO search bar/button, NO Continue card)
function buildHomePage() {
  const root = document.getElementById("homeShelves");
  root.textContent = "";

  const hero = document.createElement("section");
  hero.style.marginBottom = "18px";
  const h1 = document.createElement("h1");
  h1.className = "page-title";
  h1.style.marginBottom = "4px";
  h1.textContent = `Welcome back, ${profile.name}`;
  const sub = document.createElement("p");
  sub.className = "hint";
  sub.textContent = "Tap your bottom player to continue your last song.";
  hero.append(h1, sub);
  root.appendChild(hero);

  const recSec = document.createElement("section");
  const recTitle = document.createElement("h2");
  recTitle.className = "section-title tappable";
  recTitle.textContent = "Recently Played";
  recTitle.addEventListener("click", () => switchView("library"));
  const recRow = document.createElement("div");
  recRow.className = "shelf-row";
  recRow.id = "homeRecentsRow";
  recSec.append(recTitle, recRow);
  root.appendChild(recSec);
  renderHomeRecents();

  const tasteSec = document.createElement("section");
  tasteSec.id = "tasteShelfSection";
  tasteSec.className = "hidden";
  const tasteTitle = document.createElement("h2");
  tasteTitle.className = "section-title tappable";
  tasteTitle.id = "tasteShelfTitle";
  const tasteRow = document.createElement("div");
  tasteRow.className = "shelf-row";
  tasteRow.id = "tasteShelfRow";
  tasteSec.append(tasteTitle, tasteRow);
  root.appendChild(tasteSec);
  refreshTasteShelf();

  HOME_SHELVES.slice(0, 4).forEach((s) => root.appendChild(createShelf(s)));

  const artSec = document.createElement("section");
  const artTitle = document.createElement("h2");
  artTitle.className = "section-title tappable";
  artTitle.textContent = "Popular Artists (50)";
  artTitle.addEventListener("click", () => {
    searchInput.value = "popular artists";
    runSearch();
  });
  const artRow = document.createElement("div");
  artRow.className = "shelf-row";
  artSec.append(artTitle, artRow);
  root.appendChild(artSec);

  POPULAR_50_ARTISTS.forEach((name, idx) => {
    const card = document.createElement("div");
    card.className = "media-card artist-card";
    const img = document.createElement("img");
    img.className = "media-art";
    img.alt = name;
    img.loading = "lazy";
    const st = document.createElement("strong");
    st.textContent = name;
    const sp = document.createElement("span");
    sp.textContent = getFollowerCount(name);
    card.append(img, st, sp);
    card.addEventListener("click", () => openArtistPage(name));
    artRow.appendChild(card);
    if (idx < 14) fetchAndFillArt(name, img);
    else setTimeout(() => fetchAndFillArt(name, img), (idx - 13) * 180);
  });

  HOME_SHELVES.slice(4).forEach((s) => root.appendChild(createShelf(s)));
}

function createShelf(shelf) {
  const sec = document.createElement("section");
  const h2 = document.createElement("h2");
  h2.className = "section-title tappable";
  h2.textContent = shelf.title;
  h2.addEventListener("click", () => {
    searchInput.value = shelf.query;
    runSearch();
  });
  const row = document.createElement("div");
  row.className = "shelf-row";
  sec.append(h2, row);

  fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(shelf.query)}&entity=song&limit=6`)
    .then((r) => r.json())
    .then((data) => (data.results || []).forEach((s) => row.appendChild(createSongCard(s, data.results, shelf.premium))))
    .catch(() => {});
  return sec;
}

function createSongCard(song, queue, requiresPremium = false) {
  const card = document.createElement("div");
  card.className = "media-card";
  const img = document.createElement("img");
  img.className = "media-art";
  img.src = hiRes(song.artworkUrl100);
  img.alt = song.trackName || "Cover";
  img.loading = "lazy";
  if (requiresPremium) {
    const b = document.createElement("span");
    b.className = "prem-badge";
    b.textContent = "PREMIUM";
    card.appendChild(b);
  }
  const st = document.createElement("strong");
  st.textContent = song.trackName;
  const sp = document.createElement("span");
  sp.textContent = song.artistName;
  card.append(img, st, sp);
  card.addEventListener("click", () => playSong(song, queue, requiresPremium));
  return card;
}

async function fetchAndFillArt(name, imgEl) {
  try {
    const res = await fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(name)}&entity=song&limit=1`);
    const data = await res.json();
    const hit = data.results?.[0];
    if (hit?.artworkUrl100) imgEl.src = hiRes(hit.artworkUrl100);
  } catch {}
}

function renderHomeRecents() {
  const row = document.getElementById("homeRecentsRow");
  if (!row) return;
  row.textContent = "";
  if (!recents.length) {
    const h = document.createElement("p");
    h.className = "hint";
    h.textContent = "Tap any song to build Recently Played.";
    row.appendChild(h);
    return;
  }
  recents.slice(0, 10).forEach((s) => row.appendChild(createSongCard(s, recents, false)));
}

function refreshTasteShelf() {
  const entries = Object.entries(taste).sort((a, b) => b[1] - a[1]);
  const sec = document.getElementById("tasteShelfSection");
  if (!sec || !entries.length) return;
  const topGenre = entries[0][0];
  sec.classList.remove("hidden");
  const title = document.getElementById("tasteShelfTitle");
  title.textContent = `More ${topGenre} like you play`;
  title.onclick = () => {
    searchInput.value = topGenre;
    runSearch();
  };
  fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(topGenre)}&entity=song&limit=8`)
    .then((r) => r.json())
    .then((data) => {
      const row = document.getElementById("tasteShelfRow");
      row.textContent = "";
      (data.results || []).forEach((s) => row.appendChild(createSongCard(s, data.results, false)));
    })
    .catch(() => {});
}

// Search Hub, 2-Column Browse, Live Popup & Recents
function buildSearchHub() {
  const hub = document.getElementById("searchHubGrid");
  hub.textContent = "";
  SEARCH_HUB_CARDS.forEach((c) => {
    const el = document.createElement("div");
    el.className = "hub-card";
    el.style.background = c.color;
    const st = document.createElement("strong");
    st.textContent = c.title;
    const sp = document.createElement("span");
    sp.textContent = c.sub;
    el.append(st, sp);
    el.addEventListener("click", () => {
      if (c.cat === "music") switchView("home");
      else loadCategoryView(c.cat);
    });
    hub.appendChild(el);
  });

  const twoCol = document.getElementById("browseTwoColGrid");
  twoCol.textContent = "";
  BROWSE_TWO_COL.forEach((item) => {
    const tile = document.createElement("div");
    tile.className = "browse-tile";
    tile.style.background = item.color;
    const st = document.createElement("strong");
    st.textContent = item.name;
    const img = document.createElement("img");
    img.loading = "lazy";
    img.alt = item.name;
    tile.append(st, img);
    tile.addEventListener("click", () => {
      searchHistory.playlists = [item.name, ...searchHistory.playlists.filter((x) => x !== item.name)].slice(0, 5);
      saveState();
      renderRecentSearches();
      searchInput.value = item.query;
      runSearch();
    });
    twoCol.appendChild(tile);
    fetchAndFillArt(item.query, img);
  });
}

function renderRecentSearches() {
  const fill = (id, arr) => {
    const el = document.getElementById(id);
    el.textContent = "";
    if (!arr.length) {
      const h = document.createElement("span");
      h.className = "hint";
      h.textContent = "None yet";
      el.appendChild(h);
      return;
    }
    arr.forEach((label) => {
      const b = document.createElement("button");
      b.className = "recent-pill";
      b.type = "button";
      b.textContent = label;
      b.addEventListener("click", () => {
        searchInput.value = label;
        runSearch();
      });
      el.appendChild(b);
    });
  };
  fill("recentSongsList", searchHistory.songs);
  fill("recentAlbumsList", searchHistory.albums);
  fill("recentPlaylistsList", searchHistory.playlists);
}

document.getElementById("clearRecentsBtn").addEventListener("click", () => {
  searchHistory = { songs: [], albums: [], playlists: [] };
  saveState();
  renderRecentSearches();
});

searchInput.addEventListener("input", () => {
  const q = searchInput.value.trim();
  clearSearchBtn.classList.toggle("hidden", !q);
  clearTimeout(popupTimer);
  if (!q) {
    searchPopup.classList.add("hidden");
    return;
  }
  const token = ++searchRequestToken;
  popupTimer = setTimeout(async () => {
    try {
      const res = await fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(q)}&entity=song&limit=8`);
      const data = await res.json();
      if (token !== searchRequestToken) return;
      const tracks = data.results || [];
      const aEl = document.getElementById("popupArtists");
      const sEl = document.getElementById("popupSongs");
      aEl.textContent = "";
      sEl.textContent = "";

      const seen = new Set();
      tracks.forEach((t) => {
        const primary = splitArtists(t.artistName)[0] || t.artistName;
        if (!seen.has(primary) && seen.size < 3) {
          seen.add(primary);
          const item = document.createElement("div");
          item.className = "popup-item artist";
          const img = document.createElement("img");
          img.src = hiRes(t.artworkUrl100);
          img.alt = primary;
          const meta = document.createElement("div");
          const st = document.createElement("strong");
          st.textContent = primary;
          const sp = document.createElement("span");
          sp.textContent = getFollowerCount(primary);
          meta.append(st, sp);
          item.append(img, meta);
          item.addEventListener("click", () => {
            searchPopup.classList.add("hidden");
            openArtistPage(primary);
          });
          aEl.appendChild(item);
        }
        if (sEl.children.length < 5) {
          const item = document.createElement("div");
          item.className = "popup-item";
          const img = document.createElement("img");
          img.src = t.artworkUrl60 || t.artworkUrl100 || "";
          img.alt = t.trackName || "Track";
          const meta = document.createElement("div");
          const st = document.createElement("strong");
          st.textContent = t.trackName;
          const sp = document.createElement("span");
          sp.textContent = t.artistName;
          meta.append(st, sp);
          item.append(img, meta);
          item.addEventListener("click", () => {
            searchPopup.classList.add("hidden");
            playSong(t, tracks, false);
          });
          sEl.appendChild(item);
        }
      });
      searchPopup.classList.toggle("hidden", !tracks.length);
    } catch {}
  }, 220);
});

clearSearchBtn.addEventListener("click", () => {
  searchInput.value = "";
  clearSearchBtn.classList.add("hidden");
  searchPopup.classList.add("hidden");
  document.getElementById("searchResultsWrap").classList.add("hidden");
  document.getElementById("artistMatchesWrap").classList.add("hidden");
  setSearchBrowseClutterHidden(false);
});

document.addEventListener("click", (e) => {
  if (!e.target.closest(".search-wrap")) searchPopup.classList.add("hidden");
});

async function runSearch() {
  const q = searchInput.value.trim();
  if (!q) return;
  const token = ++searchRequestToken;
  searchPopup.classList.add("hidden");
  switchView("search");
  setSearchBrowseClutterHidden(true);

  const rWrap = document.getElementById("searchResultsWrap");
  const out = document.getElementById("searchResults");
  const aWrap = document.getElementById("artistMatchesWrap");
  const aRow = document.getElementById("artistMatches");
  rWrap.classList.remove("hidden");
  out.textContent = "";

  const loading = document.createElement("p");
  loading.className = "hint";
  loading.textContent = "Searching...";
  out.appendChild(loading);
  aWrap.classList.add("hidden");
  aRow.textContent = "";

  try {
    const res = await fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(q)}&entity=song&limit=15`);
    const data = await res.json();
    if (token !== searchRequestToken) return;

    const songs = data.results || [];
    out.textContent = "";
    if (!songs.length) {
      const empty = document.createElement("p");
      empty.className = "hint";
      empty.textContent = "No results found.";
      out.appendChild(empty);
      return;
    }

    searchHistory.songs = [
      `${songs[0].trackName} — ${songs[0].artistName}`,
      ...searchHistory.songs.filter((x) => !x.startsWith(songs[0].trackName)),
    ].slice(0, 5);
    if (songs[0].collectionName) {
      searchHistory.albums = [
        songs[0].collectionName,
        ...searchHistory.albums.filter((x) => x !== songs[0].collectionName),
      ].slice(0, 5);
    }
    saveState();
    renderRecentSearches();

    const primaryArtist = splitArtists(songs[0].artistName)[0] || songs[0].artistName;

    const artistCard = document.createElement("div");
    artistCard.className = "media-card artist-card";
    const aImg = document.createElement("img");
    aImg.className = "media-art";
    aImg.src = hiRes(songs[0].artworkUrl100);
    aImg.alt = primaryArtist;
    const aName = document.createElement("strong");
    aName.textContent = primaryArtist;
    const aSub = document.createElement("span");
    aSub.textContent = getFollowerCount(primaryArtist);
    artistCard.append(aImg, aName, aSub);
    artistCard.addEventListener("click", () => openArtistPage(primaryArtist));
    aRow.appendChild(artistCard);
    aWrap.classList.remove("hidden");

    const topMatches = songs.slice(0, 5);
    const loadedIds = new Set(topMatches.map((s) => s.trackId));
    topMatches.forEach((s) => out.appendChild(buildTrackRow(s, songs)));

    const moreHeader = document.createElement("h3");
    moreHeader.className = "section-title";
    moreHeader.style.marginTop = "20px";
    moreHeader.textContent = `More by ${primaryArtist}`;
    out.appendChild(moreHeader);

    const moreList = document.createElement("div");
    moreList.className = "track-list";
    out.appendChild(moreList);

    const artistRes = await fetch(
      `https://itunes.apple.com/search?term=${encodeURIComponent(primaryArtist)}&entity=song&limit=35`
    );
    const artistData = await artistRes.json();
    if (token !== searchRequestToken) return;

    const sameArtistSongs = (artistData.results || []).filter((s) => !loadedIds.has(s.trackId));
    sameArtistSongs.forEach((s) => loadedIds.add(s.trackId));

    const initialBatch = sameArtistSongs.slice(0, 12);
    const remainingBatch = sameArtistSongs.slice(12);
    const queue = [...topMatches, ...sameArtistSongs];

    initialBatch.forEach((s) => moreList.appendChild(buildTrackRow(s, queue)));

    if (remainingBatch.length) {
      const showMoreBtn = document.createElement("button");
      showMoreBtn.type = "button";
      showMoreBtn.className = "outline-btn";
      showMoreBtn.style.cssText = "margin-top:12px;align-self:flex-start;";
      showMoreBtn.textContent = `Show ${remainingBatch.length} more by ${primaryArtist}`;
      showMoreBtn.addEventListener("click", () => {
        remainingBatch.forEach((s) => moreList.appendChild(buildTrackRow(s, queue)));
        showMoreBtn.remove();
      });
      out.appendChild(showMoreBtn);
    }
  } catch {
    out.textContent = "";
    const err = document.createElement("p");
    err.className = "hint";
    err.textContent = "Search failed.";
    out.appendChild(err);
  }
}

document.getElementById("searchBtn").addEventListener("click", runSearch);
searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") runSearch();
});

// Artist Page
async function openArtistPage(name) {
  activeArtistName = name;
  switchView("artist");
  document.getElementById("artistHeroName").textContent = name;
  document.getElementById("artistFollowersText").textContent = getFollowerCount(name);
  const fBtn = document.getElementById("artistFollowBtn");
  fBtn.textContent = isFollowing(name) ? "Following" : "Follow";
  fBtn.classList.toggle("following", isFollowing(name));

  const tracksEl = document.getElementById("artistTracks");
  const albumsEl = document.getElementById("artistAlbums");
  const aboutEl = document.getElementById("artistAboutCard");
  const plEl = document.getElementById("artistPlaylists");
  const fansEl = document.getElementById("fansAlsoLike");
  tracksEl.textContent = "";
  const ld = document.createElement("p");
  ld.className = "hint";
  ld.textContent = "Loading...";
  tracksEl.appendChild(ld);
  albumsEl.textContent = "";
  aboutEl.textContent = "";
  plEl.textContent = "";
  fansEl.textContent = "";

  try {
    const [sRes, aRes] = await Promise.all([
      fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(name)}&entity=song&limit=12`),
      fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(name)}&entity=album&limit=8`),
    ]);
    const tracks = (await sRes.json()).results || [];
    const albums = (await aRes.json()).results || [];
    activeArtistTracks = tracks;
    tracksEl.textContent = "";

    const genre = tracks[0]?.primaryGenreName || "Music";
    const heroArt = hiRes(tracks[0]?.artworkUrl100 || albums[0]?.artworkUrl100);
    if (heroArt) document.getElementById("artistHeroImg").src = heroArt;
    document.getElementById("artistHeroMeta").textContent = `${genre} • ${tracks.length} popular tracks`;

    tracks.slice(0, 10).forEach((s) => tracksEl.appendChild(buildTrackRow(s, tracks)));
    albums.forEach((al) => {
      const card = document.createElement("div");
      card.className = "media-card";
      const img = document.createElement("img");
      img.className = "media-art";
      img.src = hiRes(al.artworkUrl100);
      img.alt = al.collectionName || "Album";
      const st = document.createElement("strong");
      st.textContent = al.collectionName;
      const sp = document.createElement("span");
      sp.textContent = (al.releaseDate || "").slice(0, 4);
      card.append(img, st, sp);
      card.addEventListener("click", () => {
        searchInput.value = al.collectionName;
        runSearch();
      });
      albumsEl.appendChild(card);
    });

    if (heroArt) {
      const aboutImg = document.createElement("img");
      aboutImg.src = heroArt;
      aboutImg.alt = name;
      aboutEl.appendChild(aboutImg);
    }
    const aboutText = document.createElement("div");
    const aboutStrong = document.createElement("strong");
    aboutStrong.textContent = name;
    const aboutP = document.createElement("p");
    aboutP.textContent = `${getFollowerCount(name)} • Featured ${genre} artist on LyricSpot.`;
    aboutText.append(aboutStrong, aboutP);
    aboutEl.appendChild(aboutText);

    ["This Is", "Radio", "& Friends"].forEach((suffix) => {
      const title = suffix === "This Is" ? `This Is ${name}` : `${name} ${suffix}`;
      const card = document.createElement("div");
      card.className = "media-card";
      const img = document.createElement("img");
      img.className = "media-art";
      img.src = heroArt;
      img.alt = title;
      const st = document.createElement("strong");
      st.textContent = title;
      const sp = document.createElement("span");
      sp.textContent = "Playlist";
      card.append(img, st, sp);
      card.addEventListener("click", () => {
        if (tracks.length) playSong(tracks[0], tracks, false);
      });
      plEl.appendChild(card);
    });

    const others = POPULAR_50_ARTISTS.filter((a) => a.toLowerCase() !== name.toLowerCase())
      .sort(() => Math.random() - 0.5)
      .slice(0, 8);
    others.forEach((o) => {
      const card = document.createElement("div");
      card.className = "media-card artist-card";
      const img = document.createElement("img");
      img.className = "media-art";
      img.alt = o;
      const st = document.createElement("strong");
      st.textContent = o;
      const sp = document.createElement("span");
      sp.textContent = getFollowerCount(o);
      card.append(img, st, sp);
      card.addEventListener("click", () => openArtistPage(o));
      fansEl.appendChild(card);
      fetchAndFillArt(o, img);
    });
  } catch {
    tracksEl.textContent = "";
    const err = document.createElement("p");
    err.className = "hint";
    err.textContent = "Failed to load artist.";
    tracksEl.appendChild(err);
  }
}

document.getElementById("artistFollowBtn").addEventListener("click", (e) => {
  if (activeArtistName) toggleFollow(activeArtistName, e.currentTarget);
});
document.getElementById("backFromArtistBtn").addEventListener("click", () => switchView("home"));
document.getElementById("artistPlayBtn").addEventListener("click", () => {
  if (activeArtistTracks.length) playSong(activeArtistTracks[0], activeArtistTracks, false);
});
document.getElementById("artistShuffleBtn").addEventListener("click", () => {
  if (!activeArtistTracks.length) return;
  const s = [...activeArtistTracks].sort(() => Math.random() - 0.5);
  playSong(s[0], s, false);
});

// Playlists & Library
function getLiked() {
  return playlists.find((p) => p.id === "liked") || playlists[0];
}
function isLiked(id) {
  return getLiked().tracks.some((t) => t.trackId === id);
}
function toggleLike(song) {
  const liked = getLiked();
  const idx = liked.tracks.findIndex((t) => t.trackId === song.trackId);
  if (idx >= 0) {
    liked.tracks.splice(idx, 1);
    showToast("Removed from Liked Songs");
  } else {
    liked.tracks.unshift(song);
    showToast("Added to Liked Songs");
  }
  saveState();
  syncLikeButtons();
}

function createPlaylist() {
  const n = prompt("Playlist name:");
  if (!n?.trim()) return;
  playlists.push({ id: `pl_${Date.now()}`, name: n.trim(), tracks: [] });
  saveState();
  renderLibrary();
}
document.getElementById("libCreateBtn").addEventListener("click", createPlaylist);

function renderLibrary() {
  const fWrap = document.getElementById("followedArtistsWrap");
  const fRow = document.getElementById("followedArtistsRow");
  fRow.textContent = "";
  if (following.length) {
    fWrap.classList.remove("hidden");
    following.forEach((name) => {
      const card = document.createElement("div");
      card.className = "media-card artist-card";
      const img = document.createElement("img");
      img.className = "media-art";
      img.alt = name;
      const st = document.createElement("strong");
      st.textContent = name;
      const sp = document.createElement("span");
      sp.textContent = getFollowerCount(name);
      card.append(img, st, sp);
      card.addEventListener("click", () => openArtistPage(name));
      fRow.appendChild(card);
      fetchAndFillArt(name, img);
    });
  } else {
    fWrap.classList.add("hidden");
  }

  const el = document.getElementById("libraryList");
  el.textContent = "";
  playlists.forEach((pl) => {
    const row = document.createElement("div");
    row.className = "track-row";
    const img = document.createElement("img");
    img.src = hiRes(pl.tracks[0]?.artworkUrl100) || "";
    img.alt = pl.name;
    const info = document.createElement("div");
    info.className = "track-info";
    const st = document.createElement("strong");
    st.textContent = pl.name;
    const sp = document.createElement("span");
    sp.textContent = `${pl.tracks.length} songs`;
    info.append(st, sp);
    row.append(img, info);
    row.addEventListener("click", () => {
      activePlaylistId = pl.id;
      switchView("playlist");
    });
    el.appendChild(row);
  });
}

function renderPlaylistView(id) {
  const pl = playlists.find((p) => p.id === id) || getLiked();
  document.getElementById("plTitle").textContent = pl.name;
  document.getElementById("plCount").textContent = `${pl.tracks.length} songs`;
  const cover = document.getElementById("plHeroCover");
  if (pl.tracks[0]?.artworkUrl100) {
    cover.src = hiRes(pl.tracks[0].artworkUrl100);
    cover.classList.remove("hidden");
  } else {
    cover.classList.add("hidden");
  }
  const list = document.getElementById("playlistTracks");
  list.textContent = "";
  if (!pl.tracks.length) {
    const h = document.createElement("p");
    h.className = "hint";
    h.textContent = "No songs yet.";
    list.appendChild(h);
    return;
  }
  pl.tracks.forEach((s) => list.appendChild(buildTrackRow(s, pl.tracks)));
}

document.getElementById("backFromPlaylistBtn").addEventListener("click", () => switchView("home"));
document.getElementById("heroPlayBtn").addEventListener("click", () => {
  const pl = playlists.find((p) => p.id === activePlaylistId) || getLiked();
  if (pl.tracks.length) playSong(pl.tracks[0], pl.tracks, false);
});
document.getElementById("shufflePlayBtn").addEventListener("click", () => {
  const pl = playlists.find((p) => p.id === activePlaylistId) || getLiked();
  if (!pl.tracks.length) return;
  const s = [...pl.tracks].sort(() => Math.random() - 0.5);
  playSong(s[0], s, false);
});

function buildTrackRow(song, queue) {
  const row = document.createElement("div");
  row.className = "track-row";
  const img = document.createElement("img");
  img.src = song.artworkUrl60 || song.artworkUrl100 || "";
  img.alt = song.trackName || "Track";
  const info = document.createElement("div");
  info.className = "track-info";
  const st = document.createElement("strong");
  st.textContent = song.trackName;
  const sp = document.createElement("span");
  sp.textContent = song.artistName;
  sp.className = "artist-link";
  sp.addEventListener("click", (e) => {
    e.stopPropagation();
    openArtistPage(splitArtists(song.artistName)[0] || song.artistName);
  });
  info.append(st, sp);

  const heart = document.createElement("button");
  heart.className = `heart-btn${isLiked(song.trackId) ? " liked" : ""}`;
  heart.type = "button";
  heart.appendChild(createSvg(SVG_HEART));
  heart.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleLike(song);
    heart.classList.toggle("liked", isLiked(song.trackId));
  });

  const more = document.createElement("button");
  more.className = "more-btn";
  more.type = "button";
  more.textContent = "⋮";
  more.addEventListener("click", (e) => {
    e.stopPropagation();
    openSaveModal(song);
  });

  row.append(img, info, heart, more);
  row.addEventListener("click", () => playSong(song, queue, false));
  return row;
}

const playlistModal = document.getElementById("playlistModal");
document.getElementById("closePlaylistModal").addEventListener("click", () => playlistModal.classList.add("hidden"));
function openSaveModal(song) {
  const choices = document.getElementById("modalPlaylistChoices");
  choices.textContent = "";
  playlists.forEach((pl) => {
    const b = document.createElement("button");
    b.className = "playlist-row-btn";
    b.type = "button";
    b.textContent = `${pl.name} (${pl.tracks.length})`;
    b.addEventListener("click", () => {
      if (!pl.tracks.some((t) => t.trackId === song.trackId)) {
        pl.tracks.unshift(song);
        saveState();
      }
      playlistModal.classList.add("hidden");
      showToast(`Saved to ${pl.name}`);
    });
    choices.appendChild(b);
  });
  playlistModal.classList.remove("hidden");
}

// Audio Resolver (Internet Archive -> iTunes 30s preview fallback)
async function resolveFullAudioUrl(song) {
  if (audioMode === "preview_only") {
    return { url: song.previewUrl || "", isFull: false, label: "30s Preview" };
  }

  const cacheKey = `${song.artistName}::${song.trackName}`.toLowerCase();
  if (fullAudioCache.has(cacheKey)) return fullAudioCache.get(cacheKey);

  try {
    const q = encodeURIComponent(`title:(${song.trackName}) creator:(${song.artistName}) mediatype:(audio)`);
    const searchRes = await fetch(`https://archive.org/advancedsearch.php?q=${q}&fl[]=identifier&rows=3&output=json`);
    const searchJson = await searchRes.json();
    const docs = searchJson?.response?.docs || [];
    for (const doc of docs) {
      const metaRes = await fetch(`https://archive.org/metadata/${encodeURIComponent(doc.identifier)}`);
      const meta = await metaRes.json();
      const files = meta?.files || [];
      const audioFile = files.find((f) => /\.(mp3|ogg|m4a|flac)$/i.test(f.name || "") && !/preview/i.test(f.name || ""));
      if (audioFile?.name) {
        const result = {
          url: `https://archive.org/download/${encodeURIComponent(doc.identifier)}/${encodeURIComponent(audioFile.name)}`,
          isFull: true,
          label: "Archive Full Track",
        };
        fullAudioCache.set(cacheKey, result);
        return result;
      }
    }
  } catch {}

  const fallback = { url: song.previewUrl || "", isFull: false, label: "30s Preview" };
  fullAudioCache.set(cacheKey, fallback);
  return fallback;
}

// Playback, Volume, Mute & Precision Lyrics Sync
function setVolume(val) {
  const clamped = Math.max(0, Math.min(1, Number(val)));
  audioPlayer.volume = clamped;
  audioPlayer.muted = false;
  document.getElementById("volumeSlider").value = String(clamped);
  document.getElementById("volumePct").textContent = `${Math.round(clamped * 100)}%`;
  document.getElementById("muteMiniBtn").classList.remove("muted");
  document.getElementById("muteNpBtn").classList.remove("muted");
  document.getElementById("muteMiniBtn").textContent = clamped === 0 ? "🔇" : "🔊";
}

function toggleMute() {
  const nextMuted = !audioPlayer.muted;
  audioPlayer.muted = nextMuted;
  document.getElementById("muteMiniBtn").classList.toggle("muted", nextMuted);
  document.getElementById("muteNpBtn").classList.toggle("muted", nextMuted);
  document.getElementById("muteMiniBtn").textContent = nextMuted ? "🔇" : "🔊";
  document.getElementById("muteNpBtn").textContent = nextMuted ? "Unmute" : "Mute";
}

document.getElementById("volumeSlider").addEventListener("input", (e) => setVolume(e.target.value));
document.getElementById("volDownMini").addEventListener("click", () => setVolume(audioPlayer.volume - 0.1));
document.getElementById("volUpMini").addEventListener("click", () => setVolume(audioPlayer.volume + 0.1));
document.getElementById("volDownNp").addEventListener("click", () => setVolume(audioPlayer.volume - 0.1));
document.getElementById("volUpNp").addEventListener("click", () => setVolume(audioPlayer.volume + 0.1));
document.getElementById("muteMiniBtn").addEventListener("click", toggleMute);
document.getElementById("muteNpBtn").addEventListener("click", toggleMute);

function hydrateMiniPlayerFromLastPlayed() {
  if (!lastPlayed?.song) return;
  const s = lastPlayed.song;
  document.getElementById("playerTitle").textContent = s.trackName;
  document.getElementById("playerArtist").textContent = s.artistName;
  const pCover = document.getElementById("playerCover");
  if (s.artworkUrl100) {
    pCover.src = s.artworkUrl100;
    pCover.classList.remove("hidden");
  }
  document.getElementById("npTitle").textContent = s.trackName;
  document.getElementById("npArtist").textContent = s.artistName;
  if (s.artworkUrl100) document.getElementById("npCover").src = hiRes(s.artworkUrl100);
  document.getElementById("currentTime").textContent = fmt(lastPlayed.position || 0);
  document.getElementById("npCurrentTime").textContent = fmt(lastPlayed.position || 0);
}

async function playSong(song, queue = [], requiresPremium = false, startAt = 0) {
  if (requiresPremium && !premium.active) {
    showToast("New release — unlock with Premium");
    switchView("premium");
    return;
  }
  const token = ++playRequestToken;
  currentSong = song;
  currentQueue = queue.length ? queue : [song];
  activeLyricIndex = -1;

  const genre = song.primaryGenreName || "Music";
  taste[genre] = (taste[genre] || 0) + 1;
  recents = [song, ...recents.filter((r) => r.trackId !== song.trackId)].slice(0, 12);
  lastPlayed = { song, queue: currentQueue, position: startAt, updatedAt: Date.now() };
  saveState();
  renderHomeRecents();
  refreshTasteShelf();
  syncLikeButtons();

  document.getElementById("playerTitle").textContent = song.trackName;
  document.getElementById("playerArtist").textContent = `${song.artistName} • Loading...`;
  const pCover = document.getElementById("playerCover");
  if (song.artworkUrl100) {
    pCover.src = song.artworkUrl100;
    pCover.classList.remove("hidden");
  } else {
    pCover.classList.add("hidden");
  }

  document.getElementById("npTitle").textContent = song.trackName;
  document.getElementById("npArtist").textContent = song.artistName;
  if (song.artworkUrl100) document.getElementById("npCover").src = hiRes(song.artworkUrl100);

  const resolved = await resolveFullAudioUrl(song);
  if (token !== playRequestToken || currentSong?.trackId !== song.trackId) return;

  document.getElementById("playerArtist").textContent = `${song.artistName} • ${resolved.label}`;
  audioPlayer.src = resolved.url || "";
  audioPlayer.addEventListener(
    "loadedmetadata",
    () => {
      if (token !== playRequestToken) return;
      if (startAt > 0 && startAt < audioPlayer.duration) {
        audioPlayer.currentTime = startAt;
      } else {
        audioPlayer.currentTime = 0;
      }
    },
    { once: true }
  );

  if (resolved.url) {
    audioPlayer.play().catch(() => {
      if (resolved.isFull && song.previewUrl && token === playRequestToken) {
        audioPlayer.src = song.previewUrl;
        audioPlayer.currentTime = 0;
        audioPlayer.play().catch(() => {});
      }
    });
  } else {
    showToast("No audio source available for this track");
  }

  loadNowPlayingExtras(song, token);
}

toggleLyricsBtn.addEventListener("click", () => {
  lyricsVisible = !lyricsVisible;
  npLyricsCard.classList.toggle("hidden", !lyricsVisible);
  toggleLyricsBtn.textContent = lyricsVisible ? "Hide Lyrics" : "Show Lyrics";
});

npLyricsBox.addEventListener("wheel", () => {
  userScrolledLyricsAt = Date.now();
}, { passive: true });
npLyricsBox.addEventListener("touchmove", () => {
  userScrolledLyricsAt = Date.now();
}, { passive: true });

function syncLyricsToTime(cur) {
  if (!syncedLines.length) return;
  let active = -1;
  for (let i = 0; i < syncedLines.length; i++) {
    if (cur >= syncedLines[i].time) active = i;
    else break;
  }
  if (active === activeLyricIndex) return;
  if (activeLyricIndex >= 0 && syncedLines[activeLyricIndex]) {
    syncedLines[activeLyricIndex].el.classList.remove("active");
  }
  activeLyricIndex = active;
  if (active >= 0 && syncedLines[active]) {
    syncedLines[active].el.classList.add("active");
    if (lyricsVisible && Date.now() - userScrolledLyricsAt > 3500) {
      syncedLines[active].el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }
}

function startLyricsSyncLoop() {
  stopLyricsSyncLoop();
  const tick = () => {
    if (!audioPlayer.paused && !audioPlayer.ended) {
      syncLyricsToTime(audioPlayer.currentTime || 0);
      lyricsRafId = requestAnimationFrame(tick);
    }
  };
  lyricsRafId = requestAnimationFrame(tick);
}

function stopLyricsSyncLoop() {
  if (lyricsRafId) cancelAnimationFrame(lyricsRafId);
  lyricsRafId = null;
}

async function loadNowPlayingExtras(song, token) {
  syncedLines = [];
  activeLyricIndex = -1;
  npLyricsBox.textContent = "";
  const ld = document.createElement("p");
  ld.className = "hint";
  ld.textContent = "Loading lyrics...";
  npLyricsBox.appendChild(ld);

  const primary = splitArtists(song.artistName)[0] || song.artistName;

  fetch(
    `https://lrclib.net/api/get?artist_name=${encodeURIComponent(primary)}&track_name=${encodeURIComponent(song.trackName)}`
  )
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      if (token !== playRequestToken) return;
      npLyricsBox.textContent = "";
      if (data?.syncedLyrics) {
        data.syncedLyrics.split("\n").forEach((raw) => {
          const m = raw.match(/\[(\d+):(\d+\.\d+)\](.*)/);
          if (!m || !m[3].trim()) return;
          const t = parseInt(m[1], 10) * 60 + parseFloat(m[2]);
          const p = document.createElement("p");
          p.className = "np-lyric-line";
          p.textContent = m[3].trim();
          p.addEventListener("click", () => {
            audioPlayer.currentTime = t;
            syncLyricsToTime(t);
            audioPlayer.play().catch(() => {});
          });
          npLyricsBox.appendChild(p);
          syncedLines.push({ time: t, el: p });
        });
        syncLyricsToTime(audioPlayer.currentTime || 0);
      } else if (data?.plainLyrics) {
        data.plainLyrics.split("\n").filter(Boolean).forEach((line) => {
          const p = document.createElement("p");
          p.className = "np-lyric-line";
          p.textContent = line;
          npLyricsBox.appendChild(p);
        });
      } else {
        const none = document.createElement("p");
        none.className = "hint";
        none.textContent = "Lyrics not available for this track.";
        npLyricsBox.appendChild(none);
      }
    })
    .catch(() => {
      if (token !== playRequestToken) return;
      npLyricsBox.textContent = "";
      const err = document.createElement("p");
      err.className = "hint";
      err.textContent = "Could not load lyrics.";
      npLyricsBox.appendChild(err);
    });

  const artistsList = document.getElementById("npArtistsList");
  artistsList.textContent = "";
  splitArtists(song.artistName).slice(0, 3).forEach((aName) => {
    const item = document.createElement("div");
    item.className = "np-artist-item";
    const img = document.createElement("img");
    img.src = hiRes(song.artworkUrl100);
    img.alt = aName;
    const info = document.createElement("div");
    info.className = "np-artist-item-info";
    const st = document.createElement("strong");
    st.textContent = aName;
    const sp = document.createElement("span");
    sp.textContent = getFollowerCount(aName);
    info.append(st, sp);

    const fBtn = document.createElement("button");
    fBtn.type = "button";
    const fol = isFollowing(aName);
    fBtn.className = `outline-btn${fol ? " following" : ""}`;
    fBtn.textContent = fol ? "Following" : "Follow";
    fBtn.addEventListener("click", () => {
      toggleFollow(aName, fBtn);
      sp.textContent = getFollowerCount(aName);
    });

    const open = () => {
      nowPlayingModal.classList.add("hidden");
      openArtistPage(aName);
    };
    img.addEventListener("click", open);
    info.addEventListener("click", open);
    item.append(img, info, fBtn);
    artistsList.appendChild(item);
    fetchAndFillArt(aName, img);
  });

  document.getElementById("npExploreHeading").textContent = `Explore more songs by ${primary}`;
  const expRow = document.getElementById("npExploreRow");
  expRow.textContent = "";
  try {
    const res = await fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(primary)}&entity=song&limit=10`);
    const more = ((await res.json()).results || []).filter((s) => s.trackId !== song.trackId);
    if (token !== playRequestToken) return;
    more.forEach((s) => expRow.appendChild(createSongCard(s, more, false)));
  } catch {}
}

audioPlayer.addEventListener("ended", async () => {
  stopLyricsSyncLoop();
  if (!currentSong) return;
  const primary = splitArtists(currentSong.artistName)[0] || currentSong.artistName;
  try {
    const res = await fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(primary)}&entity=song&limit=10`);
    const candidates = ((await res.json()).results || []).filter((s) => s.trackId !== currentSong.trackId && s.previewUrl);
    if (candidates.length) {
      const next = candidates[Math.floor(Math.random() * candidates.length)];
      showToast(`Auto-playing ${next.trackName} by ${next.artistName}`);
      playSong(next, candidates, false);
    }
  } catch {}
});

document.getElementById("miniPlayerBar").addEventListener("click", (e) => {
  if (!e.target.closest("[data-stop-open]")) {
    if (currentSong) {
      nowPlayingModal.classList.remove("hidden");
    } else if (lastPlayed?.song) {
      playSong(lastPlayed.song, lastPlayed.queue || [lastPlayed.song], false, lastPlayed.position || 0);
    }
  }
});
document.getElementById("closeNowPlayingBtn").addEventListener("click", () => nowPlayingModal.classList.add("hidden"));

function syncLikeButtons() {
  if (!currentSong) return;
  const liked = isLiked(currentSong.trackId);
  miniLikeBtn.classList.toggle("liked", liked);
  npLikeBtn.classList.toggle("liked", liked);
}
miniLikeBtn.addEventListener("click", () => currentSong && toggleLike(currentSong));
npLikeBtn.addEventListener("click", () => currentSong && toggleLike(currentSong));

function togglePlay() {
  if (!audioPlayer.src) {
    if (lastPlayed?.song) {
      playSong(lastPlayed.song, lastPlayed.queue || [lastPlayed.song], false, lastPlayed.position || 0);
    }
    return;
  }
  if (audioPlayer.paused) audioPlayer.play().catch(() => {});
  else audioPlayer.pause();
}
document.getElementById("playPauseBtn").addEventListener("click", togglePlay);
document.getElementById("npPlayPauseBtn").addEventListener("click", togglePlay);

const setPlayingIcon = (playing) => {
  const icon = playing ? SVG_PAUSE : SVG_PLAY;
  document.getElementById("playPauseIcon").innerHTML = icon;
  document.getElementById("npPlayPauseIcon").innerHTML = icon;
};
audioPlayer.addEventListener("play", () => {
  setPlayingIcon(true);
  startLyricsSyncLoop();
});
audioPlayer.addEventListener("pause", () => {
  setPlayingIcon(false);
  stopLyricsSyncLoop();
});

function fmt(s) {
  if (!s || Number.isNaN(s)) return "0:00";
  return `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
}

audioPlayer.addEventListener("timeupdate", () => {
  const cur = audioPlayer.currentTime || 0;
  const dur = audioPlayer.duration || 30;
  document.getElementById("currentTime").textContent = fmt(cur);
  document.getElementById("npCurrentTime").textContent = fmt(cur);
  document.getElementById("duration").textContent = fmt(dur);
  document.getElementById("npDuration").textContent = fmt(dur);
  const pct = (cur / dur) * 100;
  seekBar.value = pct;
  npSeekBar.value = pct;
  syncLyricsToTime(cur);

  if (currentSong && Math.floor(cur) % 3 === 0) {
    lastPlayed = { song: currentSong, queue: currentQueue, position: cur, updatedAt: Date.now() };
    saveState();
  }
});

seekBar.addEventListener("input", () => {
  if (audioPlayer.duration) audioPlayer.currentTime = (seekBar.value / 100) * audioPlayer.duration;
});
npSeekBar.addEventListener("input", () => {
  if (audioPlayer.duration) audioPlayer.currentTime = (npSeekBar.value / 100) * audioPlayer.duration;
});

function stepQueue(delta) {
  if (!currentSong || !currentQueue.length) return;
  const idx = currentQueue.findIndex((t) => t.trackId === currentSong.trackId);
  playSong(currentQueue[(idx + delta + currentQueue.length) % currentQueue.length], currentQueue, false);
}
document.getElementById("prevBtn").addEventListener("click", () => stepQueue(-1));
document.getElementById("nextBtn").addEventListener("click", () => stepQueue(1));
document.getElementById("npPrevBtn").addEventListener("click", () => stepQueue(-1));
document.getElementById("npNextBtn").addEventListener("click", () => stepQueue(1));

// Init
applyProfileUI();
applyPremiumUI();
setVolume(0.85);
buildHomePage();
buildSearchHub();
renderRecentSearches();
hydrateMiniPlayerFromLastPlayed();