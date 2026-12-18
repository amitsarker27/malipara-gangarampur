// হোমপেজ: উৎসব কার্ড, সাম্প্রতিক স্মৃতি ও যুবসমাজ প্রিভিউ
var festivalBox = document.getElementById("home-festivals");
window.festivals.forEach(function (festival) {
  var card = makeElement("article", "festival-card");
  card.appendChild(makeImage(festival.image, festival.title));
  var body = makeElement("div", "card-body");
  body.appendChild(makeElement("h3", "", festival.title));
  body.appendChild(makeElement("p", "", festival.shortDescription));
  body.appendChild(makeElement("p", "card-year", "সর্বশেষ বছর: " + festival.latestYear));
  var link = makeElement("a", "button button-small", "বিস্তারিত দেখুন");
  link.href = "pages/festivals.html#" + festival.id;
  body.appendChild(link);
  card.appendChild(body);
  festivalBox.appendChild(card);
});

var memoriesBox = document.getElementById("home-memories");
var recentPhotos = window.galleryPhotos.slice(0, 6);
recentPhotos.forEach(function (photo, index) {
  memoriesBox.appendChild(makePhotoCard(photo, recentPhotos, index));
});

var youthBox = document.getElementById("home-youth");
window.members.slice(0, 4).forEach(function (member) {
  youthBox.appendChild(makeProfileCard(member, "পরিচিতি শীঘ্রই যুক্ত করা হবে।", "assets/images/members/avatar.svg"));
});
