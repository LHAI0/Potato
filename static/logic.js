function toggleText(element) {
    const hiddenText = element.nextElementSibling;
    hiddenText.classList.toggle("show");

    if (hiddenText.classList.contains("show")) {
        element.textContent = "Visa mindre";
    } else {
        element.textContent = "Beskrivning här...";
    }
}

(function () {
    const hero = document.querySelector(".hero");
    if (!hero) return;

    const heroImages = [
        "../static/images/p1.jpg",
        "../static/images/p2.jpg",
        "../static/images/p3.jpg"
    ];

    let currentImage = 0;
    let intervalId;
    let timeoutId;

    function startSlideshow() {
        if (intervalId) clearInterval(intervalId);
        if (timeoutId) clearTimeout(timeoutId);

        intervalId = setInterval(() => {
            hero.style.opacity = "0";

            timeoutId = setTimeout(() => {
                currentImage = (currentImage + 1) % heroImages.length;
                hero.style.backgroundImage = `url('${heroImages[currentImage]}')`;
                hero.style.opacity = "1";
            }, 1000);
        }, 5000);
    }

    startSlideshow();

    window.addEventListener("pageshow", (e) => {
        if (e.persisted) {
            hero.style.transition = "none";
            hero.style.opacity = "1";
            hero.style.backgroundImage = `url('${heroImages[currentImage]}')`;
            hero.offsetHeight;
            hero.style.transition = "";
            startSlideshow();
        }
    });
})();

(function () {
    const buttons = document.querySelectorAll(".filters button");
    const cards = document.querySelectorAll(".card");
    if (!buttons.length) return;

    buttons.forEach(button => {
        button.addEventListener("click", () => {
            buttons.forEach(btn => btn.classList.remove("active"));
            button.classList.add("active");

            const type = button.dataset.filter;

            cards.forEach(card => {
                if (type === "all" || card.dataset.type === type) {
                    card.style.display = "block";
                } else {
                    card.style.display = "none";
                }
            });
        });
    });
})();
