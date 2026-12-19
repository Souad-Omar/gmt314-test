document.addEventListener('DOMContentLoaded', () => {
    const heroStage = document.getElementById('hero-stage');
    const stoneLetters = document.querySelectorAll('.stone-letter');
    const categoryLinks = document.querySelectorAll('.category-link');
    const toast = document.getElementById('toast');
    let toastTimeout;

    // Subtle mouse parallax on the hero SVG
    if (window.matchMedia('(pointer: fine)').matches) {
        document.addEventListener('mousemove', (e) => {
            const x = (e.clientX / window.innerWidth - 0.5) * 14;
            const y = (e.clientY / window.innerHeight - 0.5) * 10;
            heroStage.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        });
    }

    // Show subtle toast feedback when clicking a category
    function showToast(message) {
        toast.textContent = message;
        toast.classList.remove('opacity-0', 'translate-y-2');
        toast.classList.add('opacity-100', 'translate-y-0');

        clearTimeout(toastTimeout);
        toastTimeout = setTimeout(() => {
            toast.classList.remove('opacity-100', 'translate-y-0');
            toast.classList.add('opacity-0', 'translate-y-2');
        }, 2200);
    }

    categoryLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            showToast(`Exploring ${link.textContent.trim()} projects`);
        });
    });

    // Fun subtle bounce on click for each stone letter
    stoneLetters.forEach(letter => {
        letter.addEventListener('click', () => {
            letter.style.transition = 'transform 0.15s ease';
            letter.style.transform = 'translateY(4px) scale(0.96)';
            setTimeout(() => {
                letter.style.transition = 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)';
                letter.style.transform = '';
            }, 150);
        });
    });
});