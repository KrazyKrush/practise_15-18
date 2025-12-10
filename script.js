// script.js - Только навигация и формы

document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initForms();
    console.log('Основной скрипт загружен');
});

function initNavigation() {
    const navToggle = document.querySelector('.nav-toggle');
    const nav = document.querySelector('#main-nav');
    
    if (!navToggle || !nav) return;
    
    navToggle.addEventListener('click', function() {
        const isExpanded = this.getAttribute('aria-expanded') === 'true';
        this.setAttribute('aria-expanded', !isExpanded);
        
        if (window.innerWidth <= 768) {
            if (isExpanded) {
                nav.style.transform = 'translateY(-100%)';
                nav.style.opacity = '0';
                nav.style.visibility = 'hidden';
            } else {
                nav.style.transform = 'translateY(0)';
                nav.style.opacity = '1';
                nav.style.visibility = 'visible';
            }
        }
    });
    
    // Закрытие при клике вне меню
    document.addEventListener('click', function(e) {
        if (window.innerWidth <= 768 && 
            navToggle.getAttribute('aria-expanded') === 'true' &&
            !nav.contains(e.target) && 
            !navToggle.contains(e.target)) {
            
            navToggle.setAttribute('aria-expanded', 'false');
            nav.style.transform = 'translateY(-100%)';
            nav.style.opacity = '0';
            nav.style.visibility = 'hidden';
        }
    });
    
    // Закрытие по Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && 
            window.innerWidth <= 768 && 
            navToggle.getAttribute('aria-expanded') === 'true') {
            
            navToggle.setAttribute('aria-expanded', 'false');
            nav.style.transform = 'translateY(-100%)';
            nav.style.opacity = '0';
            nav.style.visibility = 'hidden';
            navToggle.focus();
        }
    });
}

function initForms() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            
            // Имитация отправки
            submitBtn.textContent = 'Отправка...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                submitBtn.textContent = 'Отправлено!';
                submitBtn.style.backgroundColor = 'var(--color-success)';
                
                setTimeout(() => {
                    this.reset();
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                    submitBtn.style.backgroundColor = '';
                    
                    // Простое сообщение
                    alert('Форма успешно отправлена!');
                }, 1500);
            }, 1000);
        });
    });
}