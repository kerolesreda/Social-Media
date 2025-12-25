// ================== CONFIG ==================
const BASE_URL = "https://tarmeezacademy.com/api/v1";
const postsContainer = document.getElementById("postsContainer");
const token = localStorage.getItem("token");
const user = JSON.parse(localStorage.getItem("user"));

// ================== LOAD POSTS ==================
fetch(`${BASE_URL}/posts?limit=50`)
  .then(res => res.json())
  .then(result => displayPosts(result.data))
  .catch(err => console.error("Error loading posts:", err));

function displayPosts(posts) {
  postsContainer.innerHTML = "";

  posts.forEach(post => {
    postsContainer.innerHTML += `
      <div class="post" id="post-${post.id}">
        <div class="post-header">
          <img src="${post.author.profile_image || 'default.png'}" />
          <div>
            <h4>
  <a href="profile-user.html?id=${post.author.id}">
    ${post.author.username}
  </a>
</h4>

            <span>${post.created_at}</span>
          </div>

          ${user && user.id === post.author.id ? `
            <button onclick="deletePost(${post.id})">🗑</button>
          ` : ""}
        </div>

        <div class="post-text">${post.body}</div>
        ${post.image ? `<img class="post-image" src="${post.image}">` : ""}

        <div class="post-actions">
          <button onclick="likePost(${post.id})">
            ❤️ <span id="likes-${post.id}">${post.likes_count}</span>
          </button>

          <button onclick="toggleComments(${post.id})">
            💬 ${post.comments_count}
          </button>
        </div>

        <div class="comments" id="comments-${post.id}" style="display:none">
          <div id="comments-list-${post.id}"></div>

          <input type="text"
            id="comment-input-${post.id}"
            placeholder="Write a comment">

          <button onclick="addComment(${post.id})">Send</button>
        </div>
      </div>
    `;
  });
}

// ================== AUTH UI ==================
checkAuth();
function checkAuth() {
  const loginBtn = document.getElementById("loginBtn");
  const signupBtn = document.getElementById("signupBtn");
  const logoutBtn = document.getElementById("logoutBtn");

  if (token) {
    if (loginBtn) loginBtn.style.display = "none";
    if (signupBtn) signupBtn.style.display = "none";
    if (logoutBtn) logoutBtn.style.display = "inline-block";
  } else {
    if (logoutBtn) logoutBtn.style.display = "none";
  }
}

// ================== LOGOUT ==================
function logout() {
  fetch(`${BASE_URL}/logout`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` }
  }).finally(() => {
    localStorage.clear();
    window.location.href = "login.html";
  });
}

// ================== ADD POST ==================
const addPostBtn = document.getElementById("addPostBtn");
const postBodyInput = document.getElementById("postBody");
const imageInput = document.getElementById("image");

if (addPostBtn) {
  addPostBtn.addEventListener("click", () => {
    if (!token) return alert("Login first");

    const body = postBodyInput.value.trim();
    if (!body) return alert("Post content required");

    const formData = new FormData();
    formData.append("body", body);
    if (imageInput.files[0]) {
      formData.append("image", imageInput.files[0]);
    }

    fetch(`${BASE_URL}/posts`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: formData
    })
      .then(res => res.json())
      .then(result => {
        if (result.data) {
          postBodyInput.value = "";
          imageInput.value = "";
          displayPosts([result.data, ...document.querySelectorAll(".post")]);
        }
      })
      .catch(console.error);
  });
}

// ================== LIKE ==================
function likePost(postId) {
  if (!token) return alert("Login first");

  fetch(`${BASE_URL}/posts/${postId}/like`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` }
  })
    .then(res => res.json())
    .then(result => {
      document.getElementById(`likes-${postId}`).innerText =
        result.data.likes_count;
    })
    .catch(console.error);
}

// ================== DELETE POST ==================
function deletePost(postId) {
  if (!confirm("Delete this post?")) return;

  fetch(`${BASE_URL}/posts/${postId}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` }
  })
    .then(() => {
      document.getElementById(`post-${postId}`).remove();
    })
    .catch(console.error);
}

// ================== COMMENTS ==================
function toggleComments(postId) {
  const box = document.getElementById(`comments-${postId}`);
  if (box.style.display === "none") {
    box.style.display = "block";
    loadComments(postId);
  } else {
    box.style.display = "none";
  }
}

function loadComments(postId) {
  fetch(`${BASE_URL}/posts/${postId}`)
    .then(res => res.json())
    .then(result => {
      const list = document.getElementById(`comments-list-${postId}`);
      list.innerHTML = "";

      result.data.comments.forEach(c => {
        list.innerHTML += `
          <div>
            <strong>${c.author.username}:</strong> ${c.body}

            ${user && user.id === c.author.id ? `
              <span onclick="deleteComment(${c.id}, ${postId})">🗑</span>
            ` : ""}
          </div>
        `;
      });
    })
    .catch(console.error);
}

function addComment(postId) {
  if (!token) return alert("Login first");

  const input = document.getElementById(`comment-input-${postId}`);
  const body = input.value.trim();
  if (!body) return;

  const formData = new FormData();
  formData.append("body", body);

  fetch(`${BASE_URL}/posts/${postId}/comments`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: formData
  })
    .then(() => {
      input.value = "";
      loadComments(postId);
    })
    .catch(console.error);
}

// ================== DELETE COMMENT ==================
function deleteComment(commentId, postId) {
  fetch(`${BASE_URL}/comments/${commentId}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` }
  })
    .then(() => loadComments(postId))
    .catch(console.error);
}

// ================== FOLLOW ==================
function toggleFollow(userId) {
  if (!token) return alert("Login first");

  fetch(`${BASE_URL}/users/${userId}/follow`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` }
  })
    .then(res => res.json())
    .then(result => {
      document.getElementById(`follow-${userId}`).innerText =
        result.data.followed ? "Unfollow" : "Follow";
    })
    .catch(console.error);
}
