// আর্কাইভ পেজ: বছর ও উৎসব অনুযায়ী ফিল্টার (লিংক থেকে ?festival=...&year=... পড়ে)
var archiveGrid = document.getElementById("archive-grid");
var archiveYear = document.getElementById("archive-year");
var archiveFestival = document.getElementById("archive-festival");
var archiveCount = document.getElementById("archive-count");

archiveYear.appendChild(new Option("সব বছর", "all"));
window.archiveYears.forEach(function (year) { archiveYear.appendChild(new Option(year, year)); });
archiveFestival.appendChild(new Option("সব উৎসব", "all"));
window.festivals.forEach(function (festival) { archiveFestival.appendChild(new Option(festival.title, festival.id)); });

var params = new URLSearchParams(window.location.search);
if (params.get("year")) archiveYear.value = params.get("year");
if (params.get("festival")) archiveFestival.value = params.get("festival");
if (archiveYear.value === "") archiveYear.value = "all";
if (archiveFestival.value === "") archiveFestival.value = "all";

function renderArchive() {
  var entries = window.archiveEntries.filter(function (entry) {
    return (archiveYear.value === "all" || entry.year === archiveYear.value) &&
           (archiveFestival.value === "all" || entry.festival === archiveFestival.value);
  });
  var lightboxList = entries.map(function (entry) { return { src: entry.image, caption: entry.title + " — " + entry.description }; });
  archiveGrid.innerHTML = "";
  archiveCount.textContent = "মোট এন্ট্রি: " + entries.length.toLocaleString("bn-BD");
  if (entries.length === 0) { showEmptyState(archiveGrid, "এই বছর বা উৎসবের কোনো আর্কাইভ এখনো যোগ করা হয়নি।"); return; }
  entries.forEach(function (entry, index) {
    var card = makeElement("article", "archive-card");
    var imageButton = makeElement("button", "archive-image");
    imageButton.type = "button";
    imageButton.appendChild(makeImage(entry.image, entry.title));
    imageButton.addEventListener("click", function () { openLightbox(lightboxList, index); });
    card.appendChild(imageButton);
    var body = makeElement("div", "card-body");
    body.appendChild(makeElement("span", "badge", entry.year));
    body.appendChild(makeElement("h3", "", entry.title));
    body.appendChild(makeElement("p", "", entry.description));
    card.appendChild(body);
    archiveGrid.appendChild(card);
  });
}
archiveYear.addEventListener("change", renderArchive);
archiveFestival.addEventListener("change", renderArchive);
renderArchive();
