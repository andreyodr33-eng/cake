(() => {
const stage = document.getElementById("carlsonStage");
const sprite = document.getElementById("carlsonSprite");
const cart = document.querySelector(".cart-link");

if (!stage || !sprite || !cart) return;

const frames = Array.from(
    { length: 12 },
    (_, i) => `icons/icon_${i + 1}.png`
);

// Подготавливаем все 12 изображений
frames.forEach(src => {
    const img = new Image();
    img.src = src;
});

const flightDuration = 2400;
const repeatDelay = 25000;
const imageWidth = 108;

function flyCarlson() {
    const stageRect = stage.getBoundingClientRect();
    const cartRect = cart.getBoundingClientRect();

    const startX = -imageWidth - 10;
    const endX =
        cartRect.left - stageRect.left - imageWidth + 5;

    const startTime = performance.now();

    sprite.style.display = "block";
    sprite.style.opacity = "1";

    function animate(now) {
        const progress = Math.min(
            (now - startTime) / flightDuration,
            1
        );

        // Плавное движение слева направо
        const x = startX + (endX - startX) * progress;

        // Последовательно показываем 12 кадров
        const frameIndex = Math.min(
            11,
            Math.floor(progress * 12)
        );

        sprite.src = frames[frameIndex];
        sprite.style.left = `${x}px`;

        // В конце Карлсон исчезает
       // if (progress > 0.94) {
           // sprite.style.opacity = String(
              //  1 - (progress - 0.94) / 0.06
          //  );
      //  }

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
