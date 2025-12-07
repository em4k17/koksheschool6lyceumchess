// Бургер-меню
document.addEventListener('DOMContentLoaded', function() {
    const burgerMenu = document.getElementById('burgerMenu');
    const navMenu = document.getElementById('navMenu');

    if (burgerMenu && navMenu) {
        burgerMenu.addEventListener('click', function() {
            burgerMenu.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Закрытие меню при клике на ссылку
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                burgerMenu.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });

        // Закрытие меню при клике вне его
        document.addEventListener('click', function(e) {
            if (!burgerMenu.contains(e.target) && !navMenu.contains(e.target)) {
                burgerMenu.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    }

    // Слайдер на главной странице
    const sliderContainer = document.querySelector('.slider-container');
    if (sliderContainer) {
        const slides = document.querySelectorAll('.slide');
        const dots = document.querySelectorAll('.dot');
        let currentSlide = 0;

        function showSlide(index) {
            slides.forEach(slide => slide.classList.remove('active'));
            dots.forEach(dot => dot.classList.remove('active'));
            
            if (slides[index]) {
                slides[index].classList.add('active');
            }
            if (dots[index]) {
                dots[index].classList.add('active');
            }
        }

        function nextSlide() {
            currentSlide = (currentSlide + 1) % slides.length;
            showSlide(currentSlide);
        }

        // Автоматическое переключение слайдов
        setInterval(nextSlide, 4000);

        // Переключение по клику на точки
        dots.forEach((dot, index) => {
            dot.addEventListener('click', function() {
                currentSlide = index;
                showSlide(currentSlide);
            });
        });

        // Инициализация первого слайда
        showSlide(0);

        // Кнопки навигации
        const prevButton = document.getElementById('prevSlide');
        const nextButton = document.getElementById('nextSlide');

        if (prevButton) {
            prevButton.addEventListener('click', function() {
                currentSlide = (currentSlide - 1 + slides.length) % slides.length;
                showSlide(currentSlide);
            });
        }

        if (nextButton) {
            nextButton.addEventListener('click', function() {
                nextSlide();
            });
        }
    }

    // Тест для родителей
    const quizContainer = document.getElementById('quiz-container');
    if (quizContainer) {
        const questions = document.querySelectorAll('.question');
        const answerButtons = document.querySelectorAll('.answer-btn');
        const quizResult = document.getElementById('quiz-result');
        const resultText = document.getElementById('result-text');
        let currentQuestion = 0;
        let score = 0;

        function showQuestion(index) {
            questions.forEach(question => question.classList.remove('active'));
            if (questions[index]) {
                questions[index].classList.add('active');
            }
        }

        function showResult() {
            quizContainer.style.display = 'none';
            quizResult.style.display = 'block';

            let resultMessage;
            if (score >= 12) {
                resultMessage = "У вашего ребёнка есть способности к шахматам! Он проявляет интерес к логическим задачам, умеет концентрироваться и любит учиться новому. Шахматы помогут развить его интеллектуальные способности и научат стратегическому мышлению.";
            } else if (score >= 8) {
                resultMessage = "Нужно попробовать — возможно, ему понравится. У вашего ребёнка есть потенциал для шахмат. Регулярные занятия помогут раскрыть его способности и развить интерес к этой увлекательной игре.";
            } else {
                resultMessage = "У вас всё получится — главное начать. Каждый ребёнок уникален, и шахматы могут стать для него отличным способом развить логическое мышление, научиться принимать решения и улучшить концентрацию.";
            }

            resultText.textContent = resultMessage;
        }

        answerButtons.forEach(button => {
            button.addEventListener('click', function() {
                const value = parseInt(this.getAttribute('data-value'));
                score += value;
                
                currentQuestion++;
                if (currentQuestion < questions.length) {
                    showQuestion(currentQuestion);
                } else {
                    showResult();
                }
            });
        });

        // Инициализация первого вопроса
        if (questions.length > 0) {
            showQuestion(0);
        }
    }

    // Плавная прокрутка к якорям
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Анимация при скролле
    function animateOnScroll() {
        const elements = document.querySelectorAll('.trainer-card, .player-card, .achievement-item, .stat-card');
        
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < window.innerHeight - elementVisible) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    }

    // Установка начального состояния для анимации
    const animatedElements = document.querySelectorAll('.trainer-card, .player-card, .achievement-item, .stat-card');
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });

    // Запуск анимации при скролле
    window.addEventListener('scroll', animateOnScroll);
    animateOnScroll(); // Проверка при загрузке

    // Добавление эффекта при наведении на шахматные фигуры
    const chessPieces = document.querySelectorAll('.piece');
    chessPieces.forEach(piece => {
        piece.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.1)';
        });
        
        piece.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Параллакс эффект для видео-фона
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const parallax = document.querySelector('.hero-video');
        if (parallax) {
            const speed = scrolled * 0.5;
            parallax.style.transform = `translateY(${speed}px)`;
        }
    });

    // Динамическое обновление года в футере
    const currentYear = new Date().getFullYear();
    const footerText = document.querySelector('.footer p');
    if (footerText) {
        footerText.innerHTML = `© ${currentYear} Koskhe-School 6 Lyceum Chess. Все права защищены.`;
    }

    console.log('Koskhe-School 6 Lyceum Chess - сайт успешно загружен!');
});