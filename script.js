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
// Welcome Screen

(function () {
    const welcomeScreen = document.getElementById("welcome-screen");

    if (!welcomeScreen) return;

    setTimeout(() => {
        welcomeScreen.classList.add("hide");

        setTimeout(() => {
            welcomeScreen.remove();
        }, 850);

    }, 2500);
})();
/* Knowledge Map */

const topicInput = document.getElementById("knowledge-topic");
const createMapButton = document.getElementById("create-map");
const mapContent = document.getElementById("knowledge-map-content");
const knowledgeDetails = document.getElementById("knowledge-details");

const knowledgeTopics = {
    "الذكاء الاصطناعي": [
        {
            title: "التعريف",
            details: "الذكاء الاصطناعي هو مجال يهتم ببناء أنظمة تستطيع تنفيذ مهام تتطلب عادةً قدرات بشرية."
        },
        {
            title: "الأنواع",
            details: "من أنواعه الذكاء الاصطناعي الضيق والذكاء الاصطناعي العام."
        },
        {
            title: "الاستخدامات",
            details: "يستخدم في التعليم والطب والترجمة وتحليل البيانات."
        },
        {
            title: "المميزات",
            details: "يساعد على تحليل المعلومات وتسريع بعض المهام وتقديم حلول ذكية."
        },
        {
            title: "التحديات",
            details: "من تحدياته الخصوصية والتحيز ودقة النتائج."
        }
    ],

    "البرمجة": [
        {
            title: "التعريف",
            details: "البرمجة هي كتابة تعليمات للحاسوب لتنفيذ مهام محددة."
        },
        {
            title: "اللغات",
            details: "من لغات البرمجة Python وJavaScript وC++."
        },
        {
            title: "المفاهيم",
            details: "تشمل المتغيرات والشروط والحلقات والدوال."
        },
        {
            title: "الاستخدامات",
            details: "تستخدم في تطوير المواقع والتطبيقات والألعاب والأنظمة."
        },
        {
            title: "المهارات",
            details: "تشمل التفكير المنطقي وحل المشكلات وتصحيح الأخطاء."
        }
    ],

    "تطوير الويب": [
        {
            title: "HTML",
            details: "تستخدم لبناء هيكل صفحات الويب."
        },
        {
            title: "CSS",
            details: "تستخدم لتنسيق الصفحات وتحديد الألوان والتصميم."
        },
        {
            title: "JavaScript",
            details: "تضيف التفاعل والحركة والوظائف إلى المواقع."
        },
        {
            title: "التصميم",
            details: "يهتم بسهولة الاستخدام وتنظيم عناصر الصفحة."
        },
        {
            title: "النشر",
            details: "يجعل الموقع متاحًا للزوار عبر الإنترنت."
        }
    ],
    "الأمن السيبراني": [
        {
            title: "المفهوم",
            details: "الأمن السيبراني هو حماية الأنظمة والشبكات والأجهزة والبيانات من الهجمات والتهديدات الرقمية."
        },
        {
            title: "الأنواع",
            details: "يشمل أمن الشبكات، وأمن التطبيقات، وأمن المعلومات، والأمن السحابي."
        },
        {
            title: "التهديدات",
            details: "من أبرز التهديدات التصيد الإلكتروني، والبرمجيات الضارة، وسرقة الحسابات."
        },
        {
            title: "الحماية",
            details: "تساعد كلمات المرور القوية، والمصادقة الثنائية، وتحديث البرامج على حماية الحسابات والأجهزة."
        },
        {
            title: "المجالات الوظيفية",
            details: "من مجالاته محلل الأمن السيبراني، ومختبر الاختراق الأخلاقي، ومحلل الاستجابة للحوادث."
        }
    ]
};

function createKnowledgeMap() {
    const topic = topicInput.value.trim();

    if (!topic) {
        knowledgeDetails.textContent = "اكتبي موضوعًا أولًا لإنشاء الخريطة.";
        topicInput.focus();
        return;
    }

    const branches = knowledgeTopics[topic] || [
        {
            title: "التعريف",
            details: "أضيفي هنا تعريفًا مختصرًا عن موضوع " + topic + "."
        },
        {
            title: "الأنواع",
            details: "أضيفي أنواع موضوع " + topic + "."
        },
        {
            title: "الأهمية",
            details: "أضيفي أهمية موضوع " + topic + "."
        },
        {
            title: "الاستخدامات",
            details: "أضيفي استخدامات موضوع " + topic + "."
        },
        {
            title: "أمثلة",
            details: "أضيفي أمثلة مرتبطة بموضوع " + topic + "."
        }
    ];

    mapContent.innerHTML = "";

    const title = document.createElement("div");
    title.className = "map-main-topic";
    title.textContent = topic;

    mapContent.appendChild(title);

    const branchesContainer = document.createElement("div");
    branchesContainer.className = "map-branches";

    branches.forEach((branch, index) => {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "map-branch";
        button.textContent = branch.title;

        button.addEventListener("click", () => {
            knowledgeDetails.innerHTML = "";

            const heading = document.createElement("h3");
            heading.textContent = branch.title;

            const paragraph = document.createElement("p");
            paragraph.textContent = branch.details;

            knowledgeDetails.append(heading, paragraph);

            document.querySelectorAll(".map-branch").forEach(item => {
                item.classList.remove("active");
            });

            button.classList.add("active");
        });

        branchesContainer.appendChild(button);
    });

    mapContent.appendChild(branchesContainer);

    knowledgeDetails.textContent =
        "تم إنشاء خريطة " + topic + ". اضغطي على أحد الفروع لاستكشافه.";
}

if (createMapButton) {
    createMapButton.addEventListener("click", createKnowledgeMap);
}

if (topicInput) {
    topicInput.addEventListener("keydown", event => {
        if (event.key === "Enter") {
            createKnowledgeMap();
        }
    });
}
/* Knowledge Topic Suggestions */

const topicOptions = document.querySelectorAll(".topic-option");

topicOptions.forEach(button => {
    button.addEventListener("click", function () {

        topicInput.value = this.textContent;

        topicOptions.forEach(option => {
            option.classList.remove("active");
        });

        this.classList.add("active");

    });
});
function openMuse() {
    document.getElementById("muse-page").classList.add("active");
}

function closeMuse() {
    document.getElementById("muse-page").classList.remove("active");
}
// MUSE - Inspiration Board
const museCanvas = document.getElementById("muse-canvas");
const museImageInput = document.getElementById("muse-image-input");

// Remove empty message
function removeMuseEmpty() {
    const empty = museCanvas.querySelector(".muse-empty");
    if (empty) empty.remove();
}
// Create an item with delete button
function addMuseItem(content) {
    removeMuseEmpty();

    const wrapper = document.createElement("div");
    wrapper.className = "muse-item-wrapper";

    const deleteButton = document.createElement("button");
    deleteButton.className = "muse-delete";
    deleteButton.textContent = "×";
    deleteButton.title = "حذف العنصر";

    deleteButton.onclick = function () {
        wrapper.remove();

        if (museCanvas.children.length === 0) {
            museCanvas.innerHTML =
                '<span class="muse-empty">مساحة إبداعك تبدأ من هنا ✨</span>';
        }
    };

    wrapper.appendChild(deleteButton);
    wrapper.appendChild(content);
museCanvas.appendChild(wrapper);

// Drag and Move
let startX = 0;
let startY = 0;

wrapper.addEventListener("pointerdown", function (e) {
if (
    e.target.closest(".muse-delete") ||
    e.target.closest(".muse-color-change") ||
    e.target.tagName === "INPUT"
) {
    return;
}
    e.preventDefault();

    const canvasRect = museCanvas.getBoundingClientRect();
    const itemRect = wrapper.getBoundingClientRect();

    wrapper.style.position = "absolute";
    wrapper.style.left = (itemRect.left - canvasRect.left) + "px";
    wrapper.style.top = (itemRect.top - canvasRect.top) + "px";

    startX = e.clientX;
    startY = e.clientY;

    wrapper.setPointerCapture(e.pointerId);
    wrapper.classList.add("dragging");
});

wrapper.addEventListener("pointermove", function (e) {
    if (!wrapper.hasPointerCapture(e.pointerId)) return;

    const dx = e.clientX - startX;
    const dy = e.clientY - startY;

    const currentLeft = parseFloat(wrapper.style.left);
    const currentTop = parseFloat(wrapper.style.top);

    wrapper.style.left = (currentLeft + dx) + "px";
    wrapper.style.top = (currentTop + dy) + "px";

    startX = e.clientX;
    startY = e.clientY;
});

function stopDragging() {
    wrapper.classList.remove("dragging");
}

wrapper.addEventListener("pointerup", stopDragging);
wrapper.addEventListener("pointercancel", stopDragging);
}

// Add Image
function addMuseImage() {
    museImageInput.click();
}

museImageInput.addEventListener("change", function () {
    const file = this.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = function (event) {
        const image = document.createElement("img");
        image.src = event.target.result;

        addMuseItem(image);
    };

    reader.readAsDataURL(file);
    this.value = "";
});

// Add Text - Custom Window
function addMuseText() {
    document.getElementById("muse-text-modal").classList.add("active");
    document.getElementById("muse-text-value").focus();
}

function closeMuseText() {
    document.getElementById("muse-text-modal").classList.remove("active");
}

function saveMuseText() {
    const input = document.getElementById("muse-text-value");
    const text = input.value.trim();

    if (!text) {
        alert("اكتبي العبارة أولاً");
        return;
    }
const note = document.createElement("div");

note.textContent = text;
note.style.background = "rgba(255, 255, 255, 0.35)";
note.style.backdropFilter = "blur(5px)";
note.style.webkitBackdropFilter = "blur(5px)";
note.style.color = "#332747";
note.style.padding = "18px 22px";
note.style.borderRadius = "14px";
note.style.border = "1px solid rgba(255,255,255,0.6)";
note.style.fontWeight = "bold";
note.style.fontSize = "17px";
note.style.maxWidth = "220px";
note.style.lineHeight = "1.8";
note.style.textAlign = "center";

addMuseItem(note);
}

// Add Color
function addMuseColor() {
    const color = document.createElement("div");
    color.className = "muse-color";

    color.style.width = "100px";
    color.style.height = "100px";
    color.style.borderRadius = "15px";
    color.style.background = "#b9a7d5";
    color.style.cursor = "grab";
    color.style.position = "relative";

    const picker = document.createElement("input");
    picker.type = "color";
    picker.value = "#b9a7d5";
    picker.style.display = "none";

    const changeButton = document.createElement("button");
    changeButton.className = "muse-color-change";
    changeButton.textContent = "🎨";
    changeButton.title = "تغيير اللون";
    changeButton.style.position = "absolute";
    changeButton.style.bottom = "5px";
    changeButton.style.right = "5px";
    changeButton.style.border = "none";
    changeButton.style.borderRadius = "8px";
    changeButton.style.padding = "5px";
    changeButton.style.cursor = "pointer";

    changeButton.addEventListener("pointerdown", function(e) {
        e.stopPropagation();
    });

    changeButton.addEventListener("click", function(e) {
        e.stopPropagation();
        picker.click();
    });

    picker.addEventListener("input", function() {
        color.style.background = picker.value;
    });

    color.appendChild(picker);
    color.appendChild(changeButton);

    addMuseItem(color);
}
/* MUSE Save and Restore */

// Save the inspiration board
function saveMuseBoard() {
    const items = [];

    const wrappers = museCanvas.querySelectorAll(".muse-item-wrapper");

    wrappers.forEach(function(wrapper) {
        const content = Array.from(wrapper.children).find(
            child => !child.classList.contains("muse-delete")
        );

        if (!content) return;

        let item = {
            position: wrapper.style.position,
            left: wrapper.style.left,
            top: wrapper.style.top
        };

        if (content.tagName === "IMG") {
            item.type = "image";
            item.src = content.src;

        } else if (content.classList.contains("muse-color")) {
            item.type = "color";
            item.color = content.style.background;

        } else {
            item.type = "text";
            item.text = content.textContent;
            item.background = content.style.background;
            item.color = content.style.color;
        }

        items.push(item);
    });

    try {
        localStorage.setItem("MUSE_Board", JSON.stringify(items));
        showMuseMessage("تم حفظ لوحة الإلهام بنجاح 💜");;
    } catch (error) {
        alert("تعذر الحفظ. جربي استخدام صور أصغر حجمًا.");
    }
}


// Restore the inspiration board
function loadMuseBoard() {
    const savedBoard = localStorage.getItem("MUSE_Board");

    if (!savedBoard) {
        alert("لا توجد لوحة محفوظة حتى الآن.");
        return;
    }

    const items = JSON.parse(savedBoard);

    museCanvas.innerHTML = "";

    items.forEach(function(item) {
        let content;

        if (item.type === "image") {
            content = document.createElement("img");
            content.src = item.src;
            content.style.width = "150px";
            content.style.height = "150px";
            content.style.objectFit = "cover";
            content.style.borderRadius = "14px";

        } else if (item.type === "color") {
            content = document.createElement("div");
            content.className = "muse-color";
            content.style.width = "100px";
            content.style.height = "100px";
            content.style.borderRadius = "15px";
            content.style.background = item.color;

            const picker = document.createElement("input");
            picker.type = "color";
            picker.value = item.color;
            picker.style.display = "none";

            const changeButton = document.createElement("button");
            changeButton.className = "muse-color-change";
            changeButton.textContent = "🎨";
            changeButton.title = "تغيير اللون";

            changeButton.addEventListener("pointerdown", function(e) {
                e.stopPropagation();
            });

            changeButton.addEventListener("click", function(e) {
                e.stopPropagation();
                picker.click();
            });

            picker.addEventListener("input", function() {
                content.style.background = picker.value;
            });

            content.appendChild(picker);
            content.appendChild(changeButton);

        } else {
            content = document.createElement("div");
            content.textContent = item.text;
            content.style.background = item.background || "rgba(255,255,255,0.35)";
            content.style.color = item.color || "#332747";
            content.style.backdropFilter = "blur(5px)";
            content.style.webkitBackdropFilter = "blur(5px)";
            content.style.padding = "18px 22px";
            content.style.borderRadius = "14px";
            content.style.border = "1px solid rgba(255,255,255,0.6)";
            content.style.fontWeight = "bold";
            content.style.maxWidth = "220px";
            content.style.lineHeight = "1.8";
            content.style.textAlign = "center";
        }

        addMuseItem(content);

        const wrapper = museCanvas.lastElementChild;

        if (item.position === "absolute") {
            wrapper.style.position = "absolute";
            wrapper.style.left = item.left;
            wrapper.style.top = item.top;
        }
    });
    showMuseMessage("تم استرجاع لوحة الإلهام بنجاح ✨");
}
function showMuseMessage(message) {
    const notification = document.getElementById("muse-notification");

    notification.textContent = "✦ " + message;
    notification.classList.add("show");

    clearTimeout(window.museMessageTimer);

    window.museMessageTimer = setTimeout(function () {
        notification.classList.remove("show");
    }, 3000);
}