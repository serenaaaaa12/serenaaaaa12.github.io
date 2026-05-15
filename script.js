const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector("#nav-links");

navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  }
});

const recommendations = {
  coast: {
    title: "Best match: Albanian Riviera",
    text:
      "Start in Vlore, continue through Dhermi and Himare, then end with Ksamil and Butrint for beaches plus ancient ruins.",
  },
  history: {
    title: "Best match: Berat and Gjirokaster",
    text:
      "Spend two nights between Berat and Gjirokaster to see castle neighborhoods, Ottoman houses, museums, and stone streets.",
  },
  nature: {
    title: "Best match: Shkoder and Theth",
    text:
      "Begin at Lake Shkoder, continue into Theth, and plan short hikes to waterfalls, viewpoints, and the Blue Eye trail.",
  },
};

const styleButtons = document.querySelectorAll(".style-button");
const recommendation = document.querySelector("#recommendation");

styleButtons.forEach((button) => {
  button.addEventListener("click", () => {
    styleButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    const selected = recommendations[button.dataset.style];
    recommendation.innerHTML = `<h3>${selected.title}</h3><p>${selected.text}</p>`;
  });
});

const form = document.querySelector("#contact-form");
const formMessage = document.querySelector("#form-message");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const name = data.get("name");
  const month = data.get("month");
  const interest = data.get("interest");

  formMessage.textContent = `Thanks, ${name}. Your ${month} route focused on ${interest.toLowerCase()} is ready for review.`;
  form.reset();
});
