// ===================== MENU MOBILE =====================
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    // Animação do ícone hambúrguer (transforma em X)
    hamburger.classList.toggle('active');
});

// Fechar o menu ao clicar em um link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// ===================== FORMULÁRIO DE CONTATO =====================
const formContato = document.getElementById('form-contato');
const formStatus = document.getElementById('form-status');

formContato.addEventListener('submit', (e) => {
    e.preventDefault(); // Impede o envio real (aqui seria integrado com backend)

    // Simples validação
    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const mensagem = document.getElementById('mensagem').value.trim();

    if (nome === '' || email === '' || mensagem === '') {
        formStatus.textContent = 'Por favor, preencha todos os campos.';
        formStatus.className = 'form-status error';
        return;
    }

    if (!email.includes('@') || !email.includes('.')) {
        formStatus.textContent = 'Por favor, informe um e-mail válido.';
        formStatus.className = 'form-status error';
        return;
    }

    // Simulação de envio bem-sucedido
    formStatus.textContent = 'Mensagem enviada com sucesso! Entraremos em contato em breve.';
    formStatus.className = 'form-status success';

    // Limpa o formulário
    formContato.reset();

    // Remove a mensagem após alguns segundos (opcional)
    setTimeout(() => {
        formStatus.textContent = '';
    }, 5000);
});
// ===================== SLIDER HERO =====================
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');
let currentSlide = 0;
let autoSlideInterval;

// Função para ir para um slide específico
function goToSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    slides[index].classList.add('active');
    dots[index].classList.add('active');
    currentSlide = index;
}

// Próximo slide
function nextSlide() {
    let newIndex = (currentSlide + 1) % slides.length;
    goToSlide(newIndex);
}

// Slide anterior
function prevSlide() {
    let newIndex = (currentSlide - 1 + slides.length) % slides.length;
    goToSlide(newIndex);
}

// Controles manuais
if (nextBtn) {
    nextBtn.addEventListener('click', () => {
        nextSlide();
        resetAutoSlide();
    });
}

if (prevBtn) {
    prevBtn.addEventListener('click', () => {
        prevSlide();
        resetAutoSlide();
    });
}

// Pontos indicadores
if (dots.length > 0) {
    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            goToSlide(parseInt(dot.dataset.slide));
            resetAutoSlide();
        });
    });
}

// Função para iniciar o autoplay
function startAutoSlide() {
    if (autoSlideInterval) clearInterval(autoSlideInterval);
    autoSlideInterval = setInterval(nextSlide, 5000); // 5 segundos
    console.log('Autoplay iniciado');
}

function resetAutoSlide() {
    startAutoSlide();
}

// Pausar quando o mouse estiver sobre o slider (opcional)
const heroSlider = document.querySelector('.hero-slider');
if (heroSlider) {
    heroSlider.addEventListener('mouseenter', () => {
        clearInterval(autoSlideInterval);
        console.log('Autoplay pausado (mouse sobre slider)');
    });
    heroSlider.addEventListener('mouseleave', () => {
        startAutoSlide();
        console.log('Autoplay retomado');
    });
}

// Iniciar automaticamente
if (slides.length > 1) {
    startAutoSlide();
} else {
    console.log('Apenas um slide, autoplay desativado');
}
// ===================== ANIMAÇÃO DE SCROLL (simples) =====================
// Você pode adicionar futuramente efeitos de fade-in com Intersection Observer