// Aktuální rok v patičce
console.log("Vítejte v restauraci U Starého Mlýna!");

// Plynulé přechody na jednotlivé sekce
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", function(event) {
    const target = document.querySelector(this.getAttribute("href"));

    if (target) {
      event.preventDefault();
      target.scrollIntoView({
        behavior: "smooth"
      });
    }
  });
});
