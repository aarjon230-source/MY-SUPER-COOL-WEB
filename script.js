const canvas = document.getElementById("blackhole");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

for (let i = 0; i < 1000; i++) {
    particles.push({
        angle: Math.random() * 2 * Math.PI,
        radius: Math.random() * 500,
        speed: Math.random() * 0.01 + 0.002,
        size: Math.random() * 2
    });
}

function animate() {
    ctx.fillStyle = "rgba(0,0,0,0.2)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    particles.forEach(p => {
        p.angle += p.speed;
        p.radius *= 0.998;

        let x = canvas.width / 2 + p.radius * Math.cos(p.angle);
        let y = canvas.height / 2 + p.radius * Math.sin(p.angle);

        ctx.beginPath();
        ctx.arc(x, y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = "#00f7ff";
        ctx.fill();

        if (p.radius < 20) {
            p.radius = Math.random() * 500;
        }
    });

    requestAnimationFrame(animate);
}

animate();

window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});
