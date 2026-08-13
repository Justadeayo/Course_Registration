// --- 1. UNIVERSAL TOGGLE PASSWORD ---
document.querySelectorAll(".toggle-password").forEach((icon) => {
  icon.addEventListener("click", function () {
    const passwordInput = this.parentElement.querySelector("input");
    const isPassword = passwordInput.type === "password";
    passwordInput.type = isPassword ? "text" : "password";
    this.classList.toggle("fa-eye", !isPassword);
    this.classList.toggle("fa-eye-slash", isPassword);
  });
});
// --- 2. REGISTRATION LOGIC (Save User) ---
const registrationForm = document.getElementById("registrationForm");
if (registrationForm) {
  registrationForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const fullName = document.getElementById("fullName").value;
    const matricNo = document.getElementById("matricNo").value;
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    if (matricNo.length < 8) {
      alert("Matric No should be at least 8 characters");
      return;
    }
    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    // Save user as a unique object in localStorage
    const userData = { name: fullName, matric: matricNo, password: password };
    localStorage.setItem(`user_${matricNo}`, JSON.stringify(userData));
    alert("Registration Successful! Please login to continue.");
    window.location.href = "login.html";
  });
}
// --- 3. LOGIN LOGIC (Verify User) ---
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const matricNo = document.getElementById("matricNo").value;
    const password = document.getElementById("password").value;
    // Look for the user in storage
    const storedUser = localStorage.getItem(`user_${matricNo}`);
    if (storedUser) {
      const user = JSON.parse(storedUser);
      // Verify Password
      if (user.password === password) {
        // Set "Session" for the dashboard
        localStorage.setItem("userMatric", user.matric);
        localStorage.setItem("userName", user.name);
        window.location.href = "dashboard.html";
      } else {
        alert("Incorrect password!");
      }
    } else {
      alert("Account not found. Please register first.");
    }
  });
}
// --- 4. DASHBOARD DISPLAY LOGIC ---
window.addEventListener("DOMContentLoaded", () => {
  const displayMatric = document.getElementById("displayMatric");
  const displayName = document.getElementById("displayName");
  if (displayMatric) {
    displayMatric.innerText = localStorage.getItem("userMatric") || "20240001";
  }
  if (displayName) {
    displayName.innerText = localStorage.getItem("userName") || "Student";
  }
});
// --- 5. LOGOUT LOGIC ---
const logoutBtn = document.getElementById("logoutBtn");
if (logoutBtn) {
  logoutBtn.addEventListener("click", function () {
    // Clear only session data, keep registered users
    localStorage.removeItem("userMatric");
    localStorage.removeItem("userName");
    window.location.href = "login.html";
  });
}
// --- 6. COURSE REGISTRATION LOGIC ---
document.addEventListener("DOMContentLoaded", () => {
  const registerBtn = document.getElementById("registerBtn"); // Targeted by specific ID
  const courseCheckboxes = document.querySelectorAll(
    '.course-item input[type="checkbox"]'
  );
  const totalCreditsDisplay = document.getElementById("totalCredits");

  // Real-time calculation logic
  const updateUnits = () => {
    let total = 0;
    courseCheckboxes.forEach((checkbox) => {
      if (checkbox.checked) total += parseInt(checkbox.value);
    });
    if (totalCreditsDisplay) {
      totalCreditsDisplay.innerText = total;
      totalCreditsDisplay.style.color = total > 15 ? "#d8000c" : "#4a90e2";
    }
  };

  courseCheckboxes.forEach((cb) => cb.addEventListener("change", updateUnits));

  // The actual fix: Logic ONLY runs on a physical click
  if (registerBtn) {
    registerBtn.onclick = function () {
      // Using .onclick is safer for prototypes to avoid duplicates
      const selectedCourses = [];
      let total = 0;

      courseCheckboxes.forEach((checkbox) => {
        if (checkbox.checked) {
          const label = document.querySelector(`label[for="${checkbox.id}"]`);
          selectedCourses.push(label.innerText);
          total += parseInt(checkbox.value);
        }
      });

      // This alert will now ONLY trigger when the button is physically clicked
      if (selectedCourses.length === 0) {
        alert("Please select at least one course.");
        return;
      }

      localStorage.setItem(
        "registeredCourses",
        JSON.stringify(selectedCourses)
      );
      localStorage.setItem("totalUnits", total);
      window.location.href = "confirmation.html";
    };
  }
});

// --- 7. CONFIRMATION PAGE DISPLAY LOGIC ---
if (document.getElementById("registeredList")) {
  window.addEventListener("DOMContentLoaded", () => {
    const registeredList = document.getElementById("registeredList");
    const finalUnits = document.getElementById("finalUnits");
    const confName = document.getElementById("confName");
    const confMatric = document.getElementById("confMatric");
    const savedCourses =
      JSON.parse(localStorage.getItem("registeredCourses")) || [];
    const savedUnits = localStorage.getItem("totalUnits") || "0";
    const savedName = localStorage.getItem("userName") || "Student";
    const savedMatric = localStorage.getItem("userMatric") || "2024001";
    confName.innerText = savedName;
    confMatric.innerText = savedMatric;
    finalUnits.innerText = savedUnits;
    if (savedCourses.length > 0) {
      registeredList.innerHTML = "";
      savedCourses.forEach((course, index) => {
        const div = document.createElement("div");
        div.className = "course-item";
        div.style.justifyContent = "space-between";
        div.innerHTML = `<span>${
          index + 1
        }. ${course}</span><i class="fa fa-check-circle" style="color: #05CD99;"></i>`;
        registeredList.appendChild(div);
      });
    }
  });
}
// --- 8. RESET REGISTRATION LOGIC ---
const resetBtn = document.getElementById("resetBtn");
if (resetBtn) {
  resetBtn.addEventListener("click", () => {
    if (
      confirm(
        "Are you sure you want to clear your registered courses and start over?"
      )
    ) {
      localStorage.removeItem("registeredCourses");
      localStorage.removeItem("totalUnits");
      window.location.href = "dashboard.html";
    }
  });
}
