document.addEventListener("DOMContentLoaded", () => {

    const profileButton =
        document.getElementById("globalProfileButton");

    const profileAvatar =
        document.getElementById("globalProfileAvatar");

    const profilePlaceholder =
        document.getElementById("globalProfilePlaceholder");


    if (!profileButton) {
        return;
    }


    const savedProfile =
        localStorage.getItem("wandererProfile");


    /* =========================
       ПРОФИЛЯ НЕТ
    ========================= */

    if (!savedProfile) {

        profileButton.href =
            "createprofile.html";

        if (profileAvatar) {
            profileAvatar.style.display = "none";
        }

        if (profilePlaceholder) {
            profilePlaceholder.style.display = "flex";
        }

        return;
    }


    /* =========================
       ПРОФИЛЬ ЕСТЬ
    ========================= */

    try {

        const profile =
            JSON.parse(savedProfile);


        profileButton.href =
            "profile.html";


        /* Аватар есть */

        if (
            profile.avatar &&
            profileAvatar &&
            profilePlaceholder
        ) {

            profileAvatar.src =
                profile.avatar;

            profileAvatar.style.display =
                "block";

            profilePlaceholder.style.display =
                "none";

        }


        /* Аватара нет */

        else {

            if (profileAvatar) {

                profileAvatar.removeAttribute("src");

                profileAvatar.style.display =
                    "none";

            }


            if (profilePlaceholder) {

                profilePlaceholder.style.display =
                    "flex";

            }

        }

    }

    catch (error) {

        console.error(
            "Ошибка загрузки профиля:",
            error
        );


        profileButton.href =
            "createprofile.html";

    }

});