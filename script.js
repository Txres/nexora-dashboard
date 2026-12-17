// NEXORA Dashboard Preview - Static Preview
// This is a minimal static preview for Vercel deployment

document.addEventListener('DOMContentLoaded', function() {
    console.log('NEXORA Dashboard Preview loaded');

    // Animate stat values
    const statValues = document.querySelectorAll('.stat-card h3');
    statValues.forEach(function(el) {
        const text = el.textContent;
        if (!isNaN(parseFloat(text))) {
            const target = parseFloat(text.replace(/,/g, ''));
            const suffix = text.includes('%') ? '%' : '';
            let current = 0;
            const step = target / 50;
            const timer = setInterval(function() {
                current += step;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                el.textContent = (target >= 100 ? Math.round(current).toLocaleString() : current.toFixed(1)) + suffix;
            }, 20);
        }
    });

    // Add hover effects to cards
    const cards = document.querySelectorAll('.stat-card, .card');
    cards.forEach(function(card) {
        card.addEventListener('mouseenter', function() {
            card.style.transform = 'translateY(-2px)';
            card.style.transition = 'transform 0.2s ease';
        });
        card.addEventListener('mouseleave', function() {
            card.style.transform = 'translateY(0)';
        });
    });
});
