// registr.js - Система записи для барбершопа Hohloma

document.addEventListener('DOMContentLoaded', function() {
    // Мастера барбершопа
    const masters = [
        { id: 1, name: "Алексей", specialization: "Мужские стрижки" },
        { id: 2, name: "Дмитрий", specialization: "Бороды и усы" },
        { id: 3, name: "Михаил", specialization: "Детские стрижки" }
    ];

    // Создаем модальное окно
    createModal();

    // Назначаем обработчики на все кнопки "Записаться"
    const bookButtons = document.querySelectorAll('button, a');
    bookButtons.forEach(button => {
        if (button.textContent.includes('Записаться') || button.textContent.includes('записаться')) {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                openModal();
            });
        }
    });

    function createModal() {
        const modalHTML = `
        <div id="bookingModal" class="booking-modal" style="display: none;">
            <div class="booking-modal-content">
                <span class="booking-close">&times;</span>
                <h2>Запись на стрижку</h2>
                <form id="bookingForm">
                    <div class="form-group">
                        <label for="clientName">ФИО:</label>
                        <input type="text" id="clientName" name="clientName" required placeholder="Иванов Иван Иванович">
                    </div>
                    
                    <div class="form-group">
                        <label for="clientEmail">Email:</label>
                        <input type="email" id="clientEmail" name="clientEmail" required placeholder="ivanov@example.com">
                    </div>
                    
                    <div class="form-group">
                        <label for="masterSelect">Выберите мастера:</label>
                        <select id="masterSelect" name="master" required>
                            <option value="">-- Выберите мастера --</option>
                            ${masters.map(master => 
                                `<option value="${master.id}">${master.name} - ${master.specialization}</option>`
                            ).join('')}
                        </select>
                    </div>
                    
                    <div class="form-group">
                        <label for="bookingDate">Дата записи:</label>
                        <input type="date" id="bookingDate" name="bookingDate" required min="${getTomorrowDate()}">
                    </div>
                    
                    <div class="form-group">
                        <label for="bookingTime">Время:</label>
                        <select id="bookingTime" name="bookingTime" required>
                            <option value="">-- Выберите время --</option>
                            ${generateTimeSlots()}
                        </select>
                    </div>
                    
                    <button type="submit" class="submit-btn">Подтвердить запись</button>
                </form>
            </div>
        </div>
        `;

        document.body.insertAdjacentHTML('beforeend', modalHTML);


        addStyles();

        // Назначаем обработчики событий
        const modal = document.getElementById('bookingModal');
        const closeBtn = document.querySelector('.booking-close');
        const form = document.getElementById('bookingForm');

        closeBtn.addEventListener('click', closeModal);
        modal.addEventListener('click', function(e) {
            if (e.target === modal) closeModal();
        });

        form.addEventListener('submit', handleFormSubmit);
    }

    function openModal() {
        const modal = document.getElementById('bookingModal');
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden'; // Блокируем прокрутку страницы
    }

    function closeModal() {
        const modal = document.getElementById('bookingModal');
        modal.style.display = 'none';
        document.body.style.overflow = 'auto'; // Восстанавливаем прокрутку
    }

    function handleFormSubmit(e) {
        e.preventDefault();
        
        const formData = {
            name: document.getElementById('clientName').value,
            email: document.getElementById('clientEmail').value,
            master: document.getElementById('masterSelect').value,
            masterName: document.getElementById('masterSelect').selectedOptions[0].text,
            date: document.getElementById('bookingDate').value,
            time: document.getElementById('bookingTime').value,
            timestamp: new Date().toISOString()
        };

        // Сохраняем в localStorage
        saveBooking(formData);
        
        // Показываем подтверждение
        showConfirmation(formData);
        
        // Закрываем модальное окно
        setTimeout(closeModal, 2000);
    }

    function saveBooking(booking) {
        let bookings = JSON.parse(localStorage.getItem('hohlomaBookings')) || [];
        bookings.push(booking);
        localStorage.setItem('hohlomaBookings', JSON.stringify(bookings));
        
        console.log('Запись сохранена:', booking);
    }

    function showConfirmation(booking) {
        const form = document.getElementById('bookingForm');
        form.innerHTML = `
            <div class="confirmation-message">
                <h3>✅ Запись подтверждена!</h3>
                <p><strong>Клиент:</strong> ${booking.name}</p>
                <p><strong>Мастер:</strong> ${booking.masterName}</p>
                <p><strong>Дата:</strong> ${formatDate(booking.date)}</p>
                <p><strong>Время:</strong> ${booking.time}</p>
                <p>Ждем вас в барбершопе Hohloma!</p>
            </div>
        `;
    }

    function getTomorrowDate() {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        return tomorrow.toISOString().split('T')[0];
    }

    function generateTimeSlots() {
        const slots = [];
        const startHour = 10; // 10:00
        const endHour = 20;   // 20:00
        
        for (let hour = startHour; hour < endHour; hour++) {
            slots.push(`<option value="${hour}:00">${hour}:00</option>`);
            slots.push(`<option value="${hour}:30">${hour}:30</option>`);
        }
        
        return slots.join('');
    }

    function formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('ru-RU', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });
    }

    function addStyles() {
        const styles = `
        <style>
            .booking-modal {
                position: fixed;
                z-index: 1000;
                left: 0;
                top: 0;
                width: 100%;
                height: 100%;
                background-color: rgba(0,0,0,0.7);
            }

            .booking-modal-content {
                background-color: #1a1a1a;
                margin: 5% auto;
                padding: 30px;
                border-radius: 10px;
                width: 90%;
                max-width: 500px;
                position: relative;
                color: white;
                border: 2px solid #d4af37;
            }

            .booking-close {
                color: #d4af37;
                float: right;
                font-size: 28px;
                font-weight: bold;
                cursor: pointer;
                line-height: 1;
            }

            .booking-close:hover {
                color: #ffd700;
            }

            .booking-modal h2 {
                color: #d4af37;
                margin-bottom: 20px;
                text-align: center;
                font-family: 'Playfair Display', serif;
            }

            .form-group {
                margin-bottom: 20px;
            }

            .form-group label {
                display: block;
                margin-bottom: 5px;
                color: #d4af37;
                font-weight: bold;
            }

            .form-group input,
            .form-group select {
                width: 100%;
                padding: 10px;
                border: 1px solid #444;
                border-radius: 5px;
                background-color: #2a2a2a;
                color: white;
                font-size: 16px;
            }

            .form-group input:focus,
            .form-group select:focus {
                outline: none;
                border-color: #d4af37;
            }

            .submit-btn {
                width: 100%;
                padding: 12px;
                background: linear-gradient(45deg, #d4af37, #ffd700);
                color: #1a1a1a;
                border: none;
                border-radius: 5px;
                font-size: 18px;
                font-weight: bold;
                cursor: pointer;
                transition: transform 0.2s;
            }

            .submit-btn:hover {
                transform: translateY(-2px);
            }

            .confirmation-message {
                text-align: center;
                padding: 20px;
            }

            .confirmation-message h3 {
                color: #d4af37;
                margin-bottom: 15px;
            }

            @media (max-width: 768px) {
                .booking-modal-content {
                    margin: 10% auto;
                    width: 95%;
                    padding: 20px;
                }
            }
        </style>
        `;
        
        document.head.insertAdjacentHTML('beforeend', styles);
    }
});