const analyzeBtn = document.querySelector(".analyze-btn");
const textarea = document.querySelector("textarea");
const result = document.querySelector(".result");
const langButtons = document.querySelectorAll(".language-toggle button");

let currentLang = "Python";

/* Language toggle */
langButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    langButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentLang = btn.innerText;
  });
});

/* Analyze button */
analyzeBtn.addEventListener("click", () => {
  const code = textarea.value.trim();

  if (code === "") {
    result.innerHTML = `
      <div class="card error">
        ❌ <strong>Error Detected</strong><br>
        Language: ${currentLang}
      </div>

      <div class="card">
        💡 <strong>What went wrong?</strong>
        <p>No code was provided. Please paste some code to analyze!</p>
      </div>

      <div class="card explanation">
        📘 <strong>Explanation</strong>
        <p>
          You need to write or paste some code in the editor above before I can help you debug it.
        </p>
      </div>
    `;
    return;
  }

  /* Dummy success output (for now) */
  result.innerHTML = `
    <div class="card">
      ✅ <strong>No Errors Found</strong><br>
      Language: ${currentLang}
    </div>

    <div class="card explanation">
      🎉 Your code looks good! This is a frontend demo.  
      Backend analysis can be added later.
    </div>
  `;
});
