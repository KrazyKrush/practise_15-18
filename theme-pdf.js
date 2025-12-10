// theme-pdf.js - Упрощённый и работающий скрипт темы и PDF

document.addEventListener('DOMContentLoaded', function() {
    console.log('Скрипт темы и PDF загружен');
    initTheme();
    initPDFExport();
});

// ===== ПЕРЕКЛЮЧЕНИЕ ТЕМЫ (ГАРАНТИРОВАННО РАБОТАЕТ) =====
function initTheme() {
    // Создаем кнопку
    const themeBtn = document.createElement('button');
    themeBtn.className = 'theme-toggle';
    themeBtn.innerHTML = '🌓';
    themeBtn.title = 'Переключить тему';
    themeBtn.setAttribute('aria-label', 'Переключить тему');
    
    // Вставляем в body
    document.body.appendChild(themeBtn);
    
    // Проверяем сохранённую тему
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    // Устанавливаем начальную тему
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
        setDarkTheme();
    } else {
        setLightTheme();
    }
    
    // Клик по кнопке
    themeBtn.addEventListener('click', function() {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        
        if (isDark) {
            setLightTheme();
        } else {
            setDarkTheme();
        }
    });
    
    // Функции установки тем
    function setDarkTheme() {
        document.documentElement.setAttribute('data-theme', 'dark');
        themeBtn.innerHTML = '☀️';
        themeBtn.title = 'Переключить на светлую тему';
        themeBtn.setAttribute('aria-label', 'Переключить на светлую тему');
        localStorage.setItem('theme', 'dark');
        console.log('Тёмная тема установлена');
    }
    
    function setLightTheme() {
        document.documentElement.removeAttribute('data-theme');
        themeBtn.innerHTML = '🌓';
        themeBtn.title = 'Переключить на тёмную тему';
        themeBtn.setAttribute('aria-label', 'Переключить на тёмную тему');
        localStorage.setItem('theme', 'light');
        console.log('Светлая тема установлена');
    }
    
    // Слушаем изменение системной темы
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function(e) {
        if (!localStorage.getItem('theme')) {
            if (e.matches) {
                setDarkTheme();
            } else {
                setLightTheme();
            }
        }
    });
}

// ===== PDF ЭКСПОРТ =====
function initPDFExport() {
    // Создаем кнопку PDF
    const pdfBtn = document.createElement('a');
    pdfBtn.className = 'pdf-button';
    pdfBtn.href = '#';
    pdfBtn.innerHTML = '📄';
    pdfBtn.title = 'Скачать страницу в PDF';
    pdfBtn.setAttribute('aria-label', 'Скачать страницу в PDF');
    
    // Вставляем в body
    document.body.appendChild(pdfBtn);
    
    // Обработчик клика
    pdfBtn.addEventListener('click', async function(e) {
        e.preventDefault();
        await exportToPDF();
    });
}

async function exportToPDF() {
    try {
        showMessage('Генерируем PDF...', 'info');
        
        // Загружаем библиотеки
        await loadScript('https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js');
        await loadScript('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js');
        
        // Скрываем кнопки на время генерации
        const buttons = document.querySelectorAll('.theme-toggle, .pdf-button');
        buttons.forEach(btn => btn.style.opacity = '0');
        
        // Делаем скриншот всей страницы
        const canvas = await html2canvas(document.body, {
            scale: 2,
            useCORS: true,
            logging: false,
            backgroundColor: getComputedStyle(document.documentElement)
                .getPropertyValue('--color-background').trim() || '#ffffff'
        });
        
        // Восстанавливаем кнопки
        buttons.forEach(btn => btn.style.opacity = '1');
        
        // Создаем PDF
        const { jsPDF } = window.jspdf;
        const pdf = new jsPDF({
            orientation: 'portrait',
            unit: 'mm',
            format: 'a4'
        });
        
        const imgData = canvas.toDataURL('image/png');
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
        
        pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
        
        // Имя файла
        const pageName = document.title.split('|')[0].trim();
        const fileName = `Крестин_Кирилл_${pageName}_ЭФБО-05-24_2025.pdf`;
        
        // Сохраняем
        pdf.save(fileName);
        
        showMessage('PDF успешно скачан!', 'success');
        
    } catch (error) {
        console.error('PDF ошибка:', error);
        showMessage('Ошибка при создании PDF', 'error');
        
        // Всегда восстанавливаем кнопки
        const buttons = document.querySelectorAll('.theme-toggle, .pdf-button');
        buttons.forEach(btn => btn.style.opacity = '1');
    }
}

function loadScript(src) {
    return new Promise((resolve, reject) => {
        // Если уже загружен
        if (document.querySelector(`script[src="${src}"]`)) {
            resolve();
            return;
        }
        
        const script = document.createElement('script');
        script.src = src;
        script.onload = resolve;
        script.onerror = reject;
        document.head.appendChild(script);
    });
}

function showMessage(text, type) {
    // Удаляем старое сообщение
    const oldMsg = document.querySelector('.temp-message');
    if (oldMsg) oldMsg.remove();
    
    // Создаем новое
    const msg = document.createElement('div');
    msg.className = `temp-message temp-message--${type}`;
    msg.textContent = text;
    msg.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 12px 20px;
        background: var(--color-surface);
        border: 2px solid var(--color-border);
        border-radius: 8px;
        z-index: 9999;
        font-size: 14px;
        box-shadow: var(--shadow-lg);
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(msg);
    
    // Автоудаление через 3 секунды
    setTimeout(() => {
        msg.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => msg.remove(), 300);
    }, 3000);
}

// Анимации для сообщений
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    .temp-message--success { border-left: 4px solid var(--color-success); }
    .temp-message--error { border-left: 4px solid var(--color-error); }
    .temp-message--info { border-left: 4px solid var(--color-primary); }
`;
document.head.appendChild(style);