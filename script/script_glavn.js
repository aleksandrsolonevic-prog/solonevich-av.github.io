
        // Мобильное меню
        const mobileToggle = document.getElementById('mobileToggle');
        const navMenu = document.getElementById('navMenu');
        const dropdowns = document.querySelectorAll('.dropdown');
        
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            mobileToggle.innerHTML = navMenu.classList.contains('active') 
                ? '<i class="fas fa-times"></i>' 
                : '<i class="fas fa-bars"></i>';
        });
        
        // Выпадающее меню для мобильных устройств
        dropdowns.forEach(dropdown => {
            const link = dropdown.querySelector('.nav-link');
            const menu = dropdown.querySelector('.dropdown-menu');
            
            link.addEventListener('click', (e) => {
                if (window.innerWidth <= 768) {
                    e.preventDefault();
                    e.stopPropagation();
                    menu.classList.toggle('active');
                    
                    // Поворот иконки стрелки
                    const icon = link.querySelector('i');
                    if (icon) {
                        icon.style.transform = menu.classList.contains('active') 
                            ? 'rotate(180deg)' 
                            : 'rotate(0deg)';
                    }
                }
            });
        });
        
        // Закрытие мобильного меню при клике вне его
        document.addEventListener('click', (e) => {
            if (window.innerWidth <= 768 && !e.target.closest('.nav-container')) {
                navMenu.classList.remove('active');
                mobileToggle.innerHTML = '<i class="fas fa-bars"></i>';
                
                // Закрытие всех выпадающих меню
                document.querySelectorAll('.dropdown-menu').forEach(menu => {
                    menu.classList.remove('active');
                });
                
                // Сброс иконок стрелок
                document.querySelectorAll('.dropdown .nav-link i').forEach(icon => {
                    icon.style.transform = 'rotate(0deg)';
                });
            }
        });
        
        // Подсветка активного пункта меню
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                // Для пунктов выпадающего меню не снимаем активность с родительского пункта
                if (!this.parentElement.parentElement.classList.contains('dropdown-menu')) {
                    navLinks.forEach(l => l.classList.remove('active'));
                }
                this.classList.add('active');
                
                // Закрытие мобильного меню после выбора
                if (window.innerWidth <= 768) {
                    navMenu.classList.remove('active');
                    mobileToggle.innerHTML = '<i class="fas fa-bars"></i>';
                }
            });
        });
        
        // Слайдер
        const slider = document.getElementById('slider');
        const slides = document.querySelectorAll('.slide');
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        const sliderDots = document.getElementById('sliderDots');
        
        let currentSlide = 0;
        const slideCount = slides.length;
        
        // Создание точек для слайдера
        for (let i = 0; i < slideCount; i++) {
            const dot = document.createElement('button');
            dot.classList.add('slider-dot');
            if (i === 0) dot.classList.add('active');
            dot.setAttribute('data-slide', i);
            dot.addEventListener('click', () => goToSlide(i));
            sliderDots.appendChild(dot);
        }
        
        const dots = document.querySelectorAll('.slider-dot');
        
        function updateSlider() {
            slider.style.transform = `translateX(-${currentSlide * 100}%)`;
            
            // Обновление активной точки
            dots.forEach((dot, index) => {
                dot.classList.toggle('active', index === currentSlide);
            });
        }
        
        function goToSlide(slideIndex) {
            currentSlide = slideIndex;
            updateSlider();
        }
        
        function nextSlide() {
            currentSlide = (currentSlide + 1) % slideCount;
            updateSlider();
        }
        
        function prevSlide() {
            currentSlide = (currentSlide - 1 + slideCount) % slideCount;
            updateSlider();
        }
        
        nextBtn.addEventListener('click', nextSlide);
        prevBtn.addEventListener('click', prevSlide);
        
        // Автоматическая смена слайдов каждые 10 секунд
        let slideInterval = setInterval(nextSlide, 10000);
        
        // Остановка автопрокрутки при наведении на слайдер
        sliderContainer.addEventListener('mouseenter', () => {
            clearInterval(slideInterval);
        });
        
        sliderContainer.addEventListener('mouseleave', () => {
            slideInterval = setInterval(nextSlide, 5000);
        });
        
        // Эффект переворота карточек для мобильных устройств
        const sectionCards = document.querySelectorAll('.section-card');
        
        sectionCards.forEach(card => {
            // Для мобильных устройств заменяем hover на click
            if (window.innerWidth <= 768) {
                let isFlipped = false;
                
                card.addEventListener('click', function() {
                    const front = this.querySelector('.card-front');
                    const back = this.querySelector('.card-back');
                    
                    if (!isFlipped) {
                        front.style.transform = 'rotateY(-180deg)';
                        back.style.transform = 'rotateY(0deg)';
                    } else {
                        front.style.transform = 'rotateY(0deg)';
                        back.style.transform = 'rotateY(180deg)';
                    }
                    
                    isFlipped = !isFlipped;
                });
            }
        });
    