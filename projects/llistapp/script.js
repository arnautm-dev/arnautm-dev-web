const slides = Array.from(document.querySelectorAll(".slide"));
const indicators = Array.from(document.querySelectorAll("#indicators button"));
const titles = [
    ["Les teves llistes, sempre a mà.", "Organitza les compres en diferents llistes i accedeix-hi quan les necessitis."],
    ["Cada producte, al seu lloc.", "Consulta els productes pendents i marca els que ja has posat al cistell."],
    ["Troba el que busques.", "La cerca global t'ajuda a localitzar productes de totes les teves llistes."],
    ["Configura-ho al teu gust.", "Personalitza les preferències i gestiona el teu compte des d'un mateix espai."]
];
let currentSlide = 0;

function showSlide(index) {
    currentSlide = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => slide.classList.toggle("active", i === currentSlide));
    indicators.forEach((button, i) => button.classList.toggle("active", i === currentSlide));
    document.getElementById("captionIndex").textContent = String(currentSlide + 1).padStart(2, "0");
    document.getElementById("captionTitle").textContent = titles[currentSlide][0];
    document.getElementById("captionText").textContent = titles[currentSlide][1];
    document.getElementById("slideCount").textContent = `${String(currentSlide + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
}

document.getElementById("prevSlide").addEventListener("click", () => showSlide(currentSlide - 1));
document.getElementById("nextSlide").addEventListener("click", () => showSlide(currentSlide + 1));
indicators.forEach((button, i) => button.addEventListener("click", () => showSlide(i)));

document.getElementById("verticalCarousel").addEventListener("wheel", (event) => {
    if (Math.abs(event.deltaY) > 10) {
        event.preventDefault();
        showSlide(currentSlide + (event.deltaY > 0 ? 1 : -1));
    }
}, { passive: false });

document.getElementById("verticalCarousel").addEventListener("keydown", (event) => {
    if (event.key === "ArrowDown") showSlide(currentSlide + 1);
    if (event.key === "ArrowUp") showSlide(currentSlide - 1);
});

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();
