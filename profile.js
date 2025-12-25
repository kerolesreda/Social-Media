const user = JSON.parse(localStorage.getItem("user"));
const token = localStorage.getItem("token");

if (!token || !user) {
  window.location.href = "login.html";
}

// Load user data
document.getElementById("profileName").value = user.name;
document.getElementById("profileImagePreview").src =
  user.profile_image || "default.png";

// Convert image to Base64
function toBase64(file, callback) {
  const reader = new FileReader();
  reader.onload = () => callback(reader.result);
  reader.readAsDataURL(file);
}

// Preview image
document.getElementById("profileImage").addEventListener("change", e => {
  const file = e.target.files[0];
  if (file) {
    toBase64(file, base64 => {
      document.getElementById("profileImagePreview").src = base64;
      user.profile_image = base64;
    });
  }
});

// Update profile
function updateProfile() {
  const name = document.getElementById("profileName").value.trim();
  if (name !== "") user.name = name;

  localStorage.setItem("user", JSON.stringify(user));

  alert("Profile updated successfully");
  window.location.href = "index.html";
}
