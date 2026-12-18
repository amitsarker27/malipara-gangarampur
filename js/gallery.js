// গ্যালারি পেজ: উৎসব ও বছর অনুযায়ী ফিল্টার
var galleryGrid = document.getElementById("gallery-grid");
var festivalFilters = document.getElementById("festival-filters");
var yearSelect = document.getElementById("year-select");
var selectedFestival = "all";
var galleryCount = document.getElementById("gallery-count");

function addFestivalButton(value, label) {
  var button = makeElement("button", "chip" + (value === "all" ? " active" : ""), label);
  button.type = "button";
  button.addEventListener("click", function () {
    selectedFestival = value;
    festivalFilters.querySelectorAll(".chip").forEach(function (chip) { chip.classList.remove("active"); });
    button.classList.add("active");
    renderGallery();
  });
  festivalFilters.appendChild(button);
}
addFestivalButton("all", "সব ছবি");
Object.keys(window.festivalLabels).forEach(function (key) { addFestivalButton(key, window.festivalLabels[key]); });

yearSelect.appendChild(new Option("সব বছর", "all"));
window.archiveYears.forEach(function (year) { yearSelect.appendChild(new Option(year, year)); });
yearSelect.addEventListener("change", renderGallery);

function renderGallery() {
  var photos = window.galleryPhotos.filter(function (photo) {
    return (selectedFestival === "all" || photo.festival === selectedFestival) &&
           (yearSelect.value === "all" || photo.year === yearSelect.value);
  });
  galleryGrid.innerHTML = "";
  galleryCount.textContent = "মোট ছবি: " + photos.length.toLocaleString("bn-BD");
  if (photos.length === 0) { showEmptyState(galleryGrid, "এই বাছাইয়ে কোনো ছবি পাওয়া যায়নি। অন্য বাছাই করে দেখুন।"); return; }
  photos.forEach(function (photo, index) { galleryGrid.appendChild(makePhotoCard(photo, photos, index)); });
}
renderGallery();
