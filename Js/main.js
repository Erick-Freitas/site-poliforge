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

// Event listeners
nextBtn.addEventListener('click', () => {
    nextSlide();
    resetAutoSlide();
});

prevBtn.addEventListener('click', () => {
    prevSlide();
    resetAutoSlide();
});

// Clique nos pontos
dots.forEach(dot => {
    dot.addEventListener('click', () => {
        goToSlide(parseInt(dot.dataset.slide));
        resetAutoSlide();
    });
});

// Autoplay (opcional, mas recomendado)
function startAutoSlide() {
    autoSlideInterval = setInterval(nextSlide, 5000); // troca a cada 5s
}

function resetAutoSlide() {
    clearInterval(autoSlideInterval);
    startAutoSlide();
}

// Inicia
startAutoSlide();
// ===================== ANIMAÇÃO DE SCROLL (simples) =====================
// Você pode adicionar futuramente efeitos de fade-in com Intersection Observer