


function goToPage(number) {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    document.getElementById("page" + number).classList.add("active");

    window.scrollTo(0, 0);

    if (number === 5) {
        const tree = document.getElementById("treeScene");
        const paths = tree.querySelectorAll(".tree-svg path");
        const photos = tree.querySelectorAll(".hanging-photo");

        // Make tree visible immediately
        tree.style.opacity = "1";

        paths.forEach((path, index) => {
            const length = path.getTotalLength();

            path.style.transition = "none";
            path.style.strokeDasharray = length;
            path.style.strokeDashoffset = length;
        });

        photos.forEach(photo => {
            photo.style.animation = "none";
            photo.style.opacity = "0";
        });

        // Allow browser to render reset
        void tree.offsetWidth;

        // Draw the branches
        requestAnimationFrame(() => {
            paths.forEach((path, index) => {
                path.style.transition = `stroke-dashoffset 4s ease-in-out ${index * 0.12}s`;

                path.style.strokeDashoffset = "0";
            });
        });

        // Show photos
        setTimeout(() => {
            photos.forEach((photo, index) => {
                photo.style.animation =
                    `photoDrop .7s ease ${index * 0.2}s forwards`;
            });
        }, 5200);
    }
}


function wrongChoice() {
    const page2 = document.getElementById("page2");
    const page6 = document.getElementById("page6");

    if (page2.classList.contains("active")) {
        const msg = document.getElementById("wrong");
        msg.textContent = "Wrong choice! 😂 Try again!";
        msg.classList.add("show");
    } 

    else if (page6.classList.contains("active")) {
        const msg = document.getElementById("wrongMessage");
        msg.textContent = "Wrong choice! 😂 You HAVE to read it!";
        msg.classList.add("show");
    }
}

function cutCake() {

    const scene = document.getElementById("cakeScene");
    const message = document.getElementById("cakeMessage");
    const cutButton = document.getElementById("cutButton");
    const proceedButton = document.getElementById("cakeProceed");

    if (scene.classList.contains("cut")) return;

    scene.classList.add("cut");

    cutButton.style.display = "none";

    message.textContent = "Cutting a little piece just for you... 💜";

    setTimeout(() => {
        message.textContent = "Here, take your cake! 🎂💜";
        proceedButton.style.display = "inline-block";
    }, 1800);
}
document.addEventListener("DOMContentLoaded", function () {
    const page2NoButton = document.querySelector("#page2 button[onclick^='alert']");

    if (page2NoButton) {
        page2NoButton.removeAttribute("onclick");

        page2NoButton.addEventListener("click", function () {
            let msg = document.getElementById("page2WrongMessage");

            if (!msg) {
                msg = document.createElement("p");
                msg.id = "page2WrongMessage";
                msg.className = "wrong-message";
                msg.textContent = "Wrong choice! 😂 Try again!";
                page2NoButton.insertAdjacentElement("afterend", msg);
            }

            msg.classList.add("show");
        });
    }
});
function startBirthdayMusic() {
    const music = document.getElementById("birthdayMusic");
    music.volume = 0.5;
    music.play();
}
