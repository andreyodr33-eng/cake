(() => {
const stage = document.getElementById("carlsonStage");
const carlson = document.getElementById("carlsonSprite");
const cake = document.getElementById("cakeSprite");
const cart = document.querySelector(".cart-link");

if (!stage || !carlson || !cake || !cart) return;

const cakeSize = 50;
const finalSize = 18;
const cakeDuration = 850;

let cakeStarted = false;
let wasReleased = false;

function flyCake() {
    const stageRect = stage.getBoundingClientRect();
    const carlsonRect = carlson.getBoundingClientRect();
    const cartRect = cart.getBoundingClientRect();

    // Начало полёта — возле рук Карлсона
    const startX =
        carlsonRect.left - stageRect.left +
        carlsonRect.width * 0.72;

    const startY =
        carlsonRect.top - stageRect.top +
        carlsonRect.height * 0.48;

    // Конец полёта — на уровне колёсиков корзины
    const endX =
        cartRect.left - stageRect.left +
        cartRect.width / 2 - finalSize / 2;

    const endY =
        cartRect.top - stageRect.top +
        cartRect.height * 0.82 - finalSize / 2;

    const startTime = performance.now();

    cake.style.display = "block";
    cake.style.opacity = "1";
    cake.style.width = `${cakeSize}px`;
    cake.style.height = `${cakeSize}px`;

    function animateCake(now) {
        const progress = Math.min(
            (now - startTime) / cakeDuration,
            1
        );

        const controlX = (startX + endX) / 2;
        const controlY = startY + (endY - startY) * 0.5 - 8;

        const x =
            (1 - progress) ** 2 * startX +
            2 * (1 - progress) * progress * controlX +
            progress ** 2 * endX;

        const y =
            (1 - progress) ** 2 * startY +
            2 * (1 - progress) * progress * controlY +
            progress ** 2 * endY;

        const size =
            cakeSize - (cakeSize - finalSize) * progress;

        cake.style.left = `${x}px`;
        cake.style.top = `${y}px`;
        cake.style.width = `${size}px`;
        cake.style.height = `${size}px`;

        if (progress > 0.85) {
            cake.style.opacity = String(
                1 - (progress - 0.85) / 0.15
            );
        }

        if (progress < 1) {
            requestAnimationFrame(animateCake);
        } else {
            cake.style.display = "none";
        }
    }

    requestAnimationFrame(animateCake);
}

// Следим за кадрами Карлсона, не вмешиваясь в его анимацию
function watchCarlson() {
    const frame = carlson.src;

    if (carlson.style.display === "none") {
        wasReleased = false;
    } else if (frame.includes("icon_1.png")) {
        wasReleased = false;
    } else if (
        frame.includes("icon_9.png") &&
        !wasReleased &&
        !cakeStarted
    ) {
        wasReleased = true;
        cakeStarted = true;

        flyCake();

        setTimeout(() => {
            cakeStarted = false;
        }, cakeDuration);
    }

    requestAnimationFrame(watchCarlson);
}

watchCarlson();
})();
