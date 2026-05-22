document.addEventListener('DOMContentLoaded', function() {
    AOS.init({
        once: true,
        offset: 50,
        duration: 800,
        easing: 'ease-out-cubic',
    });
});

function copyIP() {
    const ip = document.getElementById('server-ip').innerText;
    navigator.clipboard.writeText(ip).then(() => {
        var duration = 3 * 1000;
        var animationEnd = Date.now() + duration;
        var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 9999 };

        function randomInRange(min, max) {
            return Math.random() * (max - min) + min;
        }

        var interval = setInterval(function() {
            var timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            var particleCount = 50 * (timeLeft / duration);
            confetti({ ...defaults, particleCount,
                origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
                colors: ['#00f2fe', '#8a2be2', '#ffffff']
            });
            confetti({ ...defaults, particleCount,
                origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
                colors: ['#00f2fe', '#8a2be2', '#ffffff']
            });
        }, 250);

        const ipLabel = document.querySelector('.ip-label');
        const originalText = ipLabel.innerText;
        ipLabel.innerText = "COPIED TO CLIPBOARD!";
        ipLabel.style.color = "#4ade80";
        
        setTimeout(() => {
            ipLabel.innerText = originalText;
            ipLabel.style.color = "var(--primary)";
        }, 3000);
    });
}

if(typeof particlesJS !== 'undefined') {
    particlesJS("particles-js", {
        "particles": {
            "number": {
                "value": 40,
                "density": { "enable": true, "value_area": 1000 }
            },
            "color": { "value": ["#00f2fe", "#8a2be2"] },
            "shape": { "type": "circle" },
            "opacity": {
                "value": 0.3,
                "random": true,
                "anim": { "enable": true, "speed": 1, "opacity_min": 0.1, "sync": false }
            },
            "size": {
                "value": 3,
                "random": true,
                "anim": { "enable": true, "speed": 2, "size_min": 0.1, "sync": false }
            },
            "line_linked": { "enable": false },
            "move": {
                "enable": true,
                "speed": 0.5,
                "direction": "top",
                "random": true,
                "straight": false,
                "out_mode": "out",
                "bounce": false,
            }
        },
        "interactivity": {
            "detect_on": "canvas",
            "events": {
                "onhover": { "enable": true, "mode": "bubble" },
                "onclick": { "enable": true, "mode": "push" },
                "resize": true
            },
            "modes": {
                "bubble": { "distance": 200, "size": 6, "duration": 2, "opacity": 0.8, "speed": 3 },
                "push": { "particles_nb": 4 }
            }
        },
        "retina_detect": true
    });
}
