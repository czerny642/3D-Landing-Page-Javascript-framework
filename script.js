// script.js (versi diperbaiki — tidak membuat tombol baru)

const boxes = document.querySelectorAll(".box");
const heading = document.querySelector(".heading span");
const btn = document.querySelector(".btn");

const colors = [
  "#efd81d", //JS
  "#61dbfb", //React
  "#41b883", //Vue
  "#b52e31", //Angular
  "#43853d", //Node
  "#cf649a", //Sass
  "#e04e39", //Ember
];

const techs = ["JS", "React", "Vue", "Angular", "Node", "Sass", "Ember"];

let current = 1;

// Map: nama teknologi → URL dokumentasi resmi
const documentationLinks = {
  JS: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
  React: "https://react.dev",
  Vue: "https://vuejs.org",
  Angular: "https://angular.io",
  Node: "https://nodejs.org/en/docs",
  Sass: "https://sass-lang.com/documentation",
  Ember: "https://guides.emberjs.com",
};

// Fungsi untuk memperbarui tampilan sesuai teknologi saat ini
const textStyle = () => {
  heading.style.color = colors[current - 1];
  heading.textContent = techs[current - 1];
  btn.style.backgroundColor = colors[current - 1];
  btn.firstElementChild.textContent = techs[current - 1];
};

// Fungsi untuk membuka dokumentasi
function openDocumentation(techName) {
  const url = documentationLinks[techName];

  if (url) {
    window.open(url, "_blank");
  } else {
    alert(`Dokumentasi untuk ${techName} belum tersedia.`);
  }
}

// Animasi otomatis
let interval = setInterval(() => {
  boxes.forEach((box) => {
    if (current > boxes.length) current = 1;

    if (box.classList[1].split("-")[1] * 1 === current) {
      box.classList.add("active");
    } else {
      box.classList.remove("active");
    }
  });
  textStyle();
  current++;
}, 5000);

// Event klik pada kotak
boxes.forEach((box) => {
  box.addEventListener("click", () => {
    boxes.forEach((cube) => cube.classList.remove("active"));
    box.classList.add("active");
    current = box.classList[1].split("-")[1] * 1;
    textStyle();
    clearInterval(interval);
  });
});

// ✅ Tambahkan event listener ke semua tombol teknologi yang sudah ada di HTML
document.querySelectorAll(".btn").forEach((button) => {
  button.addEventListener("click", () => {
    const techName = button.textContent.trim();
    openDocumentation(techName);
  });
});
