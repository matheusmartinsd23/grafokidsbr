document.addEventListener("DOMContentLoaded", () => {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const questionBtn = item.querySelector('.faq-question');

        questionBtn.addEventListener('click', () => {
            // Se o usuário quiser fechar o que já está aberto, a gente apenas remove a classe
            const isActive = item.classList.contains('active');

            // Fechar todos os items abertos
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('active');
            });

            // Abrir apenas o que foi clicado, somente se não estava aberto
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // Auto-scroll e arrasto manual do carrossel
    const slider = document.querySelector('.slider');
    const track = document.querySelector('.slide-track');

    if (slider && track) {
        let isDown = false;
        let startX;
        let scrollLeft;
        let autoScrollInterval;

        // Metade do tamanho real para o loop infinito
        // 7 itens de 280px (250+30 de margem) = 1960px
        const maxScroll = 1960;

        const startAutoScroll = () => {
            if (autoScrollInterval) clearInterval(autoScrollInterval);
            autoScrollInterval = setInterval(() => {
                if (!isDown) {
                    slider.scrollLeft += 1;
                    if (slider.scrollLeft >= maxScroll) {
                        slider.scrollLeft = 0;
                    }
                }
            }, 20);
        };

        const stopAutoScroll = () => {
            clearInterval(autoScrollInterval);
        };

        startAutoScroll();

        // Mouse Drag (Desktop)
        slider.addEventListener('mousedown', (e) => {
            isDown = true;
            slider.style.cursor = 'grabbing';
            startX = e.pageX - slider.offsetLeft;
            scrollLeft = slider.scrollLeft;
            stopAutoScroll();
        });

        slider.addEventListener('mouseleave', () => {
            if (isDown) {
                isDown = false;
                slider.style.cursor = 'default';
                startAutoScroll();
            }
        });

        slider.addEventListener('mouseup', () => {
            isDown = false;
            slider.style.cursor = 'default';
            startAutoScroll();
        });

        slider.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - slider.offsetLeft;
            const walk = (x - startX) * 2;
            slider.scrollLeft = scrollLeft - walk;
        });

        // Touch (Mobile) pause and resume
        slider.addEventListener('touchstart', () => {
            isDown = true; // Impede o intervalo de tentar scrollar enquanto toca
            stopAutoScroll();
        }, { passive: true });

        slider.addEventListener('touchend', () => {
            isDown = false;
            startAutoScroll();
        }, { passive: true });

        // Evento de scroll para gerenciar o loop infinito arrastando manualmente
        slider.addEventListener('scroll', () => {
            if (slider.scrollLeft >= maxScroll) {
                slider.scrollLeft -= maxScroll;
            } else if (slider.scrollLeft <= 0 && isDown) {
                // Se rolar tudo pra esquerda
                slider.scrollLeft += maxScroll;
            }
        }, { passive: true });

        // Disable image drag to avoid interfering with slider dragging
        const images = track.querySelectorAll('img');
        images.forEach(img => {
            img.addEventListener('dragstart', (e) => e.preventDefault());
        });
    }
});
