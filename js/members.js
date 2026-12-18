// যুবসমাজ পেজ: নাম দিয়ে খোঁজা এবং পদ/এলাকা অনুযায়ী ফিল্টার
var memberGrid = document.getElementById("member-grid");
var searchBox = document.getElementById("member-search");
var roleSelect = document.getElementById("role-select");
var areaSelect = document.getElementById("area-select");
var memberCount = document.getElementById("member-count");

function fillSelect(select, firstLabel, field) {
  select.appendChild(new Option(firstLabel, "all"));
  var seen = [];
  window.members.forEach(function (member) {
    if (member[field] && seen.indexOf(member[field]) === -1) {
      seen.push(member[field]);
      select.appendChild(new Option(member[field], member[field]));
    }
  });
}
fillSelect(roleSelect, "সব পদ", "role");
fillSelect(areaSelect, "সব এলাকা", "area");

function renderMembers() {
  var query = searchBox.value.trim().toLowerCase();
  var result = window.members.filter(function (member) {
    return member.name.toLowerCase().indexOf(query) !== -1 &&
           (roleSelect.value === "all" || member.role === roleSelect.value) &&
           (areaSelect.value === "all" || member.area === areaSelect.value);
  });
  memberGrid.innerHTML = "";
  memberCount.textContent = "মোট সদস্য: " + result.length.toLocaleString("bn-BD");
  if (result.length === 0) { showEmptyState(memberGrid, "কোনো সদস্য পাওয়া যায়নি। অন্য নাম লিখে বা ফিল্টার বদলে খুঁজুন।"); return; }
  result.forEach(function (member) {
    memberGrid.appendChild(makeProfileCard(member, "পরিচিতি শীঘ্রই যুক্ত করা হবে।", "assets/images/members/avatar.svg"));
  });
}
searchBox.addEventListener("input", renderMembers);
roleSelect.addEventListener("change", renderMembers);
areaSelect.addEventListener("change", renderMembers);
renderMembers();
