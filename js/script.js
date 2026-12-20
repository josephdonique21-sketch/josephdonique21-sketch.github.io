// === Registration Form Validation ===
const plans = ["basic", "plus", "unlimited"];
const workouts = [
  "4 rounds: 400m jog, 12 goblet squats, 10 push-ups",
  "EMOM 12 min: 10 kettlebell swings + 6 burpees",
  "5x5 barbell back squat + 3x15 farmer carries"
];

function getPlanPrice(planValue) {
  switch (planValue) {
    case "basic":
      return "$39/month";
    case "plus":
      return "$69/month";
    case "unlimited":
      return "$99/month";
    default:
      return "Select a plan to view pricing";
  }
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPhone(phone) {
  return /^(\(\d{3}\)\s?|\d{3}-)\d{3}-\d{4}$/.test(phone);
}

function renderMessages(container, messages, typeClass) {
  container.innerHTML = "";
  container.className = typeClass;
  const list = document.createElement("ul");

  for (let i = 0; i < messages.length; i += 1) {
    const item = document.createElement("li");
    item.textContent = messages[i];
    list.appendChild(item);
  }

  container.appendChild(list);
}

const form = document.getElementById("registration-form");
if (form) {
  const planSelect = document.getElementById("plan");
  const planNote = document.getElementById("plan-price-note");
  const messagesBox = document.getElementById("form-messages");

  if (planSelect && planNote) {
    planSelect.addEventListener("change", () => {
      planNote.textContent = `Estimated rate: ${getPlanPrice(planSelect.value)}`;
    });
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const errors = [];

    const nameInput = document.getElementById("full-name");
    const emailInput = document.getElementById("email");
    const phoneInput = document.getElementById("phone");
    const ageInput = document.getElementById("age");
    const goalsInput = document.getElementById("goals");
    const timeInput = document.getElementById("preferred-time");
    const termsInput = document.getElementById("terms");

    const fields = [nameInput, emailInput, phoneInput, ageInput, planSelect, goalsInput, timeInput];
    for (let i = 0; i < fields.length; i += 1) {
      fields[i].classList.remove("invalid");
    }

    const nameVal = nameInput.value.trim();
    const emailVal = emailInput.value.trim();
    const phoneVal = phoneInput.value.trim();
    const ageNum = Number(ageInput.value);
    const goalsVal = goalsInput.value.trim();
    const timeVal = timeInput.value.trim();

    if (nameVal.length < 2) {
      errors.push("Full name is required (at least 2 characters).");
      nameInput.classList.add("invalid");
    }
    if (!emailVal) {
      errors.push("Email address is required.");
      emailInput.classList.add("invalid");
    } else if (!isValidEmail(emailVal)) {
      errors.push("Please enter a valid email address (e.g., name@domain.com).");
      emailInput.classList.add("invalid");
    }
    if (!phoneVal) {
      errors.push("Phone number is required.");
      phoneInput.classList.add("invalid");
    } else if (!isValidPhone(phoneVal)) {
      errors.push("Phone number must match 555-123-4567 or (555) 123-4567.");
      phoneInput.classList.add("invalid");
    }
    if (ageInput.value.trim() === "" || Number.isNaN(ageNum)) {
      errors.push("Age must be a number.");
      ageInput.classList.add("invalid");
    } else if (ageNum < 16 || ageNum > 99) {
      errors.push("Age must be between 16 and 99.");
      ageInput.classList.add("invalid");
    }
    if (!plans.includes(planSelect.value)) {
      errors.push("Please choose a membership plan.");
      planSelect.classList.add("invalid");
    }
    if (goalsVal.length < 10) {
      errors.push("Fitness goals must be at least 10 characters.");
      goalsInput.classList.add("invalid");
    }
    if (!timeVal) {
      errors.push("Preferred training window is required.");
      timeInput.classList.add("invalid");
    }
    if (!termsInput.checked) {
      errors.push("You must accept the terms and waiver.");
    }

    if (errors.length > 0) {
      renderMessages(messagesBox, errors, "error");
      return;
    }

    renderMessages(
      messagesBox,
      [`Welcome to Iron Peak Fitness, ${nameVal}! (${getPlanPrice(planSelect.value)})`],
      "success"
    );
    form.reset();
    if (planNote) {
      planNote.textContent = "";
    }
  });
}

// === Creativity Page Interactivity ===
const slides = [
  { src: "images/hero-gym.jpg", caption: "Main Barbell Floor" },
  { src: "images/trainer-maria.jpg", caption: "Strength Coaching Zone" },
  { src: "images/trainer-devon.jpg", caption: "Conditioning & Turf Area" }
];
let slideIndex = 0;

renderMessages(
      messagesBox,
      [`Welcome to Flow Gym, ${nameVal}! (${getPlanPrice(planVal)})`],
      "success"
    );

const slideImg = document.getElementById("slide-image");
const slideCaption = document.getElementById("slide-caption");
const prevBtn = document.getElementById("prev-slide");
const nextBtn = document.getElementById("next-slide");

function updateSlide(index) {
  if (!slideImg || !slideCaption) {
    return;
  }
  slideIndex = (index + slides.length) % slides.length;
  slideImg.src = slides[slideIndex].src;
  slideImg.alt = slides[slideIndex].caption;
  slideCaption.textContent = slides[slideIndex].caption;
}

if (prevBtn && nextBtn) {
  prevBtn.addEventListener("click", () => updateSlide(slideIndex - 1));
  nextBtn.addEventListener("click", () => updateSlide(slideIndex + 1));
}

const wodBtn = document.getElementById("wod-btn");
const wodOutput = document.getElementById("wod-output");
if (wodBtn && wodOutput) {
  wodBtn.addEventListener("click", () => {
    const pick = Math.floor(Math.random() * workouts.length);
    wodOutput.textContent = workouts[pick];
  });
}

const themeToggle = document.getElementById("theme-toggle");
if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
  });
}