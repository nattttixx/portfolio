
const snowContainer = document.getElementById("snow");

function createSnowflake() {
  const snowflake = document.createElement("span");

  snowflake.classList.add("snowflake");
  snowflake.innerHTML = "❄";

  snowflake.style.left = Math.random() * 100 + "vw";
  snowflake.style.fontSize = (Math.random() * 12 + 8) + "px";
  snowflake.style.opacity = Math.random() * 0.6 + 0.2;
  snowflake.style.animationDuration = (Math.random() * 7 + 6) + "s";

  snowContainer.appendChild(snowflake);

  setTimeout(() => {
    snowflake.remove();
  }, 14000);
}

// Create continuous snowfall
setInterval(createSnowflake, 250);

// Smooth navigation
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", function(e) {
    const target = document.querySelector(this.getAttribute("href"));

    if (target) {
      e.preventDefault();
      target.scrollIntoView({
        behavior: "smooth"
      });
    }
  });
});
