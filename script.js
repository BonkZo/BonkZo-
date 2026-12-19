// ---------- Settings: change these ----------
const WHATSAPP_NUMBER = "910000000000"; // country code + number, no + or spaces

// ---------- Mobile menu ----------
const navToggle = document.getElementById("navToggle");
const mainNav = document.getElementById("mainNav");

navToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navToggle.textContent = isOpen ? "Close" : "Menu";
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.textContent = "Menu";
  });
});

// ---------- Rep counter ----------
const repCount = document.getElementById("repCount");
const repMessage = document.getElementById("repMessage");
const repAdd = document.getElementById("repAdd");
const repReset = document.getElementById("repReset");

let reps = 0;

function repText(n) {
  if (n === 0) return "Tap the button to start your set.";
  if (n < 5) return "Warming up. Keep going.";
  if (n < 10) return "Good pace. Stay controlled.";
  if (n < 15) return "Strong set. Almost there.";
  return "That is a full set. Come lift with us at BonkZo.";
}

repAdd.addEventListener("click", () => {
  reps += 1;
  repCount.textContent = reps;
  repMessage.textContent = repText(reps);
});

repReset.addEventListener("click", () => {
  reps = 0;
  repCount.textContent = reps;
  repMessage.textContent = repText(reps);
});

// ---------- Contact form: sends the message to WhatsApp ----------
const contactForm = document.getElementById("contactForm");
const formNote = document.getElementById("formNote");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = contactForm.name.value.trim();
  const goal = contactForm.goal.value;
  const extra = contactForm.message.value.trim();

  if (!name || !goal) {
    formNote.textContent = "Enter your name and choose a goal.";
    return;
  }

  let text = `Hi BonkZo Fitness, I am ${name}. My goal: ${goal}.`;
  if (extra) text += ` ${extra}`;

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  window.open(url, "_blank", "noopener");
  formNote.textContent = "Opening WhatsApp with your message.";
  contactForm.reset();
});

// ---------- Footer year ----------
document.getElementById("year").textContent = new Date().getFullYear();