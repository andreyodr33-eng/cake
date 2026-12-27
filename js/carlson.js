(() => {
const stage = document.getElementById("carlsonStage");
const sprite = document.getElementById("carlsonSprite");
const cake = document.getElementById("cakeSprite");
const cart = document.querySelector(".cart-link");

if (!stage || !sprite || !cake || !cart) return;

const frames = Array.from(
    { length: 12 },
    (_, i) => `icons/icon_${i + 1}.png`
);

// Подготавливаем изображения Карлсона
frames.forEach(src => {
    const img = new Image();
    img.src = src;
});

// Подготавливаем тортик
const cakeImage = new Image();
cakeImage.src = "icons/icon_0.png";

const flightDuration = 2400;
const repeatDelay = 25000;
const imageWidth = 108;
const cakeSize = 50;

function flyCake(startX, startY, endX, endY) {
    const cakeDuration = 850;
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

        // Дуга: сначала немного вверх, затем к корзине
        const controlX = (startX + endX) / 2;
        const controlY = Math.min(startY, endY) - 35;

        const x =
            Math.pow(1 - progress, 2) * startX +
            2 * (1 - progress) * progress * controlX +
            Math.pow(progress, 2) * endX;

        const y =
            Math.pow(1 - progress, 2) * startY +
            2 * (1 - progress) * progress * controlY +
            Math.pow(progress, 2) * endY;

        const size = cakeSize - progress * 32;

        cake.style.left = `${x}px`;
        cake.style.top = `${y}px`;
        cake.style.width = `${size}px`;
        cake.style.height = `${size}px`;

        if (progress < 1) {
            requestAnimationFrame(animateCake);
        } else {
            cake.style.display = "none";
        }
    }

    requestAnimationFrame(animateCake);
}

function flyCarlson() {
    const stageRect = stage.getBoundingClientRect();
    const cartRect = cart.getBoundingClientRect();

    const startX = -imageWidth - 10;
    const endX =
        cartRect.left - stageRect.left - imageWidth + 15;

    const releaseProgress = 0.80;
    const startTime = performance.now();

    sprite.style.display = "block";
    sprite.style.opacity = "1";
    cake.style.display = "none";

    let cakeStarted = false;

    function animate(now) {
        const progress = Math.min(
            (now - startTime) / flightDuration,
            1
        );

        const x = startX + (endX - startX) * progress;

        // Первые 75% пути — кадры 1–7
        // Последние 25% — кадры 8–12
        let frameIndex;

        if (progress < 0.75) {
            frameIndex = Math.floor(
                (progress / 0.75) * 7
            );
        } else {
            frameIndex = 7 + Math.floor(
                ((progress - 0.75) / 0.25) * 5
            );
        }

        frameIndex = Math.min(11, frameIndex);

        sprite.src = frames[frameIndex];
        sprite.style.left =        2 

        // Момент отделения тортика — кадр 9
        if (progress >= releaseProgress && !cakeStarted) {
            cakeStarted = true;

            const startCakeX =
                x + imageWidth * 0.58;

            const startCakeY =
                stageRect.height * 0.08 -
                imageWidth / 2 +
                imageWidth * 0.45;

            const endCakeX =
                cartRect.left - stageRect.left +
                cartRect.width / 2 - cakeSize / 2;

            const endCakeY =
                cartRect.top - stageRect.top +
                cartRect.height / 2 - cakeSize / 2;

            flyCake(
                startCakeX,
                startCakeY,
                endCakeX,
                endCakeY
            );
        }

        // Постепенное исчезновение Карлсона
        if (progress > 0.94) {
            sprite.style.opacity = String(
                1 - (progress - 0.94) / 0.06
            );
        }

        if (progress < 1) {
    requestAnimationFrame(animate);
        } else {
            sprite.style.display = "none";
            setTimeout(flyCarlson, repeatDelay);
        }
    }

    requestAnimationFrame(animate);
}

// Первый полёт после загрузки страницы
setTimeout(flyCarlson, 1200);
})();
