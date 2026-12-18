let posts = [
  { id: 1, user: "aarav", avatar: "https://i.pravatar.cc/100?img=32", image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600", caption: "Mountains are calling! 🏔️", likes: 128, liked: false, comments: ["Wow super!"] },
  { id: 2, user: "sofia", avatar: "https://i.pravatar.cc/100?img=47", image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600", caption: "Nature vibes 🌿", likes: 245, liked: false, comments: ["Beautiful 😍"] },
  { id: 3, user: "meera", avatar: "https://i.pravatar.cc/100?img=5", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600", caption: "Beach day! 🏖️", likes: 189, liked: false, comments: [] }
];

function loadPosts() {
  let container = document.getElementById("postsContainer");
  if (!container) return;
  container.innerHTML = "";
  posts.forEach(p => {
    container.innerHTML += `
    <div class="post">
      <div class="post-head">
        <img src="${p.avatar}">
        <div><b>${p.user}</b><br><span>2h ago</span></div>
      </div>
      <img class="post-img" src="${p.image}">
      <div class="actions">
        <span onclick="likePost(${p.id})">${p.liked ? '❤️' : '🤍'} ${p.likes}</span>
        <span>💬 ${p.comments.length}</span>
        <span>📤</span>
      </div>
      <p><b>${p.user}</b> ${p.caption}</p>
      <p class="comment">${p.comments.map(c => "• " + c + "<br>").join("")}</p>
      <div class="comment-input">
        <input id="comment-${p.id}" placeholder="Add a comment...">
        <button onclick="addComment(${p.id})">Post</button>
      </div>
    </div>`;
  });
}

function likePost(id) {
  let post = posts.find(p => p.id === id);
  post.liked = !post.liked;
  post.likes += post.liked ? 1 : -1;
  loadPosts();
}

function addComment(id) {
  let input = document.getElementById("comment-" + id);
  let post = posts.find(p => p.id === id);
  if (input.value.trim() === "") return;
  post.comments.push(input.value.trim());
  input.value = "";
  loadPosts();
}

function createPost() {
  let caption = document.getElementById("postCaption").value.trim();
  let fileInput = document.getElementById("postImage");
  let file = fileInput.files[0];
  if (caption === "" && !file) return;
  let user = localStorage.getItem("currentUser") || "kaviya";

  function savePost(imageUrl) {
    posts.unshift({ id: Date.now(), user: user, avatar: "https://i.pravatar.cc/100?img=12", caption: caption, image: imageUrl, likes: 0, liked: false, comments: [] });
    document.getElementById("postCaption").value = "";
    fileInput.value = "";
    loadPosts();
  }

  if (file) {
    let reader = new FileReader();
    reader.onload = function(e) { savePost(e.target.result); };
    reader.readAsDataURL(file);
  } else {
    savePost("");
  }
}
function searchPosts() {
  let q = document.getElementById("searchInput").value.toLowerCase();
  let users = document.getElementById("suggestedUsers");
  if (users) {
    let all = ["aarav", "sofia", "meera", "kaviya"];
    let filtered = all.filter(u => u.includes(q));
    users.innerHTML = filtered.map(u => `<p style="padding:10px 14px;">👤 ${u} <button style="float:right;padding:4px 12px;border-radius:10px;border:none;background:#7b2ff7;color:white;">Follow</button></p>`).join("");
  }
}

function editProfile() {
  let name = prompt("Enter new name:", "Kaviya");
  if (name) document.getElementById("profileName").innerText = name;
  let bio = prompt("Enter new bio:");
  if (bio) document.getElementById("profileBio").innerText = bio;
}

function shareProfile() {
  alert("Profile link copied! 🔗");
}

function openPost(id) {
  window.location.href = "feed.html";
}

if (document.getElementById("suggestedUsers")) {
  searchPosts();
}

loadPosts();
function createPostPopup() {
  let text = prompt("What's on your mind, Kaviya?");
  if (!text) return;
  let user = localStorage.getItem("currentUser") || "kaviya";
  posts.unshift({ id: Date.now(), user: user, avatar: "https://i.pravatar.cc/100?img=12", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600", caption: text, likes: 0, liked: false, comments: [] });
  loadPosts();
  window.scrollTo(0, 0);
}