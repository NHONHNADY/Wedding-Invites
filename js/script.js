// ===== 1. CONFIG =====
const WEDDING_DATE = new Date("2027-03-20T17:00:00+07:00").getTime();
const KHQR_IMAGES = {
  usd: "images/khqr-usd.jpg",
  khr: "images/khqr-khr.jpg",
};

// ===== 2. FALLING PINK PETALS =====
const petalsContainer = document.getElementById("petals-container");
for (let i = 0; i < 16; i++) {
  const petal = document.createElement("div");
  petal.className = "petal";
  petal.style.left = Math.random() * 100 + "vw";
  petal.style.animationDuration = 6 + Math.random() * 6 + "s";
  petal.style.animationDelay = Math.random() * 6 + "s";
  petal.style.transform = `scale(${0.7 + Math.random() * 0.7})`;
  petalsContainer.appendChild(petal);
}

// ===== 3. GUEST NAME & DATE (URL + ADMIN SAVED LIST) =====
const guestDisplay = document.getElementById("guestNameDisplay");
const heroDateDisplay = document.getElementById("heroDateDisplay");
const guestListContainer = document.getElementById("guestListContainer");
const inputGuestName = document.getElementById("inputGuestName");
const inputHeroDate = document.getElementById("inputHeroDate");
const copyLinkStatus = document.getElementById("copyLinkStatus");

const GUEST_STORAGE_KEY = "wedding_admin_guests";
const DATE_STORAGE_KEY = "wedding_hero_date";

let savedGuests = JSON.parse(
  localStorage.getItem(GUEST_STORAGE_KEY) || "null",
) || ["លោក ណាឌី និង កញ្ញា ពីសី"];
let editingIndex = null;

function buildGuestUrl(name, dateText) {
  const url = new URL(window.location.href);
  url.searchParams.set("guest", name);
  if (dateText) {
    url.searchParams.set("date", dateText);
  }
  return url.toString();
}

function applyGuestToPage(name, dateText) {
  if (name) guestDisplay.textContent = name;
  if (dateText) heroDateDisplay.innerHTML = dateText.replace(/\n/g, "<br />");
}

function renderGuestList() {
  guestListContainer.innerHTML = "";
  savedGuests.forEach((name, idx) => {
    const row = document.createElement("div");
    row.className = "guest-row";
    row.innerHTML = `
      <span class="guest-row-name" title="Click to preview">${name}</span>
      <div class="guest-actions">
        <button type="button" class="guest-mini-btn edit">Edit</button>
        <button type="button" class="guest-mini-btn link">Link</button>
        <button type="button" class="guest-mini-btn del">✕</button>
      </div>
    `;

    row.querySelector(".guest-row-name").addEventListener("click", () => {
      applyGuestToPage(name, inputHeroDate.value.trim());
    });

    row.querySelector(".edit").addEventListener("click", () => {
      editingIndex = idx;
      inputGuestName.value = name;
      document.getElementById("saveGuestBtn").textContent =
        "Update Selected Guest";
      inputGuestName.focus();
    });

    row.querySelector(".link").addEventListener("click", () => {
      const shareUrl = buildGuestUrl(name, inputHeroDate.value.trim());
      navigator.clipboard?.writeText(shareUrl);
      copyLinkStatus.textContent = "Copied: " + shareUrl;
    });

    row.querySelector(".del").addEventListener("click", () => {
      savedGuests.splice(idx, 1);
      localStorage.setItem(GUEST_STORAGE_KEY, JSON.stringify(savedGuests));
      if (editingIndex === idx) {
        editingIndex = null;
        document.getElementById("saveGuestBtn").textContent =
          "Save / Update Guest";
      }
      renderGuestList();
    });

    guestListContainer.appendChild(row);
  });
}

const params = new URLSearchParams(window.location.search);
const urlGuest = params.get("guest");
const urlDate = params.get("date");
const savedDate = localStorage.getItem(DATE_STORAGE_KEY);

applyGuestToPage(urlGuest || savedGuests[0], urlDate || savedDate);

// ===== 4. KHMER DIGIT CONVERTER & COUNTDOWN =====
const khDigits = ["០", "១", "២", "៣", "៤", "៥", "៦", "៧", "៨", "៩"];
function toKhmerNum(num) {
  return String(num)
    .padStart(2, "0")
    .split("")
    .map((d) => khDigits[Number(d)] ?? d)
    .join("");
}

function updateCountdown() {
  const now = Date.now();
  const diff = Math.max(0, WEDDING_DATE - now);

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  document.getElementById("cdDays").textContent = toKhmerNum(days);
  document.getElementById("cdHours").textContent = toKhmerNum(hours);
  document.getElementById("cdMinutes").textContent = toKhmerNum(minutes);
  document.getElementById("cdSeconds").textContent = toKhmerNum(seconds);
}
updateCountdown();
setInterval(updateCountdown, 1000);

// ===== 5. ADD TO CALENDAR (.ics download) =====
document.getElementById("addCalendarBtn").addEventListener("click", () => {
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "BEGIN:VEVENT",
    "DTSTART:20270320T100000Z",
    "DTEND:20270320T150000Z",
    "SUMMARY:Wedding of Nady & Pisey",
    "LOCATION:Kampong Speu, Cambodia",
    "DESCRIPTION:We are honored to invite you to celebrate our wedding.",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "wedding-invitation.ics";
  link.click();
});

// ===== 6. MUSIC PLAYER =====
const bgMusic = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");
let isPlaying = false;

musicBtn.addEventListener("click", () => {
  if (isPlaying) {
    bgMusic.pause();
    musicBtn.textContent = "🔇";
  } else {
    bgMusic.play().catch(() => {});
    musicBtn.textContent = "🎵";
  }
  isPlaying = !isPlaying;
});

// ===== 7. KHQR USD / KHR TOGGLE =====
const khqrImage = document.getElementById("khqrImage");
document.querySelectorAll(".qr-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document
      .querySelectorAll(".qr-tab")
      .forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    const currency = tab.dataset.currency;
    khqrImage.src = KHQR_IMAGES[currency];
  });
});

// ===== 8. RSVP & WISHES (Saved in localStorage) =====
const wishForm = document.getElementById("wishForm");
const wishesList = document.getElementById("wishesList");

const defaultWishes = [
  {
    name: "លោក ម៉េន ចៅរ៉ា និង ភរិយា",
    status: "ចូលរួម",
    message: "ស្រលាញ់គ្នាយូរអង្វែង",
    time: "11-12-2026 | 15:41PM",
  },
  {
    name: "កញ្ញា នួន ស្រីនាង",
    status: "ចូលរួម",
    message:
      "Wishing you the absolute best on your wedding day, pisey! May March 20, 2027, be the start of a lifetime full of love, laughter, and happiness together.",
    time: "11-12-2026 | 17:09PM",
  },
];

let savedWishes =
  JSON.parse(localStorage.getItem("wedding_wishes") || "null") || defaultWishes;

function renderWishes() {
  wishesList.innerHTML = "";
  savedWishes.forEach((w) => {
    const card = document.createElement("div");
    card.className = "wish-item";
    card.innerHTML = `
      <div class="wish-author">
        <span>${w.name}</span>
        <small>${w.status}</small>
      </div>
      <div class="wish-text">"${w.message}"</div>
      <div class="wish-time">${w.time}</div>
    `;
    wishesList.appendChild(card);
  });
}
renderWishes();

wishForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("wishGuestName").value.trim();
  const status = document.querySelector(
    'input[name="attendance"]:checked',
  ).value;
  const message = document.getElementById("wishMessage").value.trim();
  if (!name || !message) return;

  const now = new Date();
  const timeStr = `${String(now.getDate()).padStart(2, "0")}-${String(
    now.getMonth() + 1,
  ).padStart(2, "0")}-${now.getFullYear()} | ${now.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  })}`;

  savedWishes.unshift({ name, status, message, time: timeStr });
  localStorage.setItem("wedding_wishes", JSON.stringify(savedWishes));
  renderWishes();
  wishForm.reset();
});

// ===== 9. ADMIN MODAL (Guest Manager, Images, Song) =====
const adminModal = document.getElementById("adminModal");
document.getElementById("adminBtn").addEventListener("click", () => {
  adminModal.classList.remove("hidden");
  inputGuestName.value = guestDisplay.textContent;
  inputHeroDate.value = heroDateDisplay.innerHTML
    .replace(/<br\s*\/?>/gi, "\n")
    .trim();
  editingIndex = null;
  document.getElementById("saveGuestBtn").textContent = "Save / Update Guest";
  renderGuestList();
});

document.getElementById("closeAdmin").addEventListener("click", () => {
  adminModal.classList.add("hidden");
});

document.getElementById("saveGuestBtn").addEventListener("click", () => {
  const name = inputGuestName.value.trim();
  const dateText = inputHeroDate.value.trim();
  if (!name) return;

  if (editingIndex !== null && savedGuests[editingIndex] !== undefined) {
    savedGuests[editingIndex] = name;
    editingIndex = null;
    document.getElementById("saveGuestBtn").textContent = "Save / Update Guest";
  } else if (!savedGuests.includes(name)) {
    savedGuests.unshift(name);
  }

  localStorage.setItem(GUEST_STORAGE_KEY, JSON.stringify(savedGuests));
  if (dateText) {
    localStorage.setItem(DATE_STORAGE_KEY, dateText);
  }

  applyGuestToPage(name, dateText);
  renderGuestList();

  const shareUrl = buildGuestUrl(name, dateText);
  navigator.clipboard?.writeText(shareUrl);
  copyLinkStatus.textContent = "Saved & copied: " + shareUrl;
});

document.getElementById("copyGuestLinkBtn").addEventListener("click", () => {
  const name = inputGuestName.value.trim() || guestDisplay.textContent;
  const dateText = inputHeroDate.value.trim();
  const shareUrl = buildGuestUrl(name, dateText);
  navigator.clipboard?.writeText(shareUrl);
  copyLinkStatus.textContent = "Copied: " + shareUrl;
});

// Upload Song
document.getElementById("inputSong").addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  bgMusic.src = URL.createObjectURL(file);
  bgMusic.play().catch(() => {});
  musicBtn.textContent = "🎵";
  isPlaying = true;
});

// Upload Hero Background Image
document.getElementById("inputHeroBg").addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const url = URL.createObjectURL(file);
  document.getElementById("heroBg").style.backgroundImage = `url('${url}')`;
});

// Upload Gallery Images (up to 4)
document.getElementById("inputGallery").addEventListener("change", (e) => {
  const files = Array.from(e.target.files).slice(0, 4);
  files.forEach((file, idx) => {
    const imgEl = document.getElementById(`galImg${idx + 1}`);
    if (imgEl) imgEl.src = URL.createObjectURL(file);
  });
});

// Upload KHQR USD
document.getElementById("inputQrUsd").addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  KHQR_IMAGES.usd = URL.createObjectURL(file);
  if (
    document
      .querySelector('.qr-tab[data-currency="usd"]')
      .classList.contains("active")
  ) {
    khqrImage.src = KHQR_IMAGES.usd;
  }
});

// Upload KHQR KHR
document.getElementById("inputQrKhr").addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  KHQR_IMAGES.khr = URL.createObjectURL(file);
  if (
    document
      .querySelector('.qr-tab[data-currency="khr"]')
      .classList.contains("active")
  ) {
    khqrImage.src = KHQR_IMAGES.khr;
  }
});
