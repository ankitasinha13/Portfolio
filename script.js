alert("Welcome to my Portfolio")

function resumeClicked() {
    alert("Resume downloaded!");
}

function toggleTheme() {
    document.body.classList.toggle("light");
}

const links = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
    let fromTop = window.scrollY;

    links.forEach(link => {
        let section = document.querySelector(link.getAttribute("href"));

        if (
            section.offsetTop <= fromTop + 50 &&
            section.offsetTop + section.offsetHeight > fromTop + 50
        ) {
            link.classList.add("active");
        } else {
            link.classList.remove("active");
        }
    });
});
