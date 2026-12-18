let allUsers = [
  { username: "kaviya", name: "Kaviya", avatar: "https://i.pravatar.cc/100?img=12", followers: 1200, isFollowing: false },
  { username: "aarav", name: "Aarav Sharma", avatar: "https://i.pravatar.cc/100?img=32", followers: 850, isFollowing: false },
  { username: "sofia", name: "Sofia", avatar: "https://i.pravatar.cc/100?img=47", followers: 2300, isFollowing: true },
  { username: "meera", name: "Meera", avatar: "https://i.pravatar.cc/100?img=5", followers: 980, isFollowing: false }
];

function loadUsers() {
  let box = document.getElementById("suggestedUsers");
  if (!box) return;
  box.innerHTML = allUsers.map((u, i) => `
    <div style="display:flex;align-items:center;gap:10px;padding:10px 14px;">
      <img src="${u.avatar}" style="width:40px;height:40px;border-radius:50%;">
      <div style="flex:1;"><b>${u.username}</b><br><span style="font-size:12px;color:gray;">${u.name} • ${u.followers} followers</span></div>
      <button onclick="toggleFollow(${i})" style="padding:6px 14px;border:none;border-radius:15px;background:${u.isFollowing ? '#333' : '#7b2ff7'};color:white;">${u.isFollowing ? 'Following' : 'Follow'}</button>
    </div>`).join("");
}

function toggleFollow(index) {
  allUsers[index].isFollowing = !allUsers[index].isFollowing;
  allUsers[index].followers += allUsers[index].isFollowing ? 1 : -1;
  loadUsers();
}

function searchUsers() {
  let q = document.getElementById("searchInput").value.toLowerCase();
  let box = document.getElementById("suggestedUsers");
  if (!box) return;
  let filtered = allUsers.filter(u => u.username.includes(q) || u.name.toLowerCase().includes(q));
  box.innerHTML = filtered.map((u) => `
    <div style="display:flex;align-items:center;gap:10px;padding:10px 14px;">
      <img src="${u.avatar}" style="width:40px;height:40px;border-radius:50%;">
      <div style="flex:1;"><b>${u.username}</b><br><span style="font-size:12px;color:gray;">${u.name}</span></div>
      <button style="padding:6px 14px;border:none;border-radius:15px;background:#7b2ff7;color:white;">Follow</button>
    </div>`).join("");
}

loadUsers();