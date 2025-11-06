const textInput = document.getElementById("textInput");
const btn = document.getElementById("btn");

textInput.addEventListener("input", () => {
    btn.textContent = textInput.value ? textInput.value : "Button";
});

const img1 = document.querySelector("#img1");
img1.src = "./assets/porsche911.jpg";

const link = document.querySelector("#link");
const img2 = document.querySelector("#img2");

link.href = "https://www.youtube.com/";

img2.src = "./assets/porschetaycan.jpg";
img2.alt = "porsche taycan";

const list = document.querySelectorAll("#list li");

list[0].textContent = "Hello World";
