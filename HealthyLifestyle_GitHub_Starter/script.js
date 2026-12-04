document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('calorie-form');
  // calculator page
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      const height = parseFloat(document.getElementById('height').value);
      const weight = parseFloat(document.getElementById('weight').value);
      const age = parseInt(document.getElementById('age').value);
      const gender = document.getElementById('gender').value;
      const activity = document.getElementById('activity').value;

      if (!height || !weight || !age || !gender || !activity) {
        alert("Please fill in all fields.");
        return;
      }
      let bmr;
      if (gender === "male") {
        bmr = 10 * weight + 6.25 * height - 5 * age + 5;
      } else {
        bmr = 10 * weight + 6.25 * height - 5 * age - 161;
      }

      const activityFactors = {
        sedentary: 1.2,
        light: 1.375,
        moderate: 1.55,
        active: 1.725,
        extreme: 1.9
      };

      const tdee = Math.round(bmr * activityFactors[activity]);

      const calorieTargets = {
        maintenance: tdee,
        loss: tdee - 500,
        gain: tdee + 500
      };

      localStorage.setItem("calorieResult", JSON.stringify(calorieTargets));
      window.location.href = "recommended-intake.html";
    });
  }

  // result page, show the results
  const resultDiv = document.getElementById('result');
  if (resultDiv) {
    const stored = localStorage.getItem("calorieResult");
    if (stored) {
      const { maintenance, loss, gain } = JSON.parse(stored);

      resultDiv.innerHTML = `
        <h2>Your Daily Calorie Targets</h2>
        <ul>
          <li><strong>Maintenance:</strong> ${maintenance} calories</li>
          <li><strong>Fat Loss:</strong> ${loss} calories</li>
          <li><strong>Weight Gain:</strong> ${gain} calories</li>
        </ul>
        <p><em>These numbers are estimates. Always consult a nutritionist for personalized guidance.</em></p>
        <button id="clear-calories-btn" class="clear-btn">Clear Recommendation</button>
      `;
    } else {
      resultDiv.innerHTML = `<p>Please fill out the <a href="calculator.html">calorie calculator</a> first.</p>`;
    }
  }

  // clear button logic (after it's added to DOM)
  document.addEventListener('click', function (e) {
    if (e.target && e.target.id === "clear-calories-btn") {
      localStorage.removeItem("calorieResult");
      location.reload();
    }
  });

  // dark mode toggle
  const darkSwitch = document.getElementById('darkToggleSwitch');
  if (localStorage.getItem("darkMode") === "enabled") {
    document.body.classList.add("dark-mode");
    darkSwitch.checked = true;
  }
  darkSwitch.addEventListener("change", () => {
    document.body.classList.toggle("dark-mode");
    localStorage.setItem("darkMode", document.body.classList.contains("dark-mode") ? "enabled" : "disabled");
  });

  // Contact form submission 
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      alert("Demo only: no message was sent or saved.");
      contactForm.reset();
    });
  }

  // fade-in effect on scroll
  const sections = document.querySelectorAll('.fade-in');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
      }
    });
  }, {
    threshold: 0.2
  });
  sections.forEach(section => {
    observer.observe(section);
  });

  // Scroll to top
  const scrollBtn = document.getElementById("scrollToTopBtn");
  window.addEventListener("scroll", () => {
    scrollBtn.style.display = window.scrollY > 150 ? "block" : "none";
  });
  scrollBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Health tips 
  const healthTips = [
    "Drink at least 8 cups of water a day.",
    "Take a walk after meals to aid digestion.",
    "Eat colorful vegetables every day.",
    "Get 7–8 hours of quality sleep.",
    "Limit sugar intake to reduce cravings.",
    "Take short stretch breaks during screen time.",
    "Chew slowly and mindfully to avoid overeating.",
    "Swap soda with sparkling water or tea.",
    "Don't skip breakfast—it jumpstarts your metabolism.",
    "Include protein in every meal."
  ];

  const tipBtn = document.getElementById('get-tip-btn');
  const tipOutput = document.getElementById('tip-output');
  if (tipBtn && tipOutput) {
    tipBtn.addEventListener('click', () => {
      const randomIndex = Math.floor(Math.random() * healthTips.length);
      tipOutput.textContent = healthTips[randomIndex];
    });
  }
});
