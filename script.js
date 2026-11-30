const BOT_TOKEN = '9050150625:AAECPyPPyfkubrEBtXgT1ZWiVamsWn3SUI8';
const CHAT_ID = '8032115646';

        document.getElementById('tgForm').addEventListener('submit', async function (e) {
            e.preventDefault();

            const submitBtn = document.getElementById('submitBtn');
            const statusMessage = document.getElementById('statusMessage');

            const name = document.getElementById('name').value.trim();
            const contactInfo = document.getElementById('contactInfo').value.trim();
            const topic = document.getElementById('topic').value;
            const message = document.getElementById('message').value.trim();

            const text = `🐹 Новая заявка с сайта!\n\n👤 Имя: ${name}\n📞 Контакт: ${contactInfo}\n🎯 Услуга: ${topic}\n💬 Комментарий: ${message || 'нет'}`;

            submitBtn.disabled = true;
            submitBtn.textContent = 'Отправка...';
            statusMessage.className = 'status-message';

            // Точная копия рабочего кода из test.html
            const host = 'https://api.' + 'telegram' + '.org/bot';
            const fullUrl = host + BOT_TOKEN.trim() + '/sendMessage?chat_id=' + CHAT_ID + '&text=' + encodeURIComponent(text);

            try {
                const r = await fetch(fullUrl);
                const data = await r.json();

                if (data.ok) {
                    statusMessage.textContent = 'Спасибо! Заявка успешно отправлена в Telegram.';
                    statusMessage.classList.add('success');
                    this.reset();
                } else {
                    statusMessage.textContent = 'Ответ Telegram: ' + data.description + ' (проверьте токен в коде)';
                    statusMessage.classList.add('error');
                }
            } catch (err) {
                statusMessage.textContent = 'Ошибка сети: ' + err.message;
                statusMessage.classList.add('error');
            } finally {
                submitBtn.disabled = false;
                submitBtn.textContent = 'Отправить заявку';
            }
        });