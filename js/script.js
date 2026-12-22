// ===== 1. CONFIG =====
const WEDDING_DATE = new Date("2027-03-20T17:00:00+07:00").getTime();
const ADMIN_PIN = "1234"; // Optional PIN when opening Settings
const KHQR_IMAGES = {
  usd: "images/khqr-usd.jpg",
  khr: "images/khqr-khr.jpg",
};

// ===== 2. LANGUAGE DICTIONARY (KM <-> EN) =====
let currentLang = localStorage.getItem("wedding_lang") || "km";

const I18N = {
  km: {
    nav_home: "ទំព័រដើម",
    nav_location: "ទីតាំង",
    nav_gallery: "រូបភាព",
    nav_qr: "QR Code",
    nav_comment: "សារជូនពរ",
    hero_title: "សិរីមង្គលអាពាហ៍ពិពាហ៍",
    hero_invite: "សូមគោរពអញ្ជើញ",
    scroll_kh: "សូមអូសចុះក្រោម",
    scroll_en: "Scroll down",
    groom_label: "កូនប្រុស",
    groom_name: "ញ៉ូញ ណាឌី",
    bride_label: "កូនស្រី",
    bride_name: "អេង ពីសី",
    invite_heading: "យើងខ្ញុំមានកិត្តិយសសូមគោរព<br />អញ្ជើញ",
    invite_body:
      "សម្តេច ទ្រង់ ឯកឧត្តម លោកជំទាវ លោកអ្នកឧកញ៉ា អ្នកឧកញ៉ា ឧកញ៉ា លោក លោកស្រី អ្នកនាង កញ្ញា ព្រមទាំងប្រិយមិត្តអញ្ជើញចូលរួមជាអធិបតី និងជាភ្ញៀវកិត្តិយស ដើម្បីប្រសិទ្ធពរជ័យសិរីសួស្តី ជ័យមង្គល ក្នុងពិធីអាពាហ៍ពិពាហ៍ កូនប្រុសស្រី របស់យើងខ្ញុំ។",
    big_month: "ខែមិនា",
    big_day: "ថ្ងៃសៅរ៍",
    big_num: "១៣",
    big_time: "ម៉ោង ៥ ល្ងាច",
    big_year: "២០២៧",
    countdown_heading: "ចំនួនថ្ងៃរាប់ថយក្រោយ",
    countdown_date:
      "ថ្ងៃសៅរ៍ ១៣កើត ខែផល្គុន ឆ្នាំមមី អដ្ឋស័ក ព.ស.២៥៧០<br />ត្រូវនឹងថ្ងៃទី២០ ខែមីនា ឆ្នាំ២០២៧ វេលាម៉ោង ៥:០០ ល្ងាច",
    cd_days: "ថ្ងៃ",
    cd_hours: "ម៉ោង",
    cd_minutes: "នាទី",
    cd_seconds: "វិនាទី",
    btn_calendar: "កត់ចូលក្នុងប្រតិទិនអ្នក",
    loc_heading: "ទីតាំងកម្មវិធី",
    loc_address: "ភូមិត្រពាំងអូល ឃុំព្រៃព្នាយ ស្រុកសំរោងទង ខេត្តកំពង់ស្ពឺ",
    btn_map: "មើលក្នុង Google Map",
    gallery_heading: "កម្រងរូបភាព",
    thanks_heading: "សូមអរគុណ និងសូមអភ័យទោស",
    thanks_body:
      "យើងខ្ញុំទាំងពីរ សូមថ្លែងអំណរគុណ យ៉ាងជ្រាលជ្រៅ ចំពោះវត្តមាន ដ៏ឧត្តុង្គឧត្តមរបស់ សម្តេច ឯកឧត្តម លោកជំទាវ លោកអ្នកឧកញ៉ា អ្នកឧកញ៉ា ឧកញ៉ា លោក លោកស្រី អ្នកនាង កញ្ញា ដែលបាន អញ្ជើញចូលរួមជា កិត្តិយស ក្នុងពិធីសិរីសួស្តីអាពាហ៍ពិពាហ៍ របស់យើងខ្ញុំ នាពេលខាងមុខនេះ។ យើងខ្ញុំសូមការខន្តីអភ័យទោស ដែលពុំបានជូនលិខិតអញ្ជើញ ដោយផ្ទាល់ ។ ដោយការរាប់អានដ៏ខ្ពង់ខ្ពស់ពីយើងខ្ញុំ។",
    qr_heading: "ចងដៃតាមរយៈ KHQR",
    qr_khr: "រៀល",
    acct_khr: "គណនី KHR:",
    acct_usd: "គណនី USD:",
    wishes_heading: "សារជូនពរ",
    form_title: "បញ្ជាក់ពីវត្តមានអ្នក",
    att_yes: "✓ ចូលរួម",
    att_no: "✕ បដិសេធ",
    btn_send: "ផ្ញើសារ",
    footer_title: "រចនាធៀបឌីជីថល ដោយ",
    social_heading: "តាមដានបណ្តាញសង្គមរបស់ពួកយើង",
    ph_name: "ឈ្មោះរបស់អ្នក (ឧ. លោក ម៉េន ចៅរ៉ា)",
    ph_msg: "សារជូនពរ...",
    lang_btn: "EN",
    hero_date_default:
      "ថ្ងៃសៅរ៍ ១៣កើត ខែផល្គុន ឆ្នាំមមី អដ្ឋស័ក ព.ស.២៥៧០<br />ត្រូវនឹងថ្ងៃទី២០ ខែមីនា ឆ្នាំ២០២៧ វេលាម៉ោង ៥:០០ ល្ងាច",
  },
  en: {
    nav_home: "Home",
    nav_location: "Location",
    nav_gallery: "Gallery",
    nav_qr: "QR Code",
    nav_comment: "Wishes",
    hero_title: "Wedding Invitation",
    hero_invite: "Cordially Invite",
    scroll_kh: "Scroll down",
    scroll_en: "Explore details",
    groom_label: "Groom",
    groom_name: "Nhonh Nady",
    bride_label: "Bride",
    bride_name: "Eng Pisey",
    invite_heading: "We are honored to<br />invite you",
    invite_body:
      "We warmly invite our respected elders, family, friends, and honored guests to join us in celebrating and blessing the wedding ceremony of our beloved son and daughter.",
    big_month: "March",
    big_day: "Saturday",
    big_num: "20",
    big_time: "5:00 PM",
    big_year: "2027",
    countdown_heading: "Countdown to the Big Day",
    countdown_date: "Saturday, March 20, 2027 at 5:00 PM",
    cd_days: "Days",
    cd_hours: "Hours",
    cd_minutes: "Minutes",
    cd_seconds: "Seconds",
    btn_calendar: "Add to Your Calendar",
    loc_heading: "Event Location",
    loc_address:
      "Trapeang Ol Village, Prey Pneay Commune, Samraong Tong District, Kampong Speu Province",
    btn_map: "Open in Google Maps",
    gallery_heading: "Photo Gallery",
    thanks_heading: "Thank You & Apologies",
    thanks_body:
      "We sincerely thank you for your precious presence and blessings at our upcoming wedding celebration. Please accept our humble apologies if we were unable to deliver this invitation in person.",
    qr_heading: "Wedding Gift via KHQR",
    qr_khr: "KHR",
    acct_khr: "KHR Account:",
    acct_usd: "USD Account:",
    wishes_heading: "Wishes & RSVP",
    form_title: "Confirm Your Attendance",
    att_yes: "✓ Attend",
    att_no: "✕ Decline",
    btn_send: "Send Wish",
    footer_title: "Digital Invitation Designed By",
    social_heading: "Follow Our Social Media",
    ph_name: "Your name (e.g. Mr. Men Chaora)",
    ph_msg: "Write your wishes...",
    lang_btn: "ខ្មែរ",
    hero_date_default: "Saturday, March 20, 2027<br />5:00 PM",
  },
};

function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem("wedding_lang", lang);
  document.documentElement.lang = lang;

  const dict = I18N[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key] === undefined) return;
    const labelSpan = el.querySelector(".nav-label");
    if (labelSpan) {
      labelSpan.textContent = dict[key];
    } else {
      el.innerHTML = dict[key];
    }
  });

  document.getElementById("wishGuestName").placeholder = dict.ph_name;
  document.getElementById("wishMessage").placeholder = dict.ph_msg;
  document.getElementById("langBtn").textContent = dict.lang_btn;

  // Update date line if no custom date override is in URL/localStorage
  const params = new URLSearchParams(window.location.search);
  if (!params.get("date") && !localStorage.getItem(DATE_STORAGE_KEY)) {
    document.getElementById("heroDateDisplay").innerHTML =
      dict.hero_date_default;
  }

  updateCountdown();
}

document.getElementById("langBtn").addEventListener("click", () => {
  applyLanguage(currentLang === "km" ? "en" : "km");
});

// ===== 3. FALLING PINK PETALS =====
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

// ===== 4. GUEST NAME & DATE (URL + ADMIN SAVED LIST) =====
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
  url.searchParams.delete("admin"); // Never leak admin access in guest links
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

// ===== 5. KHMER DIGIT CONVERTER & COUNTDOWN =====
const khDigits = ["០", "១", "២", "៣", "៤", "៥", "៦", "៧", "៨", "៩"];
function formatNum(num) {
  const padded = String(num).padStart(2, "0");
  if (currentLang === "en") return padded;
  return padded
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

  document.getElementById("cdDays").textContent = formatNum(days);
  document.getElementById("cdHours").textContent = formatNum(hours);
  document.getElementById("cdMinutes").textContent = formatNum(minutes);
  document.getElementById("cdSeconds").textContent = formatNum(seconds);
}
updateCountdown();
setInterval(updateCountdown, 1000);

// Apply saved language on load
applyLanguage(currentLang);

// ===== 6. ADD TO CALENDAR (.ics download) =====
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

// ===== 7. MUSIC PLAYER =====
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

// ===== 8. KHQR USD / KHR TOGGLE =====
const khqrImage = document.getElementById("khqrImage");
document.querySelectorAll(".qr-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document
      .querySelectorAll(".qr-tab")
      .forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    khqrImage.src = KHQR_IMAGES[tab.dataset.currency];
  });
});

// ===== 9. RSVP & WISHES (Saved in localStorage) =====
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

// ===== 10. ADMIN PERMISSION & MODAL (Hidden from Guests) =====
const adminBtn = document.getElementById("adminBtn");
const adminModal = document.getElementById("adminModal");
const isAdminMode = params.get("admin") === "1";

if (isAdminMode) {
  adminBtn.classList.remove("hidden");
}

// Desktop shortcut: Ctrl + Shift + A to reveal admin button
document.addEventListener("keydown", (e) => {
  if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "a") {
    adminBtn.classList.remove("hidden");
  }
});

adminBtn.addEventListener("click", () => {
  const enteredPin = prompt("Enter Admin PIN:");
  if (enteredPin !== ADMIN_PIN) {
    if (enteredPin !== null) alert("No permission to access settings.");
    return;
  }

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

// ===== 11. ACTIVE NAV HIGHLIGHT ON SCROLL =====
const navLinks = document.querySelectorAll(".main-nav .nav-item");
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.forEach((l) => l.classList.remove("active"));
    link.classList.add("active");
  });
});
