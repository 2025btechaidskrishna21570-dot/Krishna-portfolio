const cursorGlow = document.getElementById("cursorGlow");

// 3D Hero Parallax + Cursor Glow
document.addEventListener("mousemove", (e) => {
  if (cursorGlow) {
    cursorGlow.style.left = `${e.clientX}px`;
    cursorGlow.style.top = `${e.clientY}px`;
  }

  const layers = document.querySelectorAll("[data-depth]");
  const x = (e.clientX / window.innerWidth - 0.5) * 40;
  const y = (e.clientY / window.innerHeight - 0.5) * 40;

  layers.forEach((layer) => {
    const depth = parseFloat(layer.getAttribute("data-depth")) || 0;
    const moveX = x * depth * 12;
    const moveY = y * depth * 12;
    layer.style.transform = `translateX(calc(-50% + ${moveX}px)) translateY(${moveY}px)`;
  });
});

document.addEventListener("mouseleave", () => {
  document.querySelectorAll("[data-depth]").forEach((layer) => {
    layer.style.transform = "translateX(-50%) translateY(0px)";
  });
});

// 3D Interactive Tilt Effect for Cards
document.querySelectorAll(".tilt-card").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -6;
    const rotateY = ((x - centerX) / centerX) * 6;

    card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)";
  });
});