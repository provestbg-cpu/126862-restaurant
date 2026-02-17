//потвърждение за форма
function confirmSubmit(event) {
    event.preventDefault();
    alert("Благодарим Ви! Вашето съобщение беше изпратено успешно.");
}

//динамична дата
function showDate() {
    const today = new Date();
    document.getElementById("date").innerHTML =
        "Днешна дата: " + today.toLocaleDateString("bg-BG");
}

//лайтбокс галерия
function enlargeImage(img) {
    const overlay = document.createElement("div");
    overlay.style.position = "fixed";
    overlay.style.top = "0";
    overlay.style.left = "0";
    overlay.style.width = "100%";
    overlay.style.height = "100%";
    overlay.style.background = "rgba(0,0,0,0.9)";
    overlay.style.display = "flex";
    overlay.style.alignItems = "center";
    overlay.style.justifyContent = "center";

    const bigImg = document.createElement("img");
    bigImg.src = img.src;
    bigImg.style.maxWidth = "80%";
    bigImg.style.borderRadius = "10px";

    overlay.appendChild(bigImg);
    overlay.onclick = () => document.body.removeChild(overlay);
    document.body.appendChild(overlay);
}

//бутон за качване
window.onscroll = function () {
    let btn = document.getElementById("topBtn");
    if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
        btn.style.display = "block";
    } else {
        btn.style.display = "none";
    }
};

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// филтър на меню
function filterMenu(category) {
    let items = document.querySelectorAll(".menu-item");

    items.forEach(item => {
        if (category === "all") {
            item.style.display = "table-row";
        } else {
            if (item.classList.contains(category)) {
                item.style.display = "table-row";
            } else {
                item.style.display = "none";
            }
        }
    });
}
