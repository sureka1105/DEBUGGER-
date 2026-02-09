/* =======================
   GLOBAL STATE
======================= */
window.currentLang = "Python";

/* =======================
   CLICK HANDLER (DELEGATION)
======================= */
document.addEventListener("click", function (e) {

  /* =======================
     LANGUAGE TOGGLE
  ======================= */
  if (e.target.closest(".language-toggle button")) {
    e.preventDefault();

    const btn = e.target.closest("button");
    const buttons = document.querySelectorAll(".language-toggle button");
    const editorHeader = document.querySelector(".editor-header");

    buttons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const lang = btn.dataset.lang || btn.textContent.trim();

    window.currentLang = lang;

    if (editorHeader) {
      editorHeader.textContent = lang === "C" ? "main.c" : "script.py";
    }

    console.log("Language switched to:", lang);
  }

  /* =======================
     ANALYZE BUTTON
  ======================= */
  if (e.target.classList.contains("analyze-btn")) {
    const textarea = document.querySelector("textarea");
    const result = document.querySelector(".result");
    const lang = window.currentLang;

    if (!textarea || textarea.value.trim() === "") {
      result.innerHTML = `
        <div class="card error">
          ❌ <strong>Error Detected</strong><br>
          Language: ${lang}
        </div>
        <div class="card">
          💡 No code provided.
        </div>
      `;
      return;
    }

    result.innerHTML = `
      <div class="card">
        ✅ <strong>No Errors Found</strong><br>
        Language: ${lang}
      </div>
    `;
  }

});

/* =======================
   LOGIN & SIGNUP
======================= */
function login() {
  alert("✅ Login button clicked");
}

function signup() {
  alert("✅ Signup button clicked");
}

window.login = login;
window.signup = signup;

