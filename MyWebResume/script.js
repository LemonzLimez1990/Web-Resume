
// =========================
// DARK MODE
// =========================

const portfolio = document.getElementById("portfolio");
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {

    portfolio.classList.toggle("dark");

    if (portfolio.classList.contains("dark")) {
        themeBtn.textContent = "☀ Light";
    } else {
        themeBtn.textContent = "☾ Theme";
    }

});


// =========================
// FAMILY BACKGROUND
// =========================

const familyBtn = document.getElementById("familyBtn");
const familyContent = document.getElementById("familyContent");

familyBtn.addEventListener("click", function () {

    familyContent.classList.toggle("show");

    if (familyContent.classList.contains("show")) {
        familyBtn.textContent = "− Hide Family Background";
    } else {
        familyBtn.textContent = "＋ View Family Background";
    }

});


// =========================
// SKILL FILTERS
// =========================

const filters = document.querySelectorAll(".filter");
const skills = document.querySelectorAll(".skill");

filters.forEach(function (button) {

    button.addEventListener("click", function () {

        // Remove active state from other buttons
        filters.forEach(function (filter) {
            filter.classList.remove("active");
        });

        // Activate selected button
        button.classList.add("active");

        const selectedFilter = button.dataset.filter;

        // Show matching skills
        skills.forEach(function (skill) {

            if (
                selectedFilter === "all" ||
                skill.dataset.kind === selectedFilter
            ) {
                skill.classList.remove("hidden");
            } else {
                skill.classList.add("hidden");
            }

        });

    });

});


// =========================
// COPY EMAIL
// =========================

const copyEmail = document.getElementById("copyEmail");
const copyMessage = document.getElementById("copyMessage");

copyEmail.addEventListener("click", async function () {

    const email = "lemonade754@gmail.com";

    try {

        await navigator.clipboard.writeText(email);

        copyMessage.textContent = "Email copied!";

    } catch (error) {

        copyMessage.textContent = email;

    }

});
