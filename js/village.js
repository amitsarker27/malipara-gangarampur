// গ্রাম পেজ: data/village.js থেকে লেখা এবং গ্যালারি থেকে গ্রামের ছবি দেখায়
var villageBox = document.getElementById("village-sections");
window.villageSections.forEach(function (section) {
  var block = makeElement("section", "village-block");
  block.id = section.id;
  block.appendChild(makeElement("h2", "", section.title));
  var grid = makeElement("div", "topic-grid");
  section.items.forEach(function (item) {
    var box = makeElement("div", "topic");
    box.appendChild(makeElement("h3", "", item.heading));
    box.appendChild(makeElement("p", "", item.text));
    grid.appendChild(box);
  });
  block.appendChild(grid);
  villageBox.appendChild(block);
});
var villagePhotos = window.galleryPhotos.filter(function (photo) { return photo.festival === "village"; });
var villageGrid = document.getElementById("village-photos");
if (villagePhotos.length === 0) showEmptyState(villageGrid, "গ্রামের ছবি এখনো যোগ করা হয়নি।");
villagePhotos.forEach(function (photo, index) { villageGrid.appendChild(makePhotoCard(photo, villagePhotos, index)); });
