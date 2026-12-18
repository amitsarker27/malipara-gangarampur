// উৎসব পেজ: data/festivals.js থেকে প্রতিটি উৎসবের বিস্তারিত তৈরি হয়
var festivalPage = document.getElementById("festival-list");
window.festivals.forEach(function (festival) {
  var section = makeElement("section", "festival-detail");
  section.id = festival.id;
  var head = makeElement("div", "festival-head");
  head.appendChild(makeImage(festival.image, festival.title));
  var info = makeElement("div", "");
  info.appendChild(makeElement("h2", "", festival.title));
  info.appendChild(makeElement("p", "", festival.shortDescription));
  info.appendChild(makeElement("p", "meta-line", "তারিখ: " + festival.date));
  info.appendChild(makeElement("p", "meta-line", "স্থান: " + festival.location));
  info.appendChild(makeElement("p", "meta-line", "সর্বশেষ বছর: " + festival.latestYear));
  head.appendChild(info);
  section.appendChild(head);

  var topics = makeElement("div", "topic-grid");
  festival.topics.forEach(function (topic) {
    var box = makeElement("div", "topic");
    box.appendChild(makeElement("h3", "", topic.heading));
    box.appendChild(makeElement("p", "", topic.text));
    topics.appendChild(box);
  });
  section.appendChild(topics);

  section.appendChild(makeElement("h3", "sub-title", "স্মৃতিকথা"));
  var memoryList = makeElement("ul", "memory-list");
  festival.memories.forEach(function (text) { memoryList.appendChild(makeElement("li", "", text)); });
  section.appendChild(memoryList);

  section.appendChild(makeElement("h3", "sub-title", "ছবির গ্যালারি"));
  var photos = window.galleryPhotos.filter(function (photo) { return photo.festival === festival.id; });
  var grid = makeElement("div", "photo-grid");
  if (photos.length === 0) showEmptyState(grid, "এই উৎসবের কোনো ছবি এখনো যোগ করা হয়নি।");
  photos.forEach(function (photo, index) { grid.appendChild(makePhotoCard(photo, photos, index)); });
  section.appendChild(grid);

  section.appendChild(makeElement("h3", "sub-title", "বছরভিত্তিক আর্কাইভ"));
  var yearLinks = makeElement("div", "chip-row");
  window.archiveYears.forEach(function (year) {
    var link = makeElement("a", "chip", year);
    link.href = "archive.html?festival=" + festival.id + "&year=" + encodeURIComponent(year);
    yearLinks.appendChild(link);
  });
  section.appendChild(yearLinks);
  festivalPage.appendChild(section);
});
