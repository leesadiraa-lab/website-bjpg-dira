
//greeting

const greeting = document.getElementById("greeting");

const currentHour = new Date().getHours();


if (currentHour >= 5 && currentHour < 12) {

    greeting.textContent = "おはようございます";

} else if (currentHour >= 12 && currentHour < 18) {

    greeting.textContent = "こんにちは";

} else {

    greeting.textContent = "こんばんは";

}



//tombol 

const viewFamilyButton =
    document.getElementById("viewFamilyButton");

const familySection =
    document.getElementById("familySection");


viewFamilyButton.addEventListener("click", function () {

    familySection.scrollIntoView({
        behavior: "smooth"
    });

});



//mode

const themeButton =
    document.getElementById("themeButton");


themeButton.addEventListener("click", function () {

    document.body.classList.toggle("dark");


    if (document.body.classList.contains("dark")) {

        themeButton.textContent = "☀️";

    } else {

        themeButton.textContent = "🌙";

    }

});



//modal

const familyModal =
    document.getElementById("familyModal");

const closeModal =
    document.getElementById("closeModal");

const modalIcon =
    document.getElementById("modalIcon");

const modalName =
    document.getElementById("modalName");

const modalRelation =
    document.getElementById("modalRelation");

const modalDescription =
    document.getElementById("modalDescription");



const familyCards =
    document.querySelectorAll(
        ".person-card, .parent, .child-card"
    );



familyCards.forEach(function (card) {

    card.addEventListener("click", function () {

        const name =
            card.dataset.name;

        const relation =
            card.dataset.relation;


        const iconElement =
            card.querySelector(
                ".person-icon, .child-icon"
            );


        if (iconElement) {

            modalIcon.textContent =
                iconElement.textContent.trim();

        } else {

            modalIcon.textContent = "👤";

        }


        modalName.textContent =
            name;

        modalRelation.textContent =
            relation;

        modalDescription.textContent =
            "かぞくのたいせつないちいんです。";


        familyModal.classList.add("active");

    });

});



//tutup modal

closeModal.addEventListener("click", function () {

    familyModal.classList.remove("active");

});



//luar modal

familyModal.addEventListener("click", function (event) {

    if (event.target === familyModal) {

        familyModal.classList.remove("active");

    }

});



//tombol esc

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        familyModal.classList.remove("active");

    }

});



//tahun otomatis

const currentYear =
    document.getElementById("currentYear");


currentYear.textContent =
    new Date().getFullYear();

