const card = document.querySelector('.card');
const scene = document.querySelector('.scene');

scene.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * -20;
    card.style.transform = `rotateY(${x}deg) rotateX(${y}deg)`;
});

scene.addEventListener('mouseleave', () => {
    card.style.transform = "rotateY(0deg) rotateX(0deg)";
});
