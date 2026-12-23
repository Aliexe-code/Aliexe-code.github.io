// app.js — Theme toggle and contact form
function initTheme() {
  var saved = localStorage.getItem("portfolio-theme") || "dark";
  document.documentElement.setAttribute("data-theme", saved);
  updateThemeIcon(saved);
}
function toggleTheme() {
  var current = document.documentElement.getAttribute("data-theme") || "dark";
  var target = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", target);
  localStorage.setItem("portfolio-theme", target);
  updateThemeIcon(target);
}
function updateThemeIcon(theme) {
  var btn = document.getElementById("themeToggle");
  if (btn) btn.textContent = theme === "dark" ? "☀️" : "🌙";
}

async function handleContactSubmit(event) {
  event.preventDefault();
  var nameEl = document.getElementById("name");
  var emailEl = document.getElementById("email");
  var msgEl = document.getElementById("message");
  var statusMsg = document.getElementById("formStatusMsg");
  var btn = document.getElementById("btnSubmit");
  var name = nameEl.value.trim();
  var email = emailEl.value.trim();
  var message = msgEl.value.trim();
  if (!name || !email || !message) {
    statusMsg.className = "form-status-msg error";
    statusMsg.textContent = "Please fill all fields.";
    return;
  }
  if (btn) { btn.disabled = true; btn.textContent = "Sending…"; }
  statusMsg.className = "form-status-msg";
  statusMsg.textContent = "";
  try {
    var res = await fetch("https://formsubmit.co/ajax/alimohammed.software@gmail.com", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({ name: name, email: email, message: message, _subject: "Portfolio inquiry from " + name, _captcha: "false" })
    });
    if (res.ok) {
      statusMsg.className = "form-status-msg success";
      statusMsg.textContent = "✓ Message sent! Delivered directly to my inbox. I'll reply soon.";
      event.target.reset();
    } else {
      throw new Error("submit failed");
    }
  } catch (err) {
    statusMsg.className = "form-status-msg error";
    statusMsg.textContent = "Couldn't send via form — opening your email client as fallback.";
    setTimeout(function(){
      window.location.href = "mailto:alimohammed.software@gmail.com?subject=" + encodeURIComponent("Portfolio inquiry from " + name) + "&body=" + encodeURIComponent("From: " + name + " <" + email + ">\n\n" + message);
    }, 600);
  } finally {
    if (btn) { btn.disabled = false; btn.textContent = "Send Message →"; }
  }
}

document.addEventListener("DOMContentLoaded", function(){
  initTheme();
  var themeBtn = document.getElementById("themeToggle");
  if (themeBtn) themeBtn.addEventListener("click", toggleTheme);
  var form = document.getElementById("contactForm");
  if (form) form.addEventListener("submit", handleContactSubmit);
});
