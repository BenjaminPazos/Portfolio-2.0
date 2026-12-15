function alternarTema() {
    const html = document.documentElement;
    const icone = document.getElementById("iconeTema");

    if (html.getAttribute("data-bs-theme") === "dark") {
        html.setAttribute("data-bs-theme", "light");
        icone.className = "bi bi-moon-fill";
        
    } else {
        html.setAttribute("data-bs-theme", "dark");
        icone.className = "bi bi-sun-fill";
    }
}

