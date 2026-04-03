// console.log("Dashboard loaded");
// function selectCard(card){

// const cards = document.querySelectorAll(".card")

// cards.forEach(c=>{
// c.classList.remove("active")
// })

// card.classList.add("active")

// }
// const lightBtn = document.getElementById("lightBtn")
// const darkBtn = document.getElementById("darkBtn")

// lightBtn.onclick = () => {
// document.body.classList.remove("dark-theme")
// localStorage.setItem("theme","light")
//     updateThemeButtons("light")
// }

// darkBtn.onclick = () => {
//     document.body.classList.add("dark-theme")
//     localStorage.setItem("theme","dark")
//     updateThemeButtons("dark")
// }

// function updateThemeButtons(theme) {
//     if (theme === "dark") {
//         darkBtn.classList.add("active")
//         lightBtn.classList.remove("active")
//     } else {
//         lightBtn.classList.add("active")
//         darkBtn.classList.remove("active")
//     }
// }

// window.onload = () => {
//     const theme = localStorage.getItem("theme") || "light"

//     if(theme === "dark"){
//         document.body.classList.add("dark-theme")
//     } else {
//         document.body.classList.remove("dark-theme")
//     }

//     updateThemeButtons(theme)
// }

// document.addEventListener("DOMContentLoaded", function () {

//     const modal = document.getElementById("campaignModal");
//     const openBtn = document.getElementById("openModal");
//     const closeBtn = document.getElementById("closeModal");
//     const closeBtn2 = document.getElementById("closeModalBtn");

//     openBtn.addEventListener("click", function () {
//         modal.classList.add("active");
//     });

//     closeBtn.addEventListener("click", function () {
//         modal.classList.remove("active");
//     });

//     closeBtn2.addEventListener("click", function () {
//         modal.classList.remove("active");
//     });

// });

// const advancedWorkflow = document.getElementById("advancedWorkflow");

// advancedWorkflow.onclick = () => {
//     window.location.href = "advance-campaign.html";
// };
// const advancedCard = document.getElementById("advancedWorkflow");
// const standardCard = document.getElementById("standardWorkflow");

// const advancedIcon = advancedCard.querySelector(".radio-icon");
// const standardIcon = standardCard.querySelector(".radio-icon");

// const nextBtn = document.getElementById("nextBtn");

// let selectedWorkflow = "advanced"; // default


// // select advanced
// advancedCard.onclick = () => {

//     advancedCard.classList.add("active");
//     standardCard.classList.remove("active");

//     advancedIcon.src = "Checked.svg";
//     standardIcon.src = "Unchecked.svg";

//     selectedWorkflow = "advanced";
// };


// // select standard
// standardCard.onclick = () => {

//     standardCard.classList.add("active");
//     advancedCard.classList.remove("active");

//     standardIcon.src = "Checked.svg";
//     advancedIcon.src = "Unchecked.svg";

//     selectedWorkflow = "standard";
// };


// // next button
// nextBtn.onclick = () => {

//     if(selectedWorkflow === "advanced"){
//         window.location.href = "advance-campaign.html";
//     }

// };


// document.addEventListener("DOMContentLoaded", () => {

//     const sidebar = document.getElementById("sidebar");
//     const toggleBtn = document.getElementById("sidebarToggle");

//     if (sidebar && toggleBtn) {
//         toggleBtn.addEventListener("click", () => {
//             sidebar.classList.toggle("collapsed");
//         });
//     }

// });


console.log("Dashboard loaded");

/* THEME TOGGLE */

const lightBtn = document.getElementById("lightBtn");
const darkBtn = document.getElementById("darkBtn");

if(lightBtn && darkBtn){

lightBtn.onclick = () => {
    document.body.classList.remove("dark-theme");
    localStorage.setItem("theme","light");
    updateThemeButtons("light");
}

darkBtn.onclick = () => {
    document.body.classList.add("dark-theme");
    localStorage.setItem("theme","dark");
    updateThemeButtons("dark");
}

function updateThemeButtons(theme) {
    if (theme === "dark") {
        darkBtn.classList.add("active");
        lightBtn.classList.remove("active");
    } else {
        lightBtn.classList.add("active");
        darkBtn.classList.remove("active");
    }
}

window.onload = () => {
    const theme = localStorage.getItem("theme") || "light";

    if(theme === "dark"){
        document.body.classList.add("dark-theme");
    } else {
        document.body.classList.remove("dark-theme");
    }

    updateThemeButtons(theme);
}

}


/* MODAL */

document.addEventListener("DOMContentLoaded", function () {

    const modal = document.getElementById("campaignModal");
    const openBtn = document.getElementById("openModal");
    const closeBtn = document.getElementById("closeModal");
    const closeBtn2 = document.getElementById("closeModalBtn");

    if(openBtn && modal){
        openBtn.onclick = () => modal.classList.add("active");
    }

    if(closeBtn && modal){
        closeBtn.onclick = () => modal.classList.remove("active");
    }

    if(closeBtn2 && modal){
        closeBtn2.onclick = () => modal.classList.remove("active");
    }

});


/* WORKFLOW SELECT */

const advancedCard = document.getElementById("advancedWorkflow");
const standardCard = document.getElementById("standardWorkflow");
const nextBtn = document.getElementById("nextBtn");

if(advancedCard && standardCard){

const advancedIcon = advancedCard.querySelector(".radio-icon");
const standardIcon = standardCard.querySelector(".radio-icon");

let selectedWorkflow = "advanced";

advancedCard.onclick = () => {

    advancedCard.classList.add("active");
    standardCard.classList.remove("active");

    if(advancedIcon) advancedIcon.src = "Checked.svg";
    if(standardIcon) standardIcon.src = "Unchecked.svg";

    selectedWorkflow = "advanced";
};

standardCard.onclick = () => {

    standardCard.classList.add("active");
    advancedCard.classList.remove("active");

    if(standardIcon) standardIcon.src = "Checked.svg";
    if(advancedIcon) advancedIcon.src = "Unchecked.svg";

    selectedWorkflow = "standard";
};

if(nextBtn){
nextBtn.onclick = () => {

    if(selectedWorkflow === "advanced"){
        window.location.href = "advance-campaign.html";
    }

};
}

}


/* SIDEBAR COLLAPSE */

document.addEventListener("DOMContentLoaded", () => {

    const sidebar = document.getElementById("sidebar");
    const toggleBtn = document.getElementById("sidebarToggle");

    if (sidebar && toggleBtn) {
        toggleBtn.addEventListener("click", () => {
            sidebar.classList.toggle("collapsed");
        });
    }

});

