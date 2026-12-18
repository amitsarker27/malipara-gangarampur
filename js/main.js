// ===== সাধারণ ফাংশন (সব পেজে ব্যবহৃত) =====
// data-root: হোমপেজে "" এবং pages/ ফোল্ডারের পেজে "../" — এতে GitHub Pages সাবপাথেও লিংক ঠিক থাকে।
var siteRoot = document.body.getAttribute("data-root") || "";
var fallbackImage = "assets/images/gallery/placeholder.svg";

function makeElement(tag, className, text) {
  var element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

// ছবি তৈরি করে; ছবি না পাওয়া গেলে ফলব্যাক ছবি দেখায়
function makeImage(path, altText, fallbackPath) {
  var img = document.createElement("img");
  img.alt = altText || "";
  img.loading = "lazy";
  img.onerror = function () {
    img.onerror = null;
    img.src = siteRoot + (fallbackPath || fallbackImage);
  };
  img.src = siteRoot + (path || fallbackPath || fallbackImage);
  return img;
}

function showEmptyState(container, message) {
  container.innerHTML = "";
  container.appendChild(makeElement("p", "empty-state", message));
}

// ===== মোবাইল মেনু =====
var menuButton = document.getElementById("menu-button");
var mainNav = document.getElementById("main-nav");
if (menuButton && mainNav) {
  menuButton.addEventListener("click", function () {
    var isOpen = mainNav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", isOpen);
  });
  mainNav.addEventListener("click", function (event) {
    if (event.target.tagName === "A") mainNav.classList.remove("open");
  });
}

// ===== লাইটবক্স (গ্যালারি ও আর্কাইভে ব্যবহৃত) =====
var lightboxItems = [];
var lightboxIndex = 0;
var lightbox = null;

function buildLightbox() {
  lightbox = makeElement("div", "lightbox");
  lightbox.setAttribute("role", "dialog");
  lightbox.setAttribute("aria-label", "ছবি দেখুন");
  lightbox.innerHTML =
    '<button class="lightbox-close" aria-label="বন্ধ করুন">✕</button>' +
    '<button class="lightbox-prev" aria-label="আগের ছবি">‹</button>' +
    '<figure><img alt=""><figcaption></figcaption></figure>' +
    '<button class="lightbox-next" aria-label="পরের ছবি">›</button>';
  document.body.appendChild(lightbox);
  lightbox.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
  lightbox.querySelector(".lightbox-prev").addEventListener("click", function () { moveLightbox(-1); });
  lightbox.querySelector(".lightbox-next").addEventListener("click", function () { moveLightbox(1); });
  lightbox.addEventListener("click", function (event) { if (event.target === lightbox) closeLightbox(); });
  lightbox.querySelector("img").onerror = function () {
    this.onerror = null;
    this.src = siteRoot + fallbackImage;
  };
}

function showLightboxImage() {
  var item = lightboxItems[lightboxIndex];
  lightbox.querySelector("img").src = siteRoot + item.src;
  lightbox.querySelector("img").alt = item.caption;
  lightbox.querySelector("figcaption").textContent = item.caption;
  var single = lightboxItems.length < 2;
  lightbox.querySelector(".lightbox-prev").style.display = single ? "none" : "";
  lightbox.querySelector(".lightbox-next").style.display = single ? "none" : "";
}

function openLightbox(items, index) {
  if (!lightbox) buildLightbox();
  lightboxItems = items;
  lightboxIndex = index;
  showLightboxImage();
  lightbox.classList.add("open");
  document.body.classList.add("no-scroll");
  lightbox.querySelector(".lightbox-close").focus();
}

function closeLightbox() {
  if (lightbox) lightbox.classList.remove("open");
  document.body.classList.remove("no-scroll");
}

function moveLightbox(step) {
  lightboxIndex = (lightboxIndex + step + lightboxItems.length) % lightboxItems.length;
  showLightboxImage();
}

// কিবোর্ড: Esc = বন্ধ, বাম/ডান তীর = আগের/পরের ছবি
document.addEventListener("keydown", function (event) {
  if (!lightbox || !lightbox.classList.contains("open")) return;
  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowLeft") moveLightbox(-1);
  if (event.key === "ArrowRight") moveLightbox(1);
});

// ===== ছবির কার্ড তৈরি (গ্যালারি ও হোমপেজ স্মৃতিতে ব্যবহৃত) =====
function makePhotoCard(photo, list, index) {
  var button = makeElement("button", "photo-card");
  button.type = "button";
  button.appendChild(makeImage(photo.src, photo.caption));
  var label = makeElement("span", "photo-label", (window.festivalLabels[photo.festival] || "") + " • " + photo.year);
  var caption = makeElement("span", "photo-caption", photo.caption);
  button.appendChild(label);
  button.appendChild(caption);
  button.addEventListener("click", function () { openLightbox(list, index); });
  return button;
}

// ===== সদস্য কার্ড (হোমপেজ ও যুবসমাজ পেজে ব্যবহৃত) =====
function makeProfileCard(person, defaultBio, avatarPath) {
  var card = makeElement("article", "profile-card");
  card.appendChild(makeImage(person.photo, person.name, avatarPath));
  card.appendChild(makeElement("h3", "", person.name));
  card.appendChild(makeElement("p", "profile-role", person.role || person.title));
  if (person.area) card.appendChild(makeElement("p", "profile-area", "এলাকা: " + person.area));
  if (person.duty) card.appendChild(makeElement("p", "", "দায়িত্ব: " + person.duty));
  card.appendChild(makeElement("p", "profile-bio", person.bio || defaultBio));
  return card;
}
