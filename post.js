let currentPost = { id: 1, user: "aarav", likes: 128, liked: true, comments: ["Wow super! 😍", "Semma place! 🔥"] };

function likeSinglePost() {
  currentPost.liked = !currentPost.liked;
  currentPost.likes += currentPost.liked ? 1 : -1;
  document.getElementById("likeBtn").innerText = (currentPost.liked ? "❤️ " : "🤍 ") + currentPost.likes;
}

function addSingleComment() {
  let input = document.getElementById("singleComment");
  if (input.value.trim() === "") return;
  currentPost.comments.push(input.value.trim());
  let list = document.getElementById("commentList");
  list.innerHTML += `<p>• you: ${input.value.trim()}</p>`;
  input.value = "";
}

function sharePost() {
  alert("Post link copied! 🔗");
}

function deletePost() {
  if (confirm("Delete this post?")) {
    alert("Post deleted!");
    window.location.href = "feed.html";
  }
}

function savePost() {
  alert("Saved to collection! 🔖");
}