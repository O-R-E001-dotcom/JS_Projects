
function login() {
      let userName = document.getElementById("username").value;
      let passWord = document.getElementById("password").value;
      if (!userName || !passWord) {
        alert("Please fill in both fields");
        return;
      }
      if (userName === "admin" && passWord === "cafe123") {
        alert("Login successful!");
        localStorage.setItem("isStaffLoggedIn", "true");
        window.location.href = "staffDashboard.html";
      } else {
        alert("Invalid credentials. Try again.");
      }

      
}
