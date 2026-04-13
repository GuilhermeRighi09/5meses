// --- LÓGICA DO BOTÃO DE ÁUDIO E TELA INICIAL ---
document.getElementById('play-button').addEventListener('click', function() {
    const audio = document.getElementById('bg-music');
    const startScreen = document.getElementById('start-screen');
    const mainContent = document.getElementById('main-content');
    
    // Tenta tocar o áudio
    audio.play().then(() => {
        // Se a música tocar, esconde a tela inicial e mostra o site
        startScreen.style.opacity = '0';
        setTimeout(() => {
            startScreen.style.visibility = 'hidden';
            mainContent.style.visibility = 'visible';
            mainContent.style.opacity = '1';
        }, 1000);
    }).catch(error => {
        console.log("Erro ao reproduzir áudio:", error);
        alert("Não foi possível reproduzir a música automaticamente, mas você pode continuar rolando a página.");
        startScreen.style.opacity = '0';
        setTimeout(() => {
            startScreen.style.visibility = 'hidden';
            mainContent.style.visibility = 'visible';
            mainContent.style.opacity = '1';
        }, 1000);
    });
});

// --- EFEITO DE PÉTALAS CAINDO ---
function createPetal() {
    const particle = document.createElement('div');
    particle.style.position = 'absolute';
    particle.style.zIndex = '0';
    particle.style.pointerEvents = 'none';
    
    // Elementos de romance (pétalas, brilhos, corações minúsculos)
    const elements = ['🌸', '✨', '🤍', '•'];
    const chosen = elements[Math.floor(Math.random() * elements.length)];
    particle.innerHTML = chosen;
    
    if(chosen === '•') {
        particle.style.color = '#d68787';
        particle.style.fontSize = Math.random() * 20 + 15 + 'px';
    } else {
        particle.style.fontSize = Math.random() * 15 + 10 + 'px';
    }
    
    // Nascem em cima e caem suavemente
    particle.style.left = Math.random() * 100 + 'vw';
    particle.style.top = '-50px';
    particle.style.opacity = Math.random() * 0.6 + 0.2; 
    
    const duration = Math.random() * 8000 + 5000; 
    const sway = Math.random() * 100 - 50; 
    
    particle.animate([
        { transform: 'translateY(0) translateX(0) rotate(0deg)', opacity: particle.style.opacity },
        { transform: `translateY(110vh) translateX(${sway}px) rotate(${Math.random() * 360}deg)`, opacity: 0 }
    ], {
        duration: duration,
        easing: 'linear',
        iterations: 1
    }).onfinish = () => particle.remove();

    document.getElementById('romance-particles-container').appendChild(particle);
}

setInterval(createPetal, 400);

// --- CONFIGURAÇÃO DO CARROSSEL (SWIPER) ---
var swiper = new Swiper(".mySwiper", {
    spaceBetween: 30,
    centeredSlides: true,
    grabCursor: true,
    loop: true,
    effect: "coverflow", // Dá um efeito 3D muito legal para as fotos
    coverflowEffect: {
        rotate: 5,
        stretch: 0,
        depth: 100,
        modifier: 2,
        slideShadows: false,
    },
    autoplay: {
        delay: 5000, // 5 segundos para ela ler a legenda de cada foto
        disableOnInteraction: false,
    },
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    }
});