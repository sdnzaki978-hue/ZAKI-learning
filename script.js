// ==========================================
// ZAKI - ملف JavaScript الرئيسي
// ==========================================

// Mobile Menu للقائمة في الموبايل
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mainNav = document.getElementById('mainNav');

if (mobileMenuBtn && mainNav) {
    mobileMenuBtn.addEventListener('click', function() {
        mobileMenuBtn.classList.toggle('active');
        mainNav.classList.toggle('active');
    });

    document.querySelectorAll('nav a').forEach(function(link) {
        link.addEventListener('click', function() {
            mobileMenuBtn.classList.remove('active');
            mainNav.classList.remove('active');
        });
    });
}

// ==========================================
// كود خاص بصفحة Apps.html فقط
// ==========================================
if (document.querySelector('.buy-button')) {
    
    // الروابط
    var INSTAGRAM_LINK = "https://www.instagram.com/sdnz.aki978/";
    var PHOTOPEA_LINK = "https://www.photopea.com";
    var DAVINCI_LINK = "https://www.blackmagicdesign.com/products/davinciresolve";
    
    // بعد تحميل الصفحة
    window.addEventListener('load', function() {
        
        // أزرار الشراء
        var buyButtons = document.querySelectorAll('.buy-button');
        
        buyButtons.forEach(function(button) {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                
                // التحقق إذا كان الزر للتطبيقات المجانية
                if (this.classList.contains('free')) {
                    var appCard = this.closest('.app-card');
                    var appTitle = appCard.querySelector('.app-title').textContent;
                    
                    // فتح الرابط المناسب
                    if (appTitle.indexOf('Photopea') !== -1) {
                        window.open(PHOTOPEA_LINK, '_blank');
                    } else if (appTitle.indexOf('DaVinci') !== -1) {
                        window.open(DAVINCI_LINK, '_blank');
                    }
                } else {
                    // فتح الإنستغرام للتطبيقات المدفوعة
                    window.open(INSTAGRAM_LINK, '_blank');
                }
            });
        });
        
        // زر العرض الكبير في الأسفل
        var ctaButton = document.querySelector('.cta-big-button');
        if (ctaButton) {
            ctaButton.addEventListener('click', function(e) {
                e.preventDefault();
                window.open(INSTAGRAM_LINK, '_blank');
            });
        }
        
    });
    
    // تأثيرات الأنيميشن للكروت
    var appCards = document.querySelectorAll('.app-card');
    appCards.forEach(function(card, index) {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        
        setTimeout(function() {
            card.style.transition = 'all 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 50);
    });
    
    console.log('💎 ZAKI Apps Store Loaded Successfully!');
}

// ============================================
// كود تحسين أداء الموقع للأجهزة الضعيفة
// ============================================

(function() {
    'use strict';

    // 1. كشف الجهاز الضعيف
    function isLowEndDevice() {
        // فحص عدد النوى
        const cores = navigator.hardwareConcurrency || 1;
        
        // فحص الذاكرة (إذا كانت متاحة)
        const memory = navigator.deviceMemory || 4;
        
        // فحص نوع الاتصال
        const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
        const slowConnection = connection && (connection.effectiveType === 'slow-2g' || connection.effectiveType === '2g');
        
        // الجهاز ضعيف إذا: أقل من 4 أنوية أو أقل من 4GB رام أو اتصال بطيء
        return cores < 4 || memory < 4 || slowConnection;
    }

    // 2. تفعيل الوضع الخفيف
    if (isLowEndDevice()) {
        document.documentElement.classList.add('low-performance-mode');
        console.log('🚀 تم تفعيل الوضع الخفيف للأجهزة الضعيفة');
    }

    // 3. تقليل الرسوم المتحركة
    const style = document.createElement('style');
    style.textContent = `
        /* تقليل الحركات للأجهزة الضعيفة */
        .low-performance-mode * {
            animation-duration: 0.3s !important;
            transition-duration: 0.3s !important;
        }
        
        /* إيقاف الحركات المعقدة */
        .low-performance-mode *::before,
        .low-performance-mode *::after {
            animation: none !important;
        }
        
        /* تقليل الظلال والتأثيرات */
        .low-performance-mode * {
            box-shadow: none !important;
            text-shadow: none !important;
            filter: none !important;
            backdrop-filter: none !important;
        }
        
        /* إزالة التأثيرات المعقدة */
        .low-performance-mode body::before,
        .low-performance-mode body::after {
            display: none !important;
        }
    `;
    document.head.appendChild(style);

    // 4. تحميل الصور بشكل كسول (Lazy Loading)
    if ('IntersectionObserver' in window) {
        const images = document.querySelectorAll('img[data-src]');
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    observer.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    }

    // 5. تأجيل تحميل الجافاسكريبت غير الضروري
    window.addEventListener('load', function() {
        // تحميل السكريبتات غير الضرورية بعد تحميل الصفحة
        const deferredScripts = document.querySelectorAll('script[data-defer]');
        deferredScripts.forEach(script => {
            const newScript = document.createElement('script');
            newScript.src = script.dataset.defer;
            document.body.appendChild(newScript);
        });
    });

    // 6. تقليل عدد الجزيئات المتحركة
    window.addEventListener('DOMContentLoaded', function() {
        if (isLowEndDevice()) {
            // إزالة معظم الجزيئات المتحركة
            const particles = document.querySelectorAll('.particle');
            particles.forEach((particle, index) => {
                if (index > 5) { // الإبقاء على 5 جزيئات فقط
                    particle.remove();
                }
            });
        }
    });

    // 7. تحسين الأحداث (Event Throttling)
    function throttle(func, delay) {
        let lastCall = 0;
        return function(...args) {
            const now = new Date().getTime();
            if (now - lastCall < delay) return;
            lastCall = now;
            return func(...args);
        };
    }

    // تطبيق throttle على أحداث scroll و resize
    const originalAddEventListener = EventTarget.prototype.addEventListener;
    EventTarget.prototype.addEventListener = function(type, listener, options) {
        if (isLowEndDevice() && (type === 'scroll' || type === 'resize' || type === 'mousemove')) {
            listener = throttle(listener, 100);
        }
        return originalAddEventListener.call(this, type, listener, options);
    };

    // 8. تقليل جودة الرسومات
    if (isLowEndDevice()) {
        // تقليل جودة canvas إذا وجد
        const canvases = document.querySelectorAll('canvas');
        canvases.forEach(canvas => {
            const ctx = canvas.getContext('2d');
            if (ctx) {
                ctx.imageSmoothingEnabled = false;
            }
        });
    }

    // 9. تنظيف الذاكرة
    setInterval(() => {
        if (isLowEndDevice() && typeof window.gc === 'function') {
            window.gc();
        }
    }, 30000); // كل 30 ثانية

    // 10. إظهار رسالة للمستخدم (اختياري)
    if (isLowEndDevice()) {
        console.log('⚡ تم تحسين الموقع لجهازك تلقائياً');
        
        // يمكنك إظهار إشعار للمستخدم (اختياري)
        /*
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            background: #00ff88;
            color: #000;
            padding: 15px 25px;
            border-radius: 10px;
            font-weight: bold;
            z-index: 9999;
            animation: fadeIn 0.5s;
        `;
        notification.textContent = '⚡ تم تفعيل الوضع الخفيف';
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'fadeOut 0.5s';
            setTimeout(() => notification.remove(), 500);
        }, 3000);
        */
    }

    // 11. تعطيل الرسوم المتحركة بناءً على إعدادات المتصفح
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (prefersReducedMotion.matches) {
        document.documentElement.classList.add('reduce-motion');
        const motionStyle = document.createElement('style');
        motionStyle.textContent = `
            .reduce-motion * {
                animation: none !important;
                transition: none !important;
            }
        `;
        document.head.appendChild(motionStyle);
    }

    // 12. ضغط وتحسين الخطوط
    if (isLowEndDevice()) {
        // تحميل نسخة أخف من الخطوط
        document.fonts.ready.then(() => {
            console.log('✅ تم تحميل الخطوط بنجاح');
        });
    }

})();


