document.addEventListener("DOMContentLoaded", () => {

    const transition = document.querySelector(".page-transition");

    document.querySelectorAll("a[href]").forEach(link => {

        // Пропускаем внешние ссылки
        if (
            link.href.startsWith("http") &&
            !link.href.startsWith(window.location.origin)
        ) {
            return;
        }

        link.addEventListener("click", (e) => {

            const href = link.getAttribute("href");

            if (!href || href.startsWith("#")) return;

            e.preventDefault();

            transition.classList.add("active");

            setTimeout(() => {

                window.location.href = href;

            }, 700);

        });

    });

});