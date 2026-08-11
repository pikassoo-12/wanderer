document.addEventListener("DOMContentLoaded", () => {

    const savedProfile =
        localStorage.getItem("wandererProfile");


    if (!savedProfile) {

        window.location.href =
            "createprofile.html";

        return;
    }


    try {

        const profile =
            JSON.parse(savedProfile);


        const profileName =
            document.getElementById("profileName");

        const profileStatus =
            document.getElementById("profileStatus");

        const profileQuote =
            document.getElementById("profileQuote");

        const profileWorld =
            document.getElementById("profileWorld");

        const profileAbout =
            document.getElementById("profileAbout");

        const profileAvatar =
            document.getElementById("profileAvatar");

        const profileAvatarPlaceholder =
            document.getElementById(
                "profileAvatarPlaceholder"
            );

        const topProfileAvatar =
            document.getElementById(
                "topProfileAvatar"
            );

        const topProfilePlaceholder =
            document.getElementById(
                "topProfilePlaceholder"
            );

        const sideStatus =
            document.getElementById("sideStatus");

        const sideWorld =
            document.getElementById("sideWorld");


        profileName.textContent =
            profile.name || "Имя Путника";


        profileStatus.textContent =
            profile.status || "Новичок";


        profileQuote.textContent =
            profile.quote ||
            "Каждый Путник начинает свой путь...";


        profileWorld.textContent =
            profile.world
                ? `Мир: ${profile.world}`
                : "Мир не выбран";


        profileAbout.textContent =
            profile.about ||
            "Путник ещё ничего о себе не рассказал.";


        sideStatus.textContent =
            profile.status || "Новичок";


        sideWorld.textContent =
            profile.world || "Не выбран";


        if (profile.avatar) {

            profileAvatar.src =
                profile.avatar;

            profileAvatar.style.display =
                "block";

            profileAvatarPlaceholder.style.display =
                "none";


            topProfileAvatar.src =
                profile.avatar;

            topProfileAvatar.style.display =
                "block";

            topProfilePlaceholder.style.display =
                "none";

        }


    }

    catch (error) {

        console.error(
            "Ошибка загрузки профиля:",
            error
        );

    }


    /* ВКЛАДКИ */

    const tabs =
        document.querySelectorAll(".profile-tab");

    const contents =
        document.querySelectorAll(".tab-content");


    tabs.forEach(tab => {

        tab.addEventListener("click", () => {

            const selected =
                tab.dataset.tab;


            tabs.forEach(button => {

                button.classList.remove("active");

            });


            contents.forEach(content => {

                content.classList.remove("active");

            });


            tab.classList.add("active");


            const target =
                document.querySelector(
                    `[data-content="${selected}"]`
                );


            if (target) {

                target.classList.add("active");

            }

        });

    });

});