// ===== 1. CONFIG =====
const WEDDING_DATE = new Date("2027-03-20T17:00:00+07:00").getTime();
const ADMIN_PIN = "1234"; // Change before deploying
const SHORTENER_API = ""; // Optional: e.g. "https://tinyurl.com/api-create.php?url="
const KHQR_IMAGES = {
  usd: "images/khqr-usd.jpg",
  khr: "images/khqr-khr.jpg",
};

// ===== 2. LANGUAGE DICTIONARY (KM <-> EN) =====
let currentLang = localStorage.getItem("wedding_lang") || "km";

const GUEST_STORAGE_KEY = "wedding_admin_guests";
const DATE_STORAGE_KEY = "wedding_hero_date";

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

function stripHtmlToText(value = "") {
  const div = document.createElement("div");
  div.innerHTML = String(value).replace(/<br\s*\/?>/gi, "\n");
  return (div.textContent || div.innerText || "")
    .replace(/\u00a0/g, " ")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function hasTranslationArtifacts(value = "") {
  return /<font\b|vertical-align\s*:\s*inherit|dir=["']?auto["']?/i.test(
    String(value),
  );
}

function isDefaultHeroDate(text) {
  const clean = stripHtmlToText(text).replace(/\s+/g, " ");
  const kmDefault = stripHtmlToText(I18N.km.hero_date_default).replace(
    /\s+/g,
    " ",
  );
  const enDefault = stripHtmlToText(I18N.en.hero_date_default).replace(
    /\s+/g,
    " ",
  );
  return !clean || clean === kmDefault || clean === enDefault;
}

// Purge any previously saved translated date artifacts
const rawSavedDate = localStorage.getItem(DATE_STORAGE_KEY);
if (rawSavedDate && hasTranslationArtifacts(rawSavedDate)) {
  localStorage.removeItem(DATE_STORAGE_KEY);
}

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

  const wishNameEl = document.getElementById("wishGuestName");
  const wishMsgEl = document.getElementById("wishMessage");
  const langBtnEl = document.getElementById("langBtn");
  if (wishNameEl) wishNameEl.placeholder = dict.ph_name;
  if (wishMsgEl) wishMsgEl.placeholder = dict.ph_msg;
  if (langBtnEl) langBtnEl.textContent = dict.lang_btn;

  const params = new URLSearchParams(window.location.search);
  const heroDateEl = document.getElementById("heroDateDisplay");
  if (heroDateEl) {
    heroDateEl.setAttribute("translate", "no");
    heroDateEl.classList.add("notranslate");
    const saved = localStorage.getItem(DATE_STORAGE_KEY);
    if (!params.get("date") && (!saved || hasTranslationArtifacts(saved))) {
      heroDateEl.innerHTML = dict.hero_date_default;
    }
  }

  updateCountdown();
}

document.getElementById("langBtn")?.addEventListener("click", () => {
  applyLanguage(currentLang === "km" ? "en" : "km");
});

// ===== 3. FALLING PINK PETALS =====
const petalsContainer = document.getElementById("petals-container");
if (petalsContainer) {
  for (let i = 0; i < 16; i++) {
    const petal = document.createElement("div");
    petal.className = "petal";
    petal.style.left = Math.random() * 100 + "vw";
    petal.style.animationDuration = 6 + Math.random() * 6 + "s";
    petal.style.animationDelay = Math.random() * 6 + "s";
    petal.style.transform = `scale(${0.7 + Math.random() * 0.7})`;
    petalsContainer.appendChild(petal);
  }
}

// ===== 4. GUEST NAME & DATE (SHORT / CLEAN URL + ADMIN SAVED LIST) =====
const guestDisplay = document.getElementById("guestNameDisplay");
const heroDateDisplay = document.getElementById("heroDateDisplay");
const guestListContainer = document.getElementById("guestListContainer");
const inputGuestName = document.getElementById("inputGuestName");
const inputHeroDate = document.getElementById("inputHeroDate");
const copyLinkStatus = document.getElementById("copyLinkStatus");

let savedGuests = JSON.parse(
  localStorage.getItem(GUEST_STORAGE_KEY) || "null",
) || ["លោក ណាឌី និង កញ្ញា ពីសី"];
let editingIndex = null;

function getGuestIndex(name) {
  const idx = savedGuests.indexOf(name);
  return idx >= 0 ? idx : null;
}

function buildGuestUrl(
  name,
  dateText,
  { compact = true, includeDate = false } = {},
) {
  const url = new URL(window.location.href);
  url.searchParams.delete("admin");
  url.searchParams.delete("guest");
  url.searchParams.delete("g");
  url.searchParams.delete("date");

  const cleanName = stripHtmlToText(name);
  const guestIdx = getGuestIndex(cleanName);
  if (compact && guestIdx !== null) {
    url.searchParams.set("g", String(guestIdx + 1));
  } else if (cleanName) {
    url.searchParams.set("guest", cleanName);
  }

  if (includeDate && dateText && !hasTranslationArtifacts(dateText)) {
    const cleanDate = stripHtmlToText(dateText);
    if (cleanDate && !isDefaultHeroDate(cleanDate)) {
      url.searchParams.set("date", cleanDate);
    }
  }

  return url.toString();
}

async function shortenUrlIfConfigured(longUrl) {
  if (!SHORTENER_API) return longUrl;
  try {
    const res = await fetch(`${SHORTENER_API}${encodeURIComponent(longUrl)}`);
    if (!res.ok) return longUrl;
    const shortUrl = (await res.text()).trim();
    return shortUrl.startsWith("http") ? shortUrl : longUrl;
  } catch {
    return longUrl;
  }
}

async function copyTextSafe(text) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to execCommand fallback
  }

  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

async function copyShareLink(name, dateText, prefix = "Copied: ") {
  const cleanUrl = buildGuestUrl(name, dateText, {
    compact: true,
    includeDate: false,
  });
  const finalUrl = await shortenUrlIfConfigured(cleanUrl);
  const copied = await copyTextSafe(finalUrl);
  if (copyLinkStatus) {
    copyLinkStatus.textContent =
      (copied ? prefix : "Copy manually: ") + finalUrl;
  }
}

function applyGuestToPage(name, dateText) {
  const cleanName = stripHtmlToText(name);
  if (cleanName && guestDisplay) guestDisplay.textContent = cleanName;

  if (dateText && !hasTranslationArtifacts(dateText) && heroDateDisplay) {
    const cleanDate = stripHtmlToText(dateText);
    if (cleanDate && !isDefaultHeroDate(cleanDate)) {
      heroDateDisplay.innerHTML = cleanDate.replace(/\n/g, "<br />");
    }
  }
}

function renderGuestList() {
  if (!guestListContainer) return;
  guestListContainer.innerHTML = "";
  savedGuests.forEach((name, idx) => {
    const row = document.createElement("div");
    row.className = "guest-row";
    row.innerHTML = `
      <span class="guest-row-name" title="Click to preview">${name}</span>
      <div class="guest-actions">
        <button type="button" class="guest-mini-btn edit">Edit</button>
        <button type="button" class="guest-mini-btn link">Short Link</button>
        <button type="button" class="guest-mini-btn del">✕</button>
      </div>
    `;

    row.querySelector(".guest-row-name").addEventListener("click", () => {
      applyGuestToPage(name, "");
    });

    row.querySelector(".edit").addEventListener("click", () => {
      editingIndex = idx;
      if (inputGuestName) {
        inputGuestName.value = name;
        inputGuestName.focus();
      }
      const saveBtn = document.getElementById("saveGuestBtn");
      if (saveBtn) saveBtn.textContent = "Update Selected Guest";
    });

    row.querySelector(".link").addEventListener("click", () => {
      copyShareLink(name, "", "Copied short link: ");
    });

    row.querySelector(".del").addEventListener("click", () => {
      savedGuests.splice(idx, 1);
      localStorage.setItem(GUEST_STORAGE_KEY, JSON.stringify(savedGuests));
      if (editingIndex === idx) {
        editingIndex = null;
        const saveBtn = document.getElementById("saveGuestBtn");
        if (saveBtn) saveBtn.textContent = "Save / Update Guest";
      }
      renderGuestList();
    });

    guestListContainer.appendChild(row);
  });
}

const params = new URLSearchParams(window.location.search);
const urlGuest = params.get("guest");
const urlGuestIdx = Number(params.get("g"));
const mappedGuest =
  Number.isInteger(urlGuestIdx) && urlGuestIdx >= 1
    ? savedGuests[urlGuestIdx - 1]
    : null;
const urlDate = params.get("date");
const savedDate = localStorage.getItem(DATE_STORAGE_KEY);

applyGuestToPage(
  urlGuest || mappedGuest || savedGuests[0],
  urlDate && !hasTranslationArtifacts(urlDate) ? urlDate : savedDate,
);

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

  const daysEl = document.getElementById("cdDays");
  const hoursEl = document.getElementById("cdHours");
  const minsEl = document.getElementById("cdMinutes");
  const secsEl = document.getElementById("cdSeconds");

  if (daysEl) daysEl.textContent = formatNum(days);
  if (hoursEl) hoursEl.textContent = formatNum(hours);
  if (minsEl) minsEl.textContent = formatNum(minutes);
  if (secsEl) secsEl.textContent = formatNum(seconds);
}
updateCountdown();
setInterval(updateCountdown, 1000);

applyLanguage(currentLang);

// ===== 6. ADD TO CALENDAR (.ics download) =====
document.getElementById("addCalendarBtn")?.addEventListener("click", () => {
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

// ===== 7. MUSIC PLAYER (Smartphone-safe gesture unlock) =====
const bgMusic = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");
let isPlaying = false;
let gestureUnlockAttached = false;

function syncMusicUi(playing) {
  isPlaying = playing;
  if (musicBtn) {
    musicBtn.textContent = playing ? "🎵" : "🔇";
    musicBtn.setAttribute("aria-pressed", String(playing));
  }
}

function attachGestureUnlock() {
  if (gestureUnlockAttached || !bgMusic) return;
  gestureUnlockAttached = true;

  const unlockEvents = ["pointerup", "touchend", "click", "keydown"];

  const unlockAudio = () => {
    if (!bgMusic || isPlaying) return;
    bgMusic
      .play()
      .then(() => {
        syncMusicUi(true);
        cleanupUnlock();
      })
      .catch(() => {
        // Keep listeners attached if the browser still rejects (e.g., missing file)
      });
  };

  function cleanupUnlock() {
    gestureUnlockAttached = false;
    unlockEvents.forEach((evt) => {
      window.removeEventListener(evt, unlockAudio, true);
    });
  }

  unlockEvents.forEach((evt) => {
    window.addEventListener(evt, unlockAudio, { capture: true, passive: true });
  });
}

function tryAutoPlayMusic() {
  if (!bgMusic) return;
  bgMusic.playsInline = true;

  bgMusic
    .play()
    .then(() => {
      syncMusicUi(true);
    })
    .catch(() => {
      syncMusicUi(false);
      attachGestureUnlock();
    });
}

musicBtn?.addEventListener("click", (e) => {
  e.stopPropagation();
  if (!bgMusic) return;
  if (isPlaying) {
    bgMusic.pause();
    syncMusicUi(false);
  } else {
    bgMusic
      .play()
      .then(() => {
        syncMusicUi(true);
      })
      .catch(() => {
        syncMusicUi(false);
        attachGestureUnlock();
      });
  }
});

bgMusic?.addEventListener("error", () => {
  syncMusicUi(false);
  if (musicBtn) musicBtn.title = "Audio file not found";
});

if (document.readyState === "loading") {
  window.addEventListener("DOMContentLoaded", tryAutoPlayMusic, { once: true });
} else {
  tryAutoPlayMusic();
}

// ===== 8. KHQR USD / KHR TOGGLE =====
const khqrImage = document.getElementById("khqrImage");
document.querySelectorAll(".qr-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document
      .querySelectorAll(".qr-tab")
      .forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    if (khqrImage) khqrImage.src = KHQR_IMAGES[tab.dataset.currency];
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
  if (!wishesList) return;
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

wishForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("wishGuestName")?.value.trim() || "";
  const status =
    document.querySelector('input[name="attendance"]:checked')?.value ||
    "ចូលរួម";
  const message = document.getElementById("wishMessage")?.value.trim() || "";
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
const mainNav = document.querySelector(".main-nav");
const isAdminMode = params.get("admin") === "1";

if (isAdminMode && adminBtn) {
  adminBtn.classList.remove("hidden");
}

document.addEventListener("keydown", (e) => {
  if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "a") {
    adminBtn?.classList.remove("hidden");
  }
});

adminBtn?.addEventListener("click", () => {
  const enteredPin = prompt("Enter Admin PIN:");
  if (enteredPin !== ADMIN_PIN) {
    if (enteredPin !== null) alert("No permission to access settings.");
    return;
  }

  adminModal?.classList.remove("hidden");
  mainNav?.classList.remove("nav-hidden");
  if (inputGuestName && guestDisplay) {
    inputGuestName.value = stripHtmlToText(guestDisplay.textContent);
  }
  if (inputHeroDate) {
    inputHeroDate.value = "";
  }
  editingIndex = null;
  const saveBtn = document.getElementById("saveGuestBtn");
  if (saveBtn) saveBtn.textContent = "Save / Update Guest";
  renderGuestList();
});

document.getElementById("closeAdmin")?.addEventListener("click", () => {
  adminModal?.classList.add("hidden");
});

document.getElementById("saveGuestBtn")?.addEventListener("click", () => {
  const name = stripHtmlToText(inputGuestName?.value || "");
  const rawDate = inputHeroDate?.value.trim() || "";
  if (!name) return;

  if (editingIndex !== null && savedGuests[editingIndex] !== undefined) {
    savedGuests[editingIndex] = name;
    editingIndex = null;
    const saveBtn = document.getElementById("saveGuestBtn");
    if (saveBtn) saveBtn.textContent = "Save / Update Guest";
  } else if (!savedGuests.includes(name)) {
    savedGuests.unshift(name);
  }

  localStorage.setItem(GUEST_STORAGE_KEY, JSON.stringify(savedGuests));

  if (rawDate && !hasTranslationArtifacts(rawDate)) {
    const cleanDate = stripHtmlToText(rawDate);
    if (cleanDate && !isDefaultHeroDate(cleanDate)) {
      localStorage.setItem(DATE_STORAGE_KEY, cleanDate);
      applyGuestToPage(name, cleanDate);
    } else {
      localStorage.removeItem(DATE_STORAGE_KEY);
      applyGuestToPage(name, "");
    }
  } else {
    localStorage.removeItem(DATE_STORAGE_KEY);
    applyGuestToPage(name, "");
  }

  renderGuestList();
  copyShareLink(name, "", "Saved & copied short link: ");
});

document.getElementById("copyGuestLinkBtn")?.addEventListener("click", () => {
  const name = inputGuestName?.value.trim() || guestDisplay?.textContent || "";
  copyShareLink(name, "", "Copied short link: ");
});

document.getElementById("inputSong")?.addEventListener("change", (e) => {
  const file = e.target.files?.[0];
  if (!file || !bgMusic) return;
  bgMusic.src = URL.createObjectURL(file);
  bgMusic
    .play()
    .then(() => syncMusicUi(true))
    .catch(() => {});
});

document.getElementById("inputHeroBg")?.addEventListener("change", (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const url = URL.createObjectURL(file);
  const heroBg = document.getElementById("heroBg");
  if (heroBg) heroBg.style.backgroundImage = `url('${url}')`;
});

document.getElementById("inputGallery")?.addEventListener("change", (e) => {
  const files = Array.from(e.target.files || []).slice(0, 4);
  files.forEach((file, idx) => {
    const imgEl = document.getElementById(`galImg${idx + 1}`);
    if (imgEl) imgEl.src = URL.createObjectURL(file);
  });
});

document.getElementById("inputQrUsd")?.addEventListener("change", (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  KHQR_IMAGES.usd = URL.createObjectURL(file);
  if (
    khqrImage &&
    document
      .querySelector('.qr-tab[data-currency="usd"]')
      ?.classList.contains("active")
  ) {
    khqrImage.src = KHQR_IMAGES.usd;
  }
});

document.getElementById("inputQrKhr")?.addEventListener("change", (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  KHQR_IMAGES.khr = URL.createObjectURL(file);
  if (
    khqrImage &&
    document
      .querySelector('.qr-tab[data-currency="khr"]')
      ?.classList.contains("active")
  ) {
    khqrImage.src = KHQR_IMAGES.khr;
  }
});

// ===== 11. ACTIVE NAV HIGHLIGHT & AUTO HIDE/SHOW ON SCROLL (DESKTOP + MOBILE) =====
const navLinks = document.querySelectorAll(".main-nav .nav-item");
let navLockTimer = null;

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.forEach((l) => l.classList.remove("active"));
    link.classList.add("active");

    mainNav?.classList.remove("nav-hidden");
    clearTimeout(navLockTimer);
    navLockTimer = setTimeout(() => {
      lastScrollY = getScrollY();
    }, 650);
  });
});

function getScrollY() {
  return Math.max(
    0,
    window.scrollY ||
      window.pageYOffset ||
      document.documentElement.scrollTop ||
      0,
  );
}

let lastScrollY = getScrollY();
let scrollTicking = false;
const SCROLL_THRESHOLD = 12;

function handleNavbarScroll() {
  if (!mainNav) return;

  const currentY = getScrollY();
  const maxScroll = Math.max(
    0,
    document.documentElement.scrollHeight - window.innerHeight,
  );
  const delta = currentY - lastScrollY;
  const modalOpen = adminModal && !adminModal.classList.contains("hidden");

  if (currentY <= 40 || modalOpen) {
    mainNav.classList.remove("nav-hidden");
  } else if (currentY >= maxScroll - 8 && delta > 0) {
    mainNav.classList.remove("nav-hidden");
  } else if (delta > SCROLL_THRESHOLD) {
    mainNav.classList.add("nav-hidden");
  } else if (delta < -SCROLL_THRESHOLD) {
    mainNav.classList.remove("nav-hidden");
  }

  lastScrollY = currentY;
  scrollTicking = false;
}

function queueNavbarScroll() {
  if (!scrollTicking) {
    window.requestAnimationFrame(handleNavbarScroll);
    scrollTicking = true;
  }
}

window.addEventListener("scroll", queueNavbarScroll, { passive: true });
window.addEventListener("resize", queueNavbarScroll, { passive: true });
