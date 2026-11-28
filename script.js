const languageBtn = document.getElementById("language-btn");
const themeBtn = document.getElementById("theme-btn");
const emailButton = document.getElementById("email-copy");
const copyMessage = document.getElementById("copy-message");

let currentLanguage = "ar";

// Language switching
languageBtn.addEventListener("click", function () {
    currentLanguage = currentLanguage === "ar" ? "en" : "ar";

    document.querySelectorAll("[data-en][data-ar]").forEach(function (element) {
        element.textContent = element.dataset[currentLanguage];
    });

    document.documentElement.lang = currentLanguage;
    document.documentElement.dir = currentLanguage === "ar" ? "rtl" : "ltr";

    languageBtn.textContent = currentLanguage === "ar" ? "EN" : "AR";
});

// Dark and light mode
themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("light");

    const isLight = document.body.classList.contains("light");

    themeBtn.textContent = isLight ? "☾" : "☀";
});

// Copy email
emailButton.addEventListener("click", async function () {
    const email = "mushaeil63@gmail.com";

    try {
        await navigator.clipboard.writeText(email);
    } catch (error) {
        const textArea = document.createElement("textarea");
        textArea.value = email;
        textArea.style.position = "fixed";
        textArea.style.opacity = "0";

        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand("copy");
        textArea.remove();
    }

    copyMessage.textContent =
        currentLanguage === "ar"
        ? "تم نسخ الإيميل بنجاح ✓"
        : "Email copied successfully ✓";

    copyMessage.classList.add("show");

    setTimeout(function () {
        copyMessage.classList.remove("show");
    }, 2500);
});
// Projects Filtering

const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {

        const selectedFilter = button.dataset.filter;

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        projectCards.forEach(card => {
            const categories = card.dataset.category.split(" ");

            if (
                selectedFilter === "all" ||
                categories.includes(selectedFilter)
            ) {
                card.classList.remove("hidden");
            } else {
                card.classList.add("hidden");
            }
        });

    });
});
/* Custom Cursor */

const cursor = document.querySelector(".custom-cursor");

if (cursor && window.matchMedia("(pointer: fine)").matches) {
    document.addEventListener("mousemove", (e) => {
        cursor.style.left = e.clientX + "px";
        cursor.style.top = e.clientY + "px";
    });

    document.querySelectorAll("a, button").forEach(element => {
        element.addEventListener("mouseenter", () => {
            cursor.classList.add("hover");
        });

        element.addEventListener("mouseleave", () => {
            cursor.classList.remove("hover");
        });
    });
}
// Hidden Surprise

const surpriseBtn = document.getElementById("surprise-btn");
const surpriseMessage = document.getElementById("surprise-message");
const closeSurprise = document.getElementById("close-surprise");

if (surpriseBtn && surpriseMessage && closeSurprise) {
    surpriseBtn.addEventListener("click", () => {
        surpriseMessage.classList.toggle("show");
    });

    closeSurprise.addEventListener("click", () => {
        surpriseMessage.classList.remove("show");
    });
}