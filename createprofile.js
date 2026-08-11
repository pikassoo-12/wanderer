console.log("createprofile.js подключен");
document.addEventListener("DOMContentLoaded", () => {

    /* =========================
       ЭЛЕМЕНТЫ
    ========================= */

    const steps = document.querySelectorAll(".step");
    const stepContents = document.querySelectorAll(".step-content");

    const nextButtons = document.querySelectorAll("[data-next]");
    const prevButtons = document.querySelectorAll("[data-prev]");

    const travelerName = document.getElementById("travelerName");
    const travelerStatus = document.getElementById("travelerStatus");
    const travelerWorld = document.getElementById("travelerWorld");

    const avatarInput = document.getElementById("avatarInput");
    const removeAvatarButton =
    document.getElementById("removeAvatarButton");

    const profileTheme = document.getElementById("profileTheme");
    const accent = document.getElementById("accent");

    const aboutTraveler = document.getElementById("aboutTraveler");
    const travelerQuote = document.getElementById("travelerQuote");
    const travelerInterests = document.getElementById("travelerInterests");

    const frameOptions = document.querySelectorAll(".frame-option");

    const previewName = document.getElementById("previewName");
    const previewStatus = document.getElementById("previewStatus");
    const previewWorld = document.getElementById("previewWorld");

    const previewAvatar = document.getElementById("previewAvatar");
    const previewAvatarPlaceholder =
        document.getElementById("previewAvatarPlaceholder");

    const previewQuote = document.getElementById("previewQuote");
    const previewAbout = document.getElementById("previewAbout");

    const createProfileButton =
        document.getElementById("createProfileButton");


    let currentStep = 1;

    let avatarData = "";

    let selectedFrame = "simple";


    /* =========================
       ПЕРЕКЛЮЧЕНИЕ ШАГОВ
    ========================= */

    function showStep(stepNumber) {

        currentStep = Number(stepNumber);


        steps.forEach(step => {

            const number =
                Number(step.dataset.step);

            step.classList.toggle(
                "active",
                number === currentStep
            );

        });


        stepContents.forEach(content => {

            const number =
                Number(content.dataset.content);

            content.classList.toggle(
                "active",
                number === currentStep
            );

        });

    }


    steps.forEach(step => {

        step.addEventListener("click", () => {

            showStep(step.dataset.step);

        });

    });


    nextButtons.forEach(button => {

        button.addEventListener("click", () => {

            showStep(button.dataset.next);

        });

    });


    prevButtons.forEach(button => {

        button.addEventListener("click", () => {

            showStep(button.dataset.prev);

        });

    });


    /* =========================
       ИМЯ
    ========================= */

    travelerName.addEventListener("input", () => {

        const value =
            travelerName.value.trim();

        previewName.textContent =
            value || "Имя Путника";

    });


    /* =========================
       СТАТУС
    ========================= */

    travelerStatus.addEventListener("change", () => {

        previewStatus.textContent =
            travelerStatus.value;

    });


    /* =========================
       МИР
    ========================= */

    travelerWorld.addEventListener("change", () => {

        previewWorld.textContent =
            travelerWorld.value ||
            "Мир не выбран";

    });


    /* =========================
       АВАТАР
    ========================= */

    avatarInput.addEventListener("change", () => {

        const file = avatarInput.files[0];

        if (!file) return;


        if (!file.type.startsWith("image/")) {

            alert("Пожалуйста, выбери изображение.");

            avatarInput.value = "";

            return;

        }


        const maxSize =
            5 * 1024 * 1024;


        if (file.size > maxSize) {

            alert(
                "Изображение слишком большое. Максимальный размер — 5 МБ."
            );

            avatarInput.value = "";

            return;

        }


        const reader =
            new FileReader();


        reader.onload = event => {

            avatarData =
                event.target.result;

            previewAvatar.src =
                avatarData;

            previewAvatar.style.display =
                "block";

            previewAvatarPlaceholder.style.display =
                "none";

        };


        reader.readAsDataURL(file);

    });


    /* =========================
       РАМКА АВАТАРА
    ========================= */

    frameOptions.forEach(option => {

        option.addEventListener("click", () => {

            frameOptions.forEach(button => {

                button.classList.remove("active");

            });


            option.classList.add("active");

            selectedFrame =
                option.dataset.frame;


            applyFramePreview();

        });

    });


    function applyFramePreview() {

        const avatarRing =
            document.querySelector(
                ".preview-avatar-ring"
            );


        avatarRing.classList.remove(
            "frame-simple",
            "frame-glow",
            "frame-runes"
        );


        avatarRing.classList.add(
            `frame-${selectedFrame}`
        );

    }


    /* =========================
       ЦИТАТА
    ========================= */

    travelerQuote.addEventListener("input", () => {

        const value =
            travelerQuote.value.trim();

        previewQuote.textContent =
            value ||
            "Каждый Путник начинает свой путь...";

    });


    /* =========================
       ОПИСАНИЕ
    ========================= */

    aboutTraveler.addEventListener("input", () => {

        const value =
            aboutTraveler.value.trim();

        previewAbout.textContent =
            value ||
            "Здесь появится описание Путника.";

    });


    /* =========================
       СОЗДАНИЕ ПРОФИЛЯ
    ========================= */

    createProfileButton.addEventListener("click", () => {

    const name = travelerName.value.trim();

    if (!name) {

        alert("Сначала придумай имя Путника.");

        showStep(1);

        travelerName.focus();

        return;
    }


    const profileData = {

        name: name,

        status: travelerStatus.value,

        world: travelerWorld.value,

        avatar: avatarData,

        theme: profileTheme.value,

        accent: accent.value,

        frame: selectedFrame,

        about: aboutTraveler.value.trim(),

        quote: travelerQuote.value.trim(),

        interests: travelerInterests.value.trim(),

        createdAt: new Date().toISOString()

    };


    try {

        localStorage.setItem(
            "wandererProfile",
            JSON.stringify(profileData)
        );


        console.log(
            "Профиль сохранён:",
            profileData
        );


        const check =
            localStorage.getItem("wandererProfile");


        if (!check) {

            alert("Не удалось сохранить профиль.");

            return;
        }


        createProfileButton.textContent =
    savedProfile
        ? "✓ Изменения сохранены"
        : "✓ Страница создана";


        setTimeout(() => {

            window.location.href =
                "myworld.html";

        }, 1000);

    }

    catch (error) {

        console.error(
            "Ошибка сохранения профиля:",
            error
        );

        alert(
            "Ошибка при сохранении профиля."
        );

    }

});

    /* =========================
       ЗАГРУЗКА СОХРАНЁННОГО
       ПРОФИЛЯ
    ========================= */

    const savedProfile =
        localStorage.getItem(
            "wandererProfile"
        );

        /* =========================
   РЕЖИМ РЕДАКТИРОВАНИЯ
========================= */

if (savedProfile) {

    createProfileButton.textContent =
        "Сохранить изменения";

}

    if (savedProfile) {

        try {

            const profile =
                JSON.parse(savedProfile);


            travelerName.value =
                profile.name || "";

            travelerStatus.value =
                profile.status || "Новичок";

            travelerWorld.value =
                profile.world || "";

            profileTheme.value =
                profile.theme || "violet";

            accent.value =
                profile.accent || "purple";

            aboutTraveler.value =
                profile.about || "";

            travelerQuote.value =
                profile.quote || "";

            travelerInterests.value =
                profile.interests || "";

            selectedFrame =
                profile.frame || "simple";

            avatarData =
                profile.avatar || "";


            previewName.textContent =
                profile.name ||
                "Имя Путника";

            previewStatus.textContent =
                profile.status ||
                "Новичок";

            previewWorld.textContent =
                profile.world ||
                "Мир не выбран";

            previewQuote.textContent =
                profile.quote ||
                "Каждый Путник начинает свой путь...";

            previewAbout.textContent =
                profile.about ||
                "Здесь появится описание Путника.";


            frameOptions.forEach(option => {

                option.classList.toggle(
                    "active",
                    option.dataset.frame === selectedFrame
                );

            });


            applyFramePreview();


            if (avatarData) {

                previewAvatar.src =
                    avatarData;

                previewAvatar.style.display =
                    "block";

                previewAvatarPlaceholder.style.display =
                    "none";

            }

        }

        catch (error) {

            console.error(
                "Не удалось загрузить профиль:",
                error
            );

        }

    }


    showStep(1);

});

/* =========================
   УДАЛЕНИЕ АВАТАРА
========================= */

removeAvatarButton.addEventListener("click", () => {

    // Удаляем изображение из временных данных
    avatarData = "";

    // Очищаем input
    avatarInput.value = "";

    // Убираем картинку из предпросмотра
    previewAvatar.src = "";
    previewAvatar.style.display = "none";

    // Возвращаем стандартный значок
    previewAvatarPlaceholder.style.display = "block";

});