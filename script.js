const btn = document.getElementById("surprise-btn"); //finds the button in HTML
const surprise = document.getElementById("surprise"); //finds the surprise div in HTML

btn.addEventListener("click", () => { //tells the button that when it is clicked, do the code inside
    surprise.classList.toggle("hidden"); //adds/removes the hidden class from surprise div
});