document.addEventListener('DOMContentLoaded', function() {
            // Обработчики для переключения вкладок
            const tabs = document.querySelectorAll('.tab');
            const tabContents = document.querySelectorAll('.tab-content');
            
            tabs.forEach(tab => {
                tab.addEventListener('click', function() {
                    // Удаляем активный класс у всех вкладок и содержимого
                    tabs.forEach(t => t.classList.remove('active'));
                    tabContents.forEach(content => content.classList.remove('active'));
                    
                    // Добавляем активный класс текущей вкладке
                    this.classList.add('active');
                    
                    // Находим соответствующее содержимое и делаем его активным
                    const tabId = this.getAttribute('data-tab');
                    const activeContent = document.getElementById(tabId);
                    activeContent.classList.add('active');
                });
            });
            
            // Обработчики для раскрывающихся элементов внутри вкладок
            const itemHeaders = document.querySelectorAll('.item-header');
            
            itemHeaders.forEach(header => {
                header.addEventListener('click', function() {
                    // Закрываем все остальные элементы в той же вкладке
                    const parentTab = this.closest('.tab-content');
                    if (parentTab) {
                        const otherHeaders = parentTab.querySelectorAll('.item-header');
                        otherHeaders.forEach(otherHeader => {
                            if (otherHeader !== this) {
                                otherHeader.classList.remove('active');
                                const otherDetails = otherHeader.nextElementSibling;
                                otherDetails.classList.remove('active');
                            }
                        });
                    }
                    
                    // Переключаем текущий элемент
                    this.classList.toggle('active');
                    const details = this.nextElementSibling;
                    details.classList.toggle('active');
                });
            });
            
            // Автоматическое открытие первого элемента в первой вкладке для наглядности
            setTimeout(() => {
                const firstItemHeader = document.querySelector('.item-header');
                if (firstItemHeader) {
                    firstItemHeader.click();
                }
            }, 300);
        });