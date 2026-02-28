// Typing Effect
const text = "Welcome to Portfolio Mercillie Tannoka";
let index = 0;

function typeEffect(){
if(index < text.length){
document.querySelector(".typing-text")
.innerHTML += text.charAt(index);
index++;
setTimeout(typeEffect,80);
}
}
typeEffect();

// DARK MODE TOGGLE
const toggleBtn = document.getElementById("darkModeToggle");

toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        toggleBtn.textContent = "☀️";
    } else {
        toggleBtn.textContent = "🌙";
    }
});