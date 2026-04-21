/* ============================================================
   EMPEROR HOTEL — Menu Logic
   ============================================================ */

/* 🔧 غيّر رقم الواتساب من هنا (بدون + وبدون 00 — رمز الدولة ثم الرقم) */
const WHATSAPP_NUMBER = "201000000000"; // مثال: مصر 20 + الرقم

/* بيانات الغرف */
const rooms = [
  {
    id: "single",
    name: "الغرفة المفردة الكلاسيكية",
    sub: "Classic Single",
    image: "images/1.jpeg",
    badge: "اقتصادية",
    price: 2000,
    description: "غرفة أنيقة بإطلالة مدينة ساحرة، مثالية للمسافرين بمفردهم. تجمع بين الراحة العصرية واللمسات الكلاسيكية الفاخرة.",
    features: [
      { icon: "🛏️", label: "سرير مفرد فاخر" },
      { icon: "📐", label: "25 م²" },
      { icon: "👤", label: "شخص واحد" },
      { icon: "🌆", label: "إطلالة مدينة" },
      { icon: "📶", label: "واي فاي مجاني" },
      { icon: "❄️", label: "تكييف مركزي" },
    ],
  },
  {
    id: "double",
    name: "الغرفة المزدوجة الفاخرة",
    sub: "Deluxe Double",
    image: "images/2.jpeg",
    badge: "الأكثر طلباً",
    price: 2500,
    description: "مساحة واسعة بسريرين مزدوجين، مزينة بثريات كريستالية وأثاث خشبي داكن يعكس الطراز الكلاسيكي الراقي.",
    features: [
      { icon: "🛏️", label: "سريران مزدوجان" },
      { icon: "📐", label: "38 م²" },
      { icon: "👥", label: "حتى 3 أشخاص" },
      { icon: "🛁", label: "حمام رخامي" },
      { icon: "📺", label: "تلفاز ذكي" },
      { icon: "☕", label: "ركن قهوة" },
    ],
  },
  {
    id: "family",
    name: "الجناح العائلي",
    sub: "Family Suite",
    image: "images/3.jpeg",
    badge: "مناسبة للعائلات",
    price: 3000,
    description: "جناح فسيح مكون من غرفتين وصالة جلوس مستقلة، مثالي للعائلات التي تبحث عن الراحة والخصوصية في إقامة مميزة.",
    features: [
      { icon: "🛏️", label: "3 أسرة" },
      { icon: "📐", label: "65 م²" },
      { icon: "👨‍👩‍👧", label: "حتى 5 أشخاص" },
      { icon: "🛋️", label: "صالة منفصلة" },
      { icon: "🍽️", label: "ركن طعام" },
      { icon: "🎮", label: "ركن للأطفال" },
    ],
  },
  {
    id: "deluxe",
    name: "غرفة ديلوكس بشرفة",
    sub: "Deluxe Balcony",
    image: "images/room-deluxe.jpg",
    badge: "إطلالة بانورامية",
    price: 2200,
    description: "غرفة فاخرة بشرفة خاصة تطل على المدينة، مع لمسات ذهبية وأثاث منتقى بعناية ليمنحك تجربة استثنائية.",
    features: [
      { icon: "🛏️", label: "سرير كنج" },
      { icon: "📐", label: "45 م²" },
      { icon: "👥", label: "شخصان" },
      { icon: "🌅", label: "شرفة خاصة" },
      { icon: "🍷", label: "ميني بار" },
      { icon: "🧖", label: "روب استحمام" },
    ],
  },
  {
    id: "suite",
    name: "الجناح الملكي",
    sub: "Royal Suite",
    image: "images/room-suite.jpg",
    badge: "VIP",
    price: 4500,
    description: "جناح ملكي بتصميم باروكي فاخر، يضم حماماً رخامياً وغرفة جلوس واسعة وإطلالات خلابة. تجربة ملوكية بكل تفاصيلها.",
    features: [
      { icon: "👑", label: "تصميم ملكي" },
      { icon: "📐", label: "85 م²" },
      { icon: "👥", label: "شخصان" },
      { icon: "🛁", label: "جاكوزي خاص" },
      { icon: "🥂", label: "خدمة كونسيرج" },
      { icon: "🚗", label: "ليموزين مجاني" },
    ],
  },
  {
    id: "presidential",
    name: "الجناح الرئاسي",
    sub: "Presidential Suite",
    image: "images/room-presidential.jpg",
    badge: "قمة الفخامة",
    price: 8000,
    description: "أرقى أجنحة الفندق، يضم بيانو فخم وإطلالة بانورامية على المدينة، مع خدمة شخصية على مدار الساعة لتجربة لا تُنسى.",
    features: [
      { icon: "🎹", label: "بيانو فاخر" },
      { icon: "📐", label: "150 م²" },
      { icon: "👥", label: "حتى 4 أشخاص" },
      { icon: "🌃", label: "إطلالة 360°" },
      { icon: "🍾", label: "بار خاص" },
      { icon: "🛎️", label: "بتلر شخصي" },
    ],
  },
];

/* رابط واتساب */
function whatsappLink(message) {
  const text = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}

/* بناء بطاقات الغرف */
function renderRooms() {
  const grid = document.getElementById("roomsGrid");
  grid.innerHTML = rooms
    .map((r) => {
      const msg = `مرحباً 👋\nأرغب في حجز: *${r.name}*\nالسعر: ${r.price} ج.م / الليلة\nأرجو إفادتي بالتوافر.`;
      const wa = whatsappLink(msg);
      const features = r.features
        .map(
          (f) => `
          <div class="rf-item">
            <span class="rf-ico">${f.icon}</span>
            <span>${f.label}</span>
          </div>`
        )
        .join("");

      return `
      <article class="room-card" data-id="${r.id}">
        <div class="room-media" data-open="${r.id}">
          <span class="room-badge">${r.badge}</span>
          <img src="${r.image}" alt="${r.name}" loading="lazy" />
          <div class="room-zoom">🔍</div>
        </div>
        <div class="room-body">
          <h3 class="room-title">${r.name}</h3>
          <span class="room-sub">${r.sub}</span>
          <p class="room-desc">${r.description}</p>
          <div class="room-features">${features}</div>
          <div class="room-footer">
            <div class="room-price">
              <span class="amount">${r.price} ج.م</span>
              <span class="per">لليلة الواحدة</span>
            </div>
            <a class="btn-book" href="${wa}" target="_blank" rel="noopener">
              <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
                <path d="M19.11 17.27c-.27-.14-1.6-.79-1.85-.88-.25-.09-.43-.14-.61.14-.18.27-.7.88-.86 1.06-.16.18-.32.2-.59.07-.27-.14-1.14-.42-2.17-1.34-.8-.71-1.34-1.59-1.5-1.86-.16-.27-.02-.41.12-.55.12-.12.27-.32.41-.48.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.48-.07-.14-.61-1.47-.84-2.01-.22-.53-.45-.46-.61-.46l-.52-.01c-.18 0-.48.07-.73.34-.25.27-.95.93-.95 2.27 0 1.34.97 2.63 1.11 2.81.14.18 1.92 2.93 4.65 4.11 2.73 1.18 2.73.79 3.22.74.49-.05 1.6-.65 1.83-1.29.23-.64.23-1.18.16-1.29-.07-.11-.25-.18-.52-.32z"/>
              </svg>
              احجز
            </a>
          </div>
        </div>
      </article>`;
    })
    .join("");

  /* ربط النقر على الصور لفتح المودال */
  grid.querySelectorAll("[data-open]").forEach((el) => {
    el.addEventListener("click", () => openModal(el.dataset.open));
  });
}

/* المودال */
const modal = document.getElementById("modal");
function openModal(id) {
  const r = rooms.find((x) => x.id === id);
  if (!r) return;
  document.getElementById("modalImg").src = r.image;
  document.getElementById("modalImg").alt = r.name;
  document.getElementById("modalTitle").textContent = r.name;
  document.getElementById("modalDesc").textContent = r.description;
  document.getElementById("modalMeta").innerHTML = r.features
    .map(
      (f) => `<div class="rf-item"><span class="rf-ico">${f.icon}</span><span>${f.label}</span></div>`
    )
    .join("");

  const msg = `مرحباً 👋\nأرغب في حجز: *${r.name}*\nالسعر: ${r.price} ج.م / الليلة\nأرجو إفادتي بالتوافر والتفاصيل.`;
  document.getElementById("modalWhatsapp").href = whatsappLink(msg);

  modal.hidden = false;
  document.body.style.overflow = "hidden";
}
function closeModal() {
  modal.hidden = true;
  document.body.style.overflow = "";
}
modal.addEventListener("click", (e) => {
  if (e.target.dataset.close !== undefined) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modal.hidden) closeModal();
});

/* روابط الواتساب العامة */
function setGeneralWhatsappLinks() {
  const generalMsg = "مرحباً 👋، أرغب في الاستفسار عن الغرف المتاحة والحجز في فندق الإمبراطور.";
  const link = whatsappLink(generalMsg);
  document.getElementById("floatWhatsapp").href = link;
  document.getElementById("footerWhatsapp").href = link;
  document.getElementById("floatWhatsapp").target = "_blank";
  document.getElementById("footerWhatsapp").target = "_blank";
}

/* تشغيل */
document.addEventListener("DOMContentLoaded", () => {
  renderRooms();
  setGeneralWhatsappLinks();
});
