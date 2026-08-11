const button = document.getElementById("startButton");

button.addEventListener("click", () => {

    document.body.classList.add("portal");

    button.disabled = true;

    setTimeout(() => {
        window.location.href = "menu.html";
    }, 1800);

});

