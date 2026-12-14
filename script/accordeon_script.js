
        document.addEventListener('DOMContentLoaded', function() {
            // Обработчики для заголовков аккордеона
            const accordionHeaders = document.querySelectorAll('.accordion-header');
            
            accordionHeaders.forEach(header => {
                header.addEventListener('click', function() {
                    // Закрываем все остальные элементы аккордеона
                    accordionHeaders.forEach(otherHeader => {
                        if (otherHeader !== this) {
                            otherHeader.classList.remove('active');
                            const otherContent = otherHeader.nextElementSibling;
                            otherContent.classList.remove('active');
                        }
                    });
                    
                    // Переключаем текущий элемент
                    this.classList.toggle('active');
                    const content = this.nextElementSibling;
                    content.classList.toggle('active');
                });
            });
            
            // Обработчики для вложенных элементов
            const contentHeaders = document.querySelectorAll('.content-header');
            
            contentHeaders.forEach(header => {
                header.addEventListener('click', function() {
                    // Закрываем все остальные вложенные элементы в той же секции
                    const parentList = this.closest('.content-list');
                    if (parentList) {
                        const otherHeaders = parentList.querySelectorAll('.content-header');
                        otherHeaders.forEach(otherHeader => {
                            if (otherHeader !== this) {
                                otherHeader.classList.remove('active');
                                const otherDetails = otherHeader.nextElementSibling;
                                otherDetails.classList.remove('active');
                            }
                        });
                    }
                    
                    // Переключаем текущий вложенный элемент
                    this.classList.toggle('active');
                    const details = this.nextElementSibling;
                    details.classList.toggle('active');
                });
            });
            
            // Автоматическое открытие первого элемента аккордеона для наглядности
            if (accordionHeaders.length > 0) {
                accordionHeaders[0].click();
                
                // Автоматическое открытие первого вложенного элемента
                setTimeout(() => {
                    const firstContentHeader = document.querySelector('.content-header');
                    if (firstContentHeader) {
                        firstContentHeader.click();
                    }
                }, 300);
            }
        });
    