// কমিটি পেজ: data/committee.js থেকে কার্ড তৈরি
var committeeGrid = document.getElementById("committee-grid");
if (window.committee.length === 0) showEmptyState(committeeGrid, "কমিটির তথ্য এখনো যোগ করা হয়নি।");
window.committee.forEach(function (person) {
  var shown = { name: person.name, photo: person.photo, role: person.title, duty: person.duty, bio: person.bio };
  committeeGrid.appendChild(makeProfileCard(shown, "সংক্ষিপ্ত পরিচিতি শীঘ্রই যুক্ত করা হবে।", "assets/images/committee/avatar.svg"));
});
