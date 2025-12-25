const BASE_URL = "https://tarmeezacademy.com/api/v1";
const params = new URLSearchParams(window.location.search);
const userId = params.get("id");

const token = localStorage.getItem("token");

// تحميل بيانات المستخدم
fetch(`${BASE_URL}/users/${userId}`)
  .then(res => res.json())
  .then(result => {
    const user = result.data;

    document.getElementById("userName").innerText = user.username;
    document.getElementById("userImage").src =
      user.profile_image || "default.png";
  })
  .catch(console.error);

// Follow / Unfollow
function toggleFollowUser() {
  if (!token) return alert("Login first");

  fetch(`${BASE_URL}/users/${userId}/follow`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`
    }
  })
    .then(res => res.json())
    .then(result => {
      // Tarmeez بيرجع الحالة الصح هنا
      const followed = result.data.followed;

      const btn = document.getElementById("followBtn");
      btn.innerText = followed ? "Unfollow" : "Follow";
    })
    .catch(console.error);
}
