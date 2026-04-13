// ---- HIGHLIGHT DATA ----

const highlights = [
  {
    label: "Home",
    flag: "🇵🇭",
    image: "images/hl-home.png",
    year: "Calamba, 1861",
    caption: "Born in Calamba, Laguna. Where it all began. 🇵🇭 My home, my heart, my reason.",
  },
  {
    label: "Madrid",
    flag: "🇪🇸",
    image: "images/hl-spain.png",
    year: "Madrid, 1882",
    caption: "Universidad Central de Madrid. Studying medicine and philosophy. Writing what will become Noli Me Tangere.",
  },
  {
    label: "Paris",
    flag: "🇫🇷",
    image: "images/hl-france.png",
    year: "Paris, 1885",
    caption: "Trained under Dr. Louis de Wecker in ophthalmology. Paris sharpened my vision — literally and figuratively.",
  },
  {
    label: "Germany",
    flag: "🇩🇪",
    image: "images/hl-germany.png",
    year: "Berlin, 1887",
    caption: "Published Noli Me Tangere in Berlin. The novel that would wake up an entire nation.",
  },
  {
    label: "Swiss",
    flag: "🇨🇭",
    image: "images/hl-switzerland.png",
    year: "Switzerland, 1887",
    caption: "A democratic country in the mountains. The Alps reminded me that freedom has no ceiling.",
  },
  {
    label: "Japan",
    flag: "🇯🇵",
    image: "images/hl-japan.png",
    year: "Yokohama, 1888",
    caption: "Six weeks in Japan. The Meiji Restoration was everything. Asia can modernize. So can we.",
  },
  {
    label: "USA",
    flag: "🇺🇸",
    image: "images/hl-usa.png",
    year: "San Francisco, 1888",
    caption: "America — land of the free. Detained on arrival. Irony noted. Still, a remarkable country.",
  },
  {
    label: "Belgium",
    flag: "🇧🇪",
    image: "images/hl-belgium.png",
    year: "Ghent, 1889",
    caption: "Writing El Filibusterismo in Ghent. Cheaper printing. Darker story. The people needed the truth.",
  },
  {
    label: "Hong Kong",
    flag: "🇭🇰",
    image: "images/hl-hongkong.png",
    year: "Hong Kong, 1891",
    caption: "Set up a medical clinic. Treated hundreds of kababayans. Close to home but still free.",
  },
];


// ---- POST DATA ----

const posts = [
  {
    image: "images/post-spain.png",
    fallbackColor: "#2a1a10",
    fallbackLabel: "Spain · 1882",
    flag: "🇪🇸",
    country: "Spain",
    city: "Madrid, Spain",
    year: "1882",
    yearFull: "June 1882",
    likes: "148,293",
    caption:
      "Finally made it to Madrid after weeks at sea! Enrolled at Universidad Central today. Studying Medicine and Philosophy — double degree, no big deal. Miss home but this is for the motherland. Every day here is a step toward our freedom. ¡Viva Filipinas! 🇵🇭",
    hashtags: "#StudyAbroad #Madrid #PropagandaMovement #LasolidaRizal #1882",
    whatHeDid: {
      title: "What Rizal did in Spain",
      points: [
        "Enrolled at Universidad Central de Madrid to study Medicine and Philosophy.",
        "Earned his Licentiate in Medicine (ophthalmology specialty later).",
        "Joined the Circulo Hispano-Filipino, a group of Filipino reformists.",
        "Began writing Noli Me Tangere, his landmark novel exposing colonial injustice.",
        "Contributed essays to La Solidaridad newspaper advocating for Philippine rights.",
        "Observed and participated in European political and intellectual life.",
      ],
    },
  },
  {
    image: "images/post-france.png",
    fallbackColor: "#0d1a2a",
    fallbackLabel: "France · 1885",
    flag: "🇫🇷",
    country: "France",
    city: "Paris, France",
    year: "1885",
    yearFull: "1885–1886",
    likes: "92,441",
    caption:
      "Paris is something else. Training under the legendary Dr. Louis de Wecker to specialize in ophthalmology. Also spent an afternoon at the Louvre. Art, science, freedom — this city has it all. Now back to the books.",
    hashtags: "#Paris #Ophthalmology #EuroTrip #ForThePeople",
    whatHeDid: {
      title: "What Rizal did in France",
      points: [
        "Trained under Dr. Louis de Wecker, a world-renowned French ophthalmologist.",
        "Advanced his specialty in eye surgery and treatment.",
        "Visited museums and cultural institutions, deepening his appreciation for art.",
        "Engaged with European intellectuals who shaped his ideas on freedom and reform.",
        "Continued writing and refining Noli Me Tangere.",
      ],
    },
  },
  {
    image: "images/post-germany-heidelberg.png",
    fallbackColor: "#0d2010",
    fallbackLabel: "Germany · 1886",
    flag: "🇩🇪",
    country: "Germany",
    city: "Heidelberg, Germany",
    year: "1886",
    yearFull: "1886",
    likes: "201,738",
    caption:
      "Heidelberg is beautiful but I barely leave the clinic or my desk. Specializing in ophthalmology under Dr. Otto Becker by day. Writing the most important novel of my life by night. Running on black coffee and patriotism. The manuscript is almost done.",
    hashtags: "#Heidelberg #Ophthalmology #NoliMeTangere #ComingSoon",
    whatHeDid: {
      title: "What Rizal did in Heidelberg, Germany",
      points: [
        "Studied ophthalmology under Dr. Otto Becker at the University of Heidelberg.",
        "Gained advanced clinical experience treating eye patients.",
        "Continued writing Noli Me Tangere in his spare time.",
        "Immersed himself in German science and academic culture.",
      ],
    },
  },
  {
    image: "images/post-germany-berlin.png",
    fallbackColor: "#1a1020",
    fallbackLabel: "Berlin · 1887",
    flag: "🇩🇪",
    country: "Germany",
    city: "Berlin, Germany",
    year: "1887",
    yearFull: "March 1887",
    likes: "489,027",
    caption:
      "IT IS DONE. 🇵🇭 Noli Me Tangere is officially published right here in Berlin. Years of work. Nights of sacrifice. A novel that will wake up an entire nation. Copies are already being banned back home — which means it's working. Touch not the unclean thing.",
    hashtags: "#NoliMeTangere #Published #LetThemBanIt #Berlin #1887",
    whatHeDid: {
      title: "What Rizal did in Berlin, Germany",
      points: [
        "Published Noli Me Tangere in March 1887 — his first novel.",
        "Noli exposed the abuses of Spanish colonial rule and the Catholic friars.",
        "Associated with scientists and scholars at the Berlin Ethnological Society.",
        "Conducted anthropological studies and contributed academic papers.",
        "The novel was immediately banned in the Philippines by Spanish authorities.",
      ],
    },
  },
  {
    image: "images/post-switzerland.png",
    fallbackColor: "#1a1500",
    fallbackLabel: "Switzerland · 1887",
    flag: "🇨🇭",
    country: "Switzerland",
    city: "Switzerland",
    year: "1887",
    yearFull: "1887",
    likes: "67,182",
    caption:
      "Quick stop in Switzerland on the way back from Berlin. The Alps are literally breathtaking. A country built on democracy, neutrality, and cheese. Got some ideas for the next book up here in the mountains. The sequel will be darker. You have been warned.",
    hashtags: "#Switzerland #Alps #Wanderlust #TravelsOfRizal #ElFiliIncoming",
    whatHeDid: {
      title: "What Rizal did in Switzerland",
      points: [
        "Visited Switzerland briefly during his European travels.",
        "Admired Switzerland's democratic system and political neutrality.",
        "The idea of a nation governed by citizens' rights inspired his reform vision.",
        "Used the peaceful setting to reflect and plan his next novel.",
      ],
    },
  },
  {
    image: "images/post-japan.png",
    fallbackColor: "#200a0a",
    fallbackLabel: "Japan · 1888",
    flag: "🇯🇵",
    country: "Japan",
    city: "Yokohama & Tokyo, Japan",
    year: "1888",
    yearFull: "February–April 1888",
    likes: "303,814",
    caption:
      "Japan, you were NOT ready for me. The Meiji Restoration is one of the most remarkable things I've ever witnessed. An Asian country modernizing this fast through education and discipline? This is exactly what the Philippines needs to see. Also may have fallen in love. No further questions.",
    hashtags: "#Japan #MeijiEra #InspiredTraveler #OSeiSan #AsiaRising",
    whatHeDid: {
      title: "What Rizal did in Japan",
      points: [
        "Spent about six weeks in Japan, visiting Yokohama, Tokyo, and Nikko.",
        "Was deeply inspired by Japan's rapid modernization under the Meiji Restoration.",
        "Saw Japan as a model for what Asian nations could achieve through education.",
        "Fell in love with Seiko Usui (O-Sei-San), a Japanese woman he met during his stay.",
        "Kept a detailed diary of his observations of Japanese culture and society.",
      ],
    },
  },
  {
    image: "images/post-usa.png",
    fallbackColor: "#0a0f20",
    fallbackLabel: "USA · 1888",
    flag: "🇺🇸",
    country: "United States",
    city: "San Francisco & New York, USA",
    year: "1888",
    yearFull: "April–May 1888",
    likes: "77,559",
    caption:
      "'Land of the free.' They held us on the ship in San Francisco for days because they suspected we were Chinese laborers. The irony of being treated as less-than in the land of liberty is not lost on me. Still — the size and energy of this country is remarkable. A lot to process.",
    hashtags: "#USA #SanFrancisco #NewYork #DoubleStandards #StillObserving",
    whatHeDid: {
      title: "What Rizal did in the United States",
      points: [
        "Crossed the United States briefly in 1888, stopping in San Francisco and New York.",
        "Was detained on arrival due to the Chinese Exclusion Act of 1882.",
        "Observed American society, democracy, and institutions with great curiosity.",
        "Wrote about the contradictions of American freedom and racial discrimination.",
        "His experience reinforced his belief in civil rights and equality for all peoples.",
      ],
    },
  },
  {
    image: "images/post-belgium.png",
    fallbackColor: "#1a1200",
    fallbackLabel: "Belgium · 1889",
    flag: "🇧🇪",
    country: "Belgium",
    city: "Ghent, Belgium",
    year: "1889",
    yearFull: "1889–1891",
    likes: "156,490",
    caption:
      "Living in Ghent to finish El Filibusterismo. Chose here because printing is cheaper than Paris. The sequel is darker, angrier, and more urgent than Noli. It needed to be. Funded mostly by friends because I am, as you know, broke. But the book will be worth it.",
    hashtags: "#ElFilibusterismo #WritersLife #Ghent #Belgium #Sequel",
    whatHeDid: {
      title: "What Rizal did in Belgium",
      points: [
        "Lived in Ghent, Belgium primarily for cheaper printing costs.",
        "Completed El Filibusterismo (The Reign of Greed), published in 1891.",
        "El Filibusterismo was darker and more radical than Noli, depicting armed resistance.",
        "Remained active in the Propaganda Movement alongside fellow reformists.",
        "Dedicated the novel to the martyred priests Gomez, Burgos, and Zamora (GOMBURZA).",
      ],
    },
  },
  {
    image: "images/post-hongkong.png",
    fallbackColor: "#0a1a10",
    fallbackLabel: "Hong Kong · 1891",
    flag: "🇭🇰",
    country: "Hong Kong",
    city: "Hong Kong",
    year: "1891",
    yearFull: "1891–1892",
    likes: "112,635",
    caption:
      "Set up a medical clinic in Hong Kong. Treating hundreds of patients every week — many of them kababayans far from home. Close enough to the Philippines to feel its heartbeat, but just out of reach of Spanish authorities. Medicine by day. Writing by night. Always for the people.",
    hashtags: "#HongKong #Doctor #MedicalMission #OphthalmologistOnTheRun",
    whatHeDid: {
      title: "What Rizal did in Hong Kong",
      points: [
        "Established a medical practice and treated hundreds of patients.",
        "Served many Filipino expatriates who sought his care.",
        "Continued his reform advocacy and corresponded with fellow activists.",
        "Hong Kong served as a strategic base close to the Philippines.",
        "Planned his eventual return to the Philippines during this period.",
      ],
    },
  },
  {
    image: "images/post-philippines.png",
    fallbackColor: "#200a0a",
    fallbackLabel: "Philippines · 1892",
    flag: "🇵🇭",
    country: "Philippines",
    city: "Manila, Philippines",
    year: "1892",
    yearFull: "June 1892",
    likes: "1,200,000",
    caption:
      "I am home. 🇵🇭 After years abroad, I set foot on Philippine soil again on June 26, 1892. On July 3, I founded La Liga Filipina — a civic organization for peaceful reform, mutual aid, and national unity. On July 6, I was arrested. Exiled to Dapitan, Mindanao. Worth it. Every single step was worth it. Salamat. 🙏",
    hashtags: "#LaLigaFilipina #HuliNa #Philippines #NeverGiveUp #ForTheMotherland",
    whatHeDid: {
      title: "What Rizal did upon returning to the Philippines",
      points: [
        "Returned to the Philippines on June 26, 1892 after years abroad.",
        "Founded La Liga Filipina on July 3, 1892 — a civic reform organization.",
        "La Liga aimed for peaceful reform, national unity, and mutual aid among Filipinos.",
        "Was arrested by Spanish authorities on July 6, 1892 — just 3 days after founding La Liga.",
        "Exiled to Dapitan, Mindanao, where he would live for four years.",
        "Continued practicing medicine, teaching, and community work in exile.",
      ],
    },
  },
];


// ============================================================
//  BUILD HIGHLIGHTS
// ============================================================

const highlightsScroll = document.getElementById("highlights-scroll");

highlights.forEach((h, i) => {
  const item = document.createElement("div");
  item.className = "highlight-item";
  item.setAttribute("role", "button");
  item.setAttribute("tabindex", "0");
  item.setAttribute("aria-label", `View highlight: ${h.label}`);

  const ring = document.createElement("div");
  ring.className = "highlight-ring";

  const inner = document.createElement("div");
  inner.className = "highlight-inner";

  // try image, fallback to flag emoji
  const img = document.createElement("img");
  img.src = h.image;
  img.alt = h.label;
  img.onerror = function () {
    this.remove();
    inner.classList.add("no-img");
    inner.textContent = h.flag;
  };
  inner.appendChild(img);

  const label = document.createElement("span");
  label.className = "highlight-label";
  label.textContent = h.label;

  ring.appendChild(inner);
  item.appendChild(ring);
  item.appendChild(label);

  item.addEventListener("click", () => openHighlight(i));
  item.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") openHighlight(i);
  });

  highlightsScroll.appendChild(item);
});


// ============================================================
//  BUILD POST GRID
// ============================================================

const grid = document.getElementById("post-grid");

posts.forEach((post, index) => {
  const cell = document.createElement("div");
  cell.className = "grid-cell";
  cell.setAttribute("role", "button");
  cell.setAttribute("tabindex", "0");
  cell.setAttribute("aria-label", `View post: ${post.country} ${post.year}`);

  // try post image
  const img = document.createElement("img");
  img.className = "grid-cell-img";
  img.alt = `${post.country} ${post.year}`;
  img.src = post.image;

  // fallback div (shown if image fails)
  const fallback = document.createElement("div");
  fallback.className = "grid-cell-fallback";
  fallback.style.background = post.fallbackColor;
  fallback.innerHTML = `
    <span style="font-size:36px;line-height:1">${post.flag}</span>
    <span class="grid-fallback-label">${post.fallbackLabel}</span>
    <span class="grid-year-badge">${post.year}</span>
  `;
  fallback.style.display = "none";

  img.onerror = function () {
    this.style.display = "none";
    fallback.style.display = "flex";
  };

  // hover overlay
  const overlay = document.createElement("div");
  overlay.className = "grid-overlay";
  overlay.innerHTML = `
    <span class="overlay-stat">
      <svg width="18" height="18" fill="#fff" viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
      ${post.likes}
    </span>
  `;

  cell.appendChild(img);
  cell.appendChild(fallback);
  cell.appendChild(overlay);

  cell.addEventListener("click", () => openModal(index));
  cell.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") openModal(index);
  });

  // stagger animation
  cell.style.opacity = "0";
  cell.style.transform = "scale(0.95)";
  cell.style.transition = `opacity 0.35s ease ${index * 0.055}s, transform 0.35s ease ${index * 0.055}s`;
  setTimeout(() => {
    cell.style.opacity = "1";
    cell.style.transform = "scale(1)";
  }, 60);

  grid.appendChild(cell);
});


// ============================================================
//  POST MODAL
// ============================================================

const modalOverlay  = document.getElementById("modal-overlay");
const modalPostImg  = document.getElementById("modal-post-img");
const modalFallback = document.getElementById("modal-img-fallback");
const modalLocation = document.getElementById("modal-location");
const modalCaption  = document.getElementById("modal-caption");
const modalWhat     = document.getElementById("modal-what");
const modalLikes    = document.getElementById("modal-likes");
const modalDate     = document.getElementById("modal-date");
const likeBtn       = document.getElementById("like-btn");
const modalClose    = document.getElementById("modal-close");

let currentPostIndex = null;
const likedPosts = new Set();

function openModal(index) {
  const p = posts[index];
  currentPostIndex = index;

  // image
  modalPostImg.src = p.image;
  modalPostImg.alt = `${p.country} ${p.year}`;
  modalPostImg.style.display = "block";
  modalFallback.textContent = "";
  modalFallback.style.display = "none";

  modalPostImg.onerror = function () {
    this.style.display = "none";
    modalFallback.textContent = p.flag;
    modalFallback.style.display = "flex";
    modalFallback.style.fontSize = "80px";
    modalFallback.style.background = p.fallbackColor;
  };

  // text
  modalLocation.textContent = p.city;
  modalCaption.innerHTML = p.caption + ` <span class="hashtag">${p.hashtags}</span>`;
  modalLikes.textContent  = `${p.likes} likes`;
  modalDate.textContent   = p.yearFull;

  // what he did
  const items = p.whatHeDid.points.map(pt => `<li>${pt}</li>`).join("");
  modalWhat.innerHTML = `<h3>${p.whatHeDid.title}</h3><ul>${items}</ul>`;

  // like state
  likeBtn.classList.toggle("liked", likedPosts.has(index));

  modalOverlay.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modalOverlay.classList.remove("open");
  document.body.style.overflow = "";
  currentPostIndex = null;
}

modalClose.addEventListener("click", closeModal);
modalOverlay.addEventListener("click", (e) => {
  if (e.target === modalOverlay) closeModal();
});

likeBtn.addEventListener("click", () => {
  if (currentPostIndex === null) return;
  if (likedPosts.has(currentPostIndex)) {
    likedPosts.delete(currentPostIndex);
    likeBtn.classList.remove("liked");
  } else {
    likedPosts.add(currentPostIndex);
    likeBtn.classList.add("liked");
    likeBtn.style.transform = "scale(1.35)";
    setTimeout(() => (likeBtn.style.transform = ""), 200);
  }
});


// ============================================================
//  HIGHLIGHT STORY VIEWER
// ============================================================

const hlOverlay     = document.getElementById("hl-overlay");
const hlImg         = document.getElementById("hl-img");
const hlFallback    = document.getElementById("hl-fallback");
const hlFallbackFlag= document.getElementById("hl-fallback-flag");
const hlFallbackTxt = document.getElementById("hl-fallback-text");
const hlTime        = document.getElementById("hl-time");
const hlCaptionBar  = document.getElementById("hl-caption-bar");
const hlProgressRow = document.getElementById("hl-progress-row");
const hlClose       = document.getElementById("hl-close");
const hlPrev        = document.getElementById("hl-prev");
const hlNext        = document.getElementById("hl-next");

let currentHighlight = 0;
let hlTimer = null;
const HL_DURATION = 5000; // ms per story

function buildProgressBars() {
  hlProgressRow.innerHTML = "";
  highlights.forEach((_, i) => {
    const seg = document.createElement("div");
    seg.className = "hl-progress-seg";
    const fill = document.createElement("div");
    fill.className = "hl-progress-fill";
    fill.id = `hl-fill-${i}`;
    seg.appendChild(fill);
    hlProgressRow.appendChild(seg);
  });
}

function setProgressState(activeIndex) {
  highlights.forEach((_, i) => {
    const fill = document.getElementById(`hl-fill-${i}`);
    if (!fill) return;
    fill.style.transition = "none";
    if (i < activeIndex) {
      fill.style.width = "100%";
    } else if (i === activeIndex) {
      fill.style.width = "0%";
      // trigger reflow then animate
      void fill.offsetWidth;
      fill.style.transition = `width ${HL_DURATION}ms linear`;
      fill.style.width = "100%";
    } else {
      fill.style.width = "0%";
    }
  });
}

function openHighlight(index) {
  currentHighlight = index;
  buildProgressBars();
  showHighlight(index);
  hlOverlay.classList.add("open");
  document.body.style.overflow = "hidden";
}

function showHighlight(index) {
  clearTimeout(hlTimer);
  const h = highlights[index];
  currentHighlight = index;

  hlTime.textContent = h.year;
  hlCaptionBar.textContent = h.caption;

  // try image
  hlImg.src = h.image;
  hlImg.style.display = "block";
  hlFallback.style.display = "none";

  hlImg.onerror = function () {
    this.style.display = "none";
    hlFallback.style.display = "flex";
    hlFallbackFlag.textContent = h.flag;
    hlFallbackTxt.textContent = h.caption;
  };

  // nav visibility
  hlPrev.style.visibility = index === 0 ? "hidden" : "visible";
  hlNext.style.visibility = index === highlights.length - 1 ? "hidden" : "visible";

  setProgressState(index);

  // auto-advance
  hlTimer = setTimeout(() => {
    if (currentHighlight < highlights.length - 1) {
      showHighlight(currentHighlight + 1);
    } else {
      closeHighlight();
    }
  }, HL_DURATION);
}

function closeHighlight() {
  clearTimeout(hlTimer);
  hlOverlay.classList.remove("open");
  document.body.style.overflow = "";
  hlImg.src = "";
}

hlClose.addEventListener("click", closeHighlight);
hlOverlay.addEventListener("click", (e) => {
  if (e.target === hlOverlay) closeHighlight();
});

hlPrev.addEventListener("click", (e) => {
  e.stopPropagation();
  if (currentHighlight > 0) showHighlight(currentHighlight - 1);
});

hlNext.addEventListener("click", (e) => {
  e.stopPropagation();
  if (currentHighlight < highlights.length - 1) showHighlight(currentHighlight + 1);
  else closeHighlight();
});


// ============================================================
//  KEYBOARD NAVIGATION
// ============================================================

document.addEventListener("keydown", (e) => {
  // post modal
  if (modalOverlay.classList.contains("open")) {
    if (e.key === "Escape") closeModal();
    if (e.key === "ArrowRight" && currentPostIndex < posts.length - 1) openModal(currentPostIndex + 1);
    if (e.key === "ArrowLeft"  && currentPostIndex > 0) openModal(currentPostIndex - 1);
  }

  // highlight viewer
  if (hlOverlay.classList.contains("open")) {
    if (e.key === "Escape") closeHighlight();
    if (e.key === "ArrowRight") {
      if (currentHighlight < highlights.length - 1) showHighlight(currentHighlight + 1);
      else closeHighlight();
    }
    if (e.key === "ArrowLeft" && currentHighlight > 0) showHighlight(currentHighlight - 1);
  }
});


// ============================================================
//  TABS (decorative)
// ============================================================

document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
  });
});


// ============================================================
//  FOLLOW BUTTON TOGGLE
// ============================================================

const followBtn = document.querySelector(".btn-follow");
let following = false;

followBtn.addEventListener("click", () => {
  following = !following;
  if (following) {
    followBtn.textContent = "Following";
    followBtn.style.background = "#1c1c1c";
    followBtn.style.color = "#f5f5f5";
    followBtn.style.border = "1px solid #363636";
  } else {
    followBtn.textContent = "Follow";
    followBtn.style.background = "#0095f6";
    followBtn.style.color = "#fff";
    followBtn.style.border = "none";
  }
});
