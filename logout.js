function logout() {
  const token = localStorage.getItem("token");

  fetch("https://tarmeezacademy.com/api/v1/logout", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${token}`
    }
  })
  .then(() => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    alert("Logged out 👋");
    window.location.href = "login.html";
  });
}
