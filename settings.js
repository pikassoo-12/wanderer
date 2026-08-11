document.addEventListener("DOMContentLoaded", () => {

    // Все переключатели
    const switches = document.querySelectorAll(
        '.switch input[type="checkbox"]'
    );

    // Все выпадающие списки
    const selects = document.querySelectorAll(
        '.setting-row select'
    );


    /* =========================
       ЗАГРУЗКА ПЕРЕКЛЮЧАТЕЛЕЙ
    ========================= */

    switches.forEach((input, index) => {

        const key = `wanderer-switch-${index}`;

        const savedValue = localStorage.getItem(key);

        if (savedValue !== null) {

            input.checked = savedValue === "true";

        }

    });


    /* =========================
       ЗАГРУЗКА SELECT
    ========================= */

    selects.forEach((select, index) => {

        const key = `wanderer-select-${index}`;

        const savedValue = localStorage.getItem(key);

        if (savedValue !== null) {

            select.value = savedValue;

        }

    });


    /* =========================
       КНОПКИ СОХРАНЕНИЯ
    ========================= */

    const saveButtons =
        document.querySelectorAll(".save-button");


    saveButtons.forEach(button => {

        if (button.disabled) return;


        button.addEventListener("click", () => {


            /* Сохраняем переключатели */

            switches.forEach((input, index) => {

                const key =
                    `wanderer-switch-${index}`;

                localStorage.setItem(
                    key,
                    input.checked
                );

            });


            /* Сохраняем списки */

            selects.forEach((select, index) => {

                const key =
                    `wanderer-select-${index}`;

                localStorage.setItem(
                    key,
                    select.value
                );

            });


            /* Меняем текст кнопки */

            const oldText =
                button.textContent;


            button.textContent =
                "✓ Сохранено";


            button.classList.add(
                "saved"
            );


            setTimeout(() => {

                button.textContent =
                    oldText;

                button.classList.remove(
                    "saved"
                );

            }, 1600);

        });

    });

});