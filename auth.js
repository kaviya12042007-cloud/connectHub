

function loginUser() {
  let username = document.getElementById("username").value.trim();
  let password = document.getElementById("password").value.trim();
  let msg = document.getElementById("msg");

  if (username === "" || password === "") {
    msg.style.color = "red";
    msg.innerText = "Please enter username and password!";
    return;
  }

  
  if (password === "123456") {
    localStorage.setItem("currentUser", username);
    msg.style.color = "#00ff9d";
    msg.innerText = "Login Successful! Welcome " + username + " ❤️";

    setTimeout(() => {
      window.location.href = "feed.html";
    }, 1000);
  } else {
    msg.style.color = "red";
    msg.innerText = "Wrong password! Try 123456";
  }
}

function registerUser() {
  let newUser = document.getElementById("newUsername").value.trim();
  let newEmail = document.getElementById("newEmail").value.trim();
  let newPass = document.getElementById("newPassword").value.trim();
  let msg = document.getElementById("msg");

  if (newUser === "" || newEmail === "" || newPass === "") {
    msg.style.color = "red";
    msg.innerText = "Please fill all signup fields!";
    return;
  }

  localStorage.setItem("currentUser", newUser);
  msg.style.color = "#00ff9d";
  msg.innerText = "Account Created! Welcome " + newUser + " 🎉";

  setTimeout(() => {
    window.location.href = "feed.html";
  }, 1000);
}

function logout() {
  localStorage.removeItem("currentUser");
  window.location.href = "index.html";
}