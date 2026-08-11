document.addEventListener("DOMContentLoaded", () => {

    const savedProfile =
        localStorage.getItem("wandererProfile");


    const noProfileState =
        document.getElementById("noProfileState");

    const profileState =
        document.getElementById("profileState");


    /* =========================
       ПРОФИЛЯ НЕТ
    ========================= */

    if (!savedProfile) {

        if (noProfileState) {
            noProfileState.style.display = "flex";
        }

        if (profileState) {
            profileState.style.display = "none";
        }

        return;
    }


    /* =========================
       ПРОФИЛЬ ЕСТЬ
    ========================= */

    try {

        const profile =
            JSON.parse(savedProfile);


        /* Скрываем пустое состояние */

        if (noProfileState) {
            noProfileState.style.display = "none";
        }


        /* Показываем профиль */

        if (profileState) {
            profileState.style.display = "flex";
        }


        /* =========================
           ДАННЫЕ ПРОФИЛЯ
        ========================= */

        const name =
            document.getElementById("worldProfileName");

        const status =
            document.getElementById("worldProfileStatus");

        const world =
            document.getElementById("worldProfileWorld");

        const about =
            document.getElementById("worldProfileAbout");


        if (name) {

            name.textContent =
                profile.name ||
                "Имя Путника";

        }


        if (status) {

            status.textContent =
                profile.status ||
                "Новичок";

        }


        if (world) {

            world.textContent =
                profile.world
                    ? `Мир: ${profile.world}`
                    : "Мир не выбран";

        }


        if (about) {

            about.textContent =
                profile.about ||
                "Путник ещё ничего о себе не рассказал.";

        }


        /* =========================
           АВАТАР В ПРОФИЛЕ
        ========================= */

        const avatar =
            document.getElementById("worldProfileAvatar");

        const placeholder =
            document.getElementById(
                "worldProfilePlaceholder"
            );


        if (avatar && placeholder) {

            if (profile.avatar) {

                avatar.src =
                    profile.avatar;

                avatar.style.display =
                    "block";

                placeholder.style.display =
                    "none";

            }

            else {

                avatar.removeAttribute("src");

                avatar.style.display =
                    "none";

                placeholder.style.display =
                    "flex";

            }

        }


        /* =========================
           АВАТАР СВЕРХУ СПРАВА
        ========================= */

        const topAvatar =
            document.getElementById(
                "topProfileAvatar"
            );

        const topPlaceholder =
            document.getElementById(
                "topProfilePlaceholder"
            );


        if (topAvatar && topPlaceholder) {

            if (profile.avatar) {

                topAvatar.src =
                    profile.avatar;

                topAvatar.style.display =
                    "block";

                topPlaceholder.style.display =
                    "none";

            }

            else {

                topAvatar.removeAttribute("src");

                topAvatar.style.display =
                    "none";

                topPlaceholder.style.display =
                    "flex";

            }

        }

    }

    catch (error) {

        console.error(
            "Не удалось загрузить профиль:",
            error
        );


        if (noProfileState) {
            noProfileState.style.display = "flex";
        }

        if (profileState) {
            profileState.style.display = "none";
        }

    }

});