function register() {
  console.log("Button clicked ✅");

  const formData = new FormData();
  formData.append("name", document.getElementById("name").value);
  formData.append("username", document.getElementById("username").value);
  formData.append("email", document.getElementById("email").value);
  formData.append("password", document.getElementById("password").value);

  const imageInput = document.getElementById("image");
  if (imageInput.files.length > 0) {
    formData.append("image", imageInput.files[0]);
  }

  fetch("https://tarmeezacademy.com/api/v1/register", {
    method: "POST",
    body: formData
  })
  .then(res => res.json())
  .then(result => {
    console.log(result);

    if (!result.token) {
      alert(result.message);
      return;
    }

    localStorage.setItem("token", result.token);
    localStorage.setItem("user", JSON.stringify(result.user));
    window.location.href = "index.html";
  })
  .catch(err => console.log("Error:", err));
}
