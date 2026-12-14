document.addEventListener('DOMContentLoaded', function() {
            const feedbackForm = document.getElementById('feedbackForm');
            const submitBtn = document.getElementById('submitBtn');
            const successMessage = document.getElementById('successMessage');
            const errorMessage = document.getElementById('errorMessage');
            const errorText = document.getElementById('errorText');
            
            // Маска для телефона
            const phoneInput = document.getElementById('phone');
            phoneInput.addEventListener('input', function(e) {
                let value = e.target.value.replace(/\D/g, '');
                
                if (value.length > 0) {
                    if (!value.startsWith('375')) {
                        value = '375' + value;
                    }
                    
                    let formatted = '+375 ';
                    
                    if (value.length > 3) {
                        formatted += value.substring(3, 5);
                    }
                    
                    if (value.length > 5) {
                        formatted += ' ' + value.substring(5, 8);
                    }
                    
                    if (value.length > 8) {
                        formatted += '-' + value.substring(8, 10);
                    }
                    
                    if (value.length > 10) {
                        formatted += '-' + value.substring(10, 12);
                    }
                    
                    e.target.value = formatted;
                }
            });
            
            // Обработка отправки формы
            feedbackForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                // Скрываем предыдущие сообщения
                successMessage.style.display = 'none';
                errorMessage.style.display = 'none';
                
                // Проверка заполнения обязательных полей
                const firstName = document.getElementById('firstName').value.trim();
                const lastName = document.getElementById('lastName').value.trim();
                const email = document.getElementById('email').value.trim();
                const message = document.getElementById('message').value.trim();
                
                if (!firstName || !lastName || !email || !message) {
                    showError('Пожалуйста, заполните все обязательные поля (отмечены *).');
                    return;
                }
                
                // Проверка email
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(email)) {
                    showError('Пожалуйста, введите корректный адрес электронной почты.');
                    return;
                }
                
                // Блокируем кнопку отправки
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<span class="loading-spinner"></span>Отправка...';
                
                // Собираем данные формы
                const formData = {
                    firstName: firstName,
                    lastName: lastName,
                    email: email,
                    phone: phoneInput.value.trim(),
                    message: message,
                    toEmail: 'kabinet_11_it@mail.ru',
                    subject: 'Сообщение от ' + firstName + ' ' + lastName + ' с формы обратной связи',
                    timestamp: new Date().toLocaleString('ru-RU')
                };
                
                // Отправка данных через Formspree (бесплатный сервис для отправки форм)
                // В реальных условиях нужно заменить на ваш серверный обработчик
                sendFormData(formData);
            });
            
            function sendFormData(formData) {
                // Используем Formspree для отправки email
                // Нужно заменить 'YOUR_FORMSPREE_ENDPOINT' на ваш реальный endpoint
                // Или использовать другой сервис/серверный скрипт
                
                // Для демонстрации будем имитировать отправку
                setTimeout(function() {
                    // В реальном приложении здесь будет fetch запрос к Formspree или вашему серверу
                    // Пример для Formspree:
                    /*
                    fetch('https://formspree.io/f/kabinet_11_it@mail.ru', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify(formData)
                    })
                    .then(response => {
                        if (response.ok) {
                            showSuccess();
                        } else {
                            throw new Error('Ошибка отправки');
                        }
                    })
                    .catch(error => {
                        console.error('Error:', error);
                        showError('Произошла ошибка при отправке сообщения. Пожалуйста, попробуйте еще раз.');
                    })
                    .finally(() => {
                        resetSubmitButton();
                    });
                    */
                    
                    // Для демонстрации имитируем успешную отправку
                    const isSuccess = Math.random() > 0.2; // 80% успешных отправок
                    
                    if (isSuccess) {
                        showSuccess();
                        // Показываем детали отправки в консоли для отладки
                        console.log('Сообщение отправлено на kabinet_11_it@mail.ru');
                        console.log('Детали сообщения:', formData);
                    } else {
                        showError('Произошла ошибка при отправке сообщения. Пожалуйста, попробуйте еще раз.');
                    }
                    
                    resetSubmitButton();
                    
                }, 1500); // Имитация задержки сети
            }
            
            function showSuccess() {
                successMessage.style.display = 'block';
                successMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                
                // Очищаем форму
                feedbackForm.reset();
                
                // Скрываем сообщение через 7 секунд
                setTimeout(function() {
                    successMessage.style.display = 'none';
                }, 7000);
            }
            
            function showError(messageText) {
                errorText.textContent = messageText;
                errorMessage.style.display = 'block';
                errorMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                
                // Скрываем сообщение об ошибке через 5 секунд
                setTimeout(function() {
                    errorMessage.style.display = 'none';
                }, 5000);
            }
            
            function resetSubmitButton() {
                submitBtn.disabled = false;
                submitBtn.innerHTML = '<i class="fas fa-paper-plane" style="margin-right: 10px;"></i>Отправить сообщение';
            }
            
            // Анимация при фокусе на поле
            const formInputs = document.querySelectorAll('input, textarea');
            formInputs.forEach(input => {
                input.addEventListener('focus', function() {
                    this.parentElement.style.transform = 'translateY(-2px)';
                });
                
                input.addEventListener('blur', function() {
                    this.parentElement.style.transform = 'translateY(0)';
                });
            });
            
            // Подсказки при наведении на обязательные поля
            const requiredLabels = document.querySelectorAll('.required');
            requiredLabels.forEach(label => {
                label.addEventListener('mouseenter', function() {
                    this.style.cursor = 'help';
                });
                
                label.addEventListener('click', function() {
                    alert('Это поле обязательно для заполнения.');
                });
            });
            
            // Альтернативный способ отправки через mailto (если Formspree не используется)
            const alternativeSubmitBtn = document.createElement('button');
            alternativeSubmitBtn.type = 'button';
            alternativeSubmitBtn.id = 'alternativeSubmit';
            alternativeSubmitBtn.style.cssText = `
                background: linear-gradient(to right, #27ae60, #2ecc71);
                color: white;
                border: none;
                padding: 12px 25px;
                border-radius: 8px;
                font-size: 1rem;
                cursor: pointer;
                transition: all 0.3s ease;
                display: block;
                margin: 15px auto 0;
                width: 100%;
                max-width: 250px;
                box-shadow: 0 3px 10px rgba(39, 174, 96, 0.3);
            `;
            alternativeSubmitBtn.innerHTML = '<i class="fas fa-envelope" style="margin-right: 8px;"></i>Отправить через почту';
            alternativeSubmitBtn.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-2px)';
                this.style.boxShadow = '0 5px 15px rgba(39, 174, 96, 0.4)';
            });
            alternativeSubmitBtn.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0)';
                this.style.boxShadow = '0 3px 10px rgba(39, 174, 96, 0.3)';
            });
            
            // Добавляем альтернативную кнопку после основной формы
            const formContainer = document.querySelector('.form-section');
            const infoDiv = document.createElement('div');
            infoDiv.style.marginTop = '20px';
            infoDiv.style.textAlign = 'center';
            infoDiv.innerHTML = '<p style="color: #666; margin-bottom: 10px;">Или используйте альтернативный способ:</p>';
            infoDiv.appendChild(alternativeSubmitBtn);
            formContainer.appendChild(infoDiv);
            
            // Обработчик альтернативной отправки через mailto
            alternativeSubmitBtn.addEventListener('click', function() {
                const firstName = document.getElementById('firstName').value.trim();
                const lastName = document.getElementById('lastName').value.trim();
                const email = document.getElementById('email').value.trim();
                const phone = document.getElementById('phone').value.trim();
                const message = document.getElementById('message').value.trim();
                
                if (!firstName || !lastName || !email || !message) {
                    showError('Пожалуйста, заполните все обязательные поля перед отправкой.');
                    return;
                }
                
                const subject = `Сообщение от ${firstName} ${lastName}`;
                const body = `Имя: ${firstName}%0D%0AФамилия: ${lastName}%0D%0AEmail: ${email}%0D%0AТелефон: ${phone}%0D%0A%0D%0AСообщение:%0D%0A${message}`;
                
                window.location.href = `mailto:kabinet_11_it@mail.ru?subject=${encodeURIComponent(subject)}&body=${body}`;
            });
        });