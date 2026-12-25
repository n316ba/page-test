// Typewriter effect for the home page.
const text = document.getElementById("text");

if (text) {
    const message = "uhh so this website is running on apache 2 with js and css i think";
    let index = 0;
    text.textContent = "";

    function typeWriter() {
        if (index < message.length) {
            text.textContent += message.charAt(index);
            index++;
            window.setTimeout(typeWriter, 40);
        }
    }

    typeWriter();
}

// Floating particles on the home page.
const background = document.querySelector(".background");

if (background && document.body.contains(text)) {
    for (let i = 0; i < 60; i++) {
        const particle = document.createElement("span");
        const size = Math.random() * 4 + 1;

        particle.style.position = "absolute";
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;
        particle.style.background = "#fff";
        particle.style.borderRadius = "50%";
        particle.style.opacity = `${Math.random() * 0.7 + 0.2}`;
        particle.style.pointerEvents = "none";

        particle.animate(
            [
                { transform: "translateY(0)", opacity: particle.style.opacity },
                { transform: "translateY(-90px)", opacity: 0.1 },
                { transform: "translateY(0)", opacity: particle.style.opacity }
            ],
            {
                duration: Math.random() * 5000 + 4000,
                iterations: Infinity,
                easing: "ease-in-out"
            }
        );

        background.appendChild(particle);
    }
}
