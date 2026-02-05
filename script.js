// Apple-style animations avec Intersection Observer
document.addEventListener('DOMContentLoaded', function () {
    // Configuration de l'observer pour animations au scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
                // Une fois l'animation déclenchée, on arrête d'observer
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observer tous les éléments avec classes d'animation
    const animatedElements = document.querySelectorAll('.animate-on-scroll, .slide-left, .slide-right, .zoom-in');
    animatedElements.forEach(el => {
        observer.observe(el);
    });

    // Parallax effect premium pour le header
    let ticking = false;
    function updateParallax() {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        const heroSection = document.querySelector('.hero-gradient');

        if (heroSection) {
            heroSection.style.transform = `translateY(${rate}px)`;
        }

        // Parallax pour les blobs morphing
        const blobs = document.querySelectorAll('.morphing-blob');
        blobs.forEach((blob, index) => {
            const speed = 0.2 + (index * 0.1);
            const yPos = scrolled * speed;
            blob.style.transform = `translateY(${yPos}px)`;
        });

        ticking = false;
    }

    function requestTick() {
        if (!ticking) {
            requestAnimationFrame(updateParallax);
            ticking = true;
        }
    }

    window.addEventListener('scroll', requestTick);

    // Animation d'entrée du hero (style Apple)
    setTimeout(() => {
        const heroContent = document.querySelector('.hero-gradient .animate-on-scroll');
        if (heroContent) {
            heroContent.classList.add('animate');
        }
    }, 300);

    // Effet de hover premium sur les cartes
    const cards = document.querySelectorAll('.glass-effect');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function () {
            this.style.transform = 'translateY(-20px) scale(1.02) rotateY(5deg)';
            this.style.boxShadow = '0 25px 50px rgba(0, 0, 0, 0.2)';
        });

        card.addEventListener('mouseleave', function () {
            this.style.transform = 'translateY(0) scale(1) rotateY(0deg)';
            this.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.1)';
        });
    });

    // Smooth scroll premium avec easing
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerHeight = document.querySelector('header').offsetHeight;
                const targetPosition = target.offsetTop - headerHeight;

                // Smooth scroll avec easing custom
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Animation du menu hamburger (style Apple)
    const hamburger = document.querySelector('.hamburger');
    const mobileMenu = document.querySelector('.mobile-menu');

    if (hamburger && mobileMenu) {
        hamburger.addEventListener('click', function () {
            const isOpen = !mobileMenu.classList.contains('hidden');

            if (isOpen) {
                // Fermer le menu
                mobileMenu.style.transform = 'translateY(-20px)';
                mobileMenu.style.opacity = '0';
                setTimeout(() => {
                    mobileMenu.classList.add('hidden');
                }, 200);
            } else {
                // Ouvrir le menu
                mobileMenu.classList.remove('hidden');
                mobileMenu.style.transform = 'translateY(-20px)';
                mobileMenu.style.opacity = '0';

                // Animation d'entrée
                requestAnimationFrame(() => {
                    mobileMenu.style.transition = 'all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
                    mobileMenu.style.transform = 'translateY(0)';
                    mobileMenu.style.opacity = '1';
                });
            }

            // Animation du hamburger
            const spans = hamburger.querySelectorAll('span');
            spans.forEach((span, index) => {
                if (isOpen) {
                    span.style.transform = 'rotate(0deg) translateY(0)';
                } else {
                    if (index === 0) span.style.transform = 'rotate(45deg) translateY(6px)';
                    if (index === 1) span.style.opacity = '0';
                    if (index === 2) span.style.transform = 'rotate(-45deg) translateY(-6px)';
                }
            });
        });
    }
});

// Translations object
const translations = {
    en: {
        // Header
        'cafe-name': 'Sun Chasers\' Cafe',
        'cafe-name-thai': 'ซัน เชสเซอร์ คาเฟ่',
        'nav-cocktails': '🍹 Cocktails',
        'nav-smoothies': '🥤 Smoothies',
        'nav-gallery': '📸 Gallery',
        'nav-breakfast': '🥞 Breakfast',
        'nav-coffee': '☕ Coffee',

        // Hero section
        'hero-title': 'Welcome to Paradise',
        'hero-subtitle': 'Where every sip feels like vacation ✨',
        'hero-description': 'Chill vibes, fresh drinks & good food in our laid-back beach café. Perfect spot for backpackers, surfers & anyone chasing the sun! 🌴',
        'btn-cocktails': '🍹 Tropical Cocktails',
        'btn-smoothies': '🥤 Fresh Smoothies',

        // About section
        'about-title': 'Our Vibe 🌊',
        'about-text1': 'Located on beautiful Thong Sai Road in Ban Tai, we\'re your go-to spot for amazing coffee, fresh smoothies, and chill island vibes.',
        'about-text2': 'Whether you\'re starting your day with breakfast, cooling down with a smoothie, or watching the sunset with a cocktail - we\'ve got you covered! 🌅',
        'contact-title': 'Come Hang With Us! 📍',

        // Sections
        'cocktails-title': 'Tropical Cocktails',
        'cocktails-subtitle': 'Sunset-worthy sips & island vibes 🌅',
        'smoothies-title': 'Fresh Smoothies',
        'smoothies-subtitle': 'Tropical fruits blended to perfection 🌿',
        'gallery-title': 'Gallery',
        'gallery-subtitle': 'Taste the beauty & share the vibes 📱',
        'breakfast-title': 'Breakfast & Brunch',
        'breakfast-subtitle': 'Start your day the island way 🌺',
        'coffee-title': 'Coffee & More',
        'coffee-subtitle': 'Fuel your island adventures ⚡',

        // About section details
        'about-feature-1': 'Surfer & Backpacker Friendly',
        'about-feature-2': 'Fresh Local Ingredients', 
        'about-feature-3': 'Chill Beach Atmosphere',
        'about-map-title': 'Find Us on the Map 🗺️',
        'about-map-desc': '🏄‍♂️ Just a short walk from the beach! Perfect spot to fuel up before or after your adventures 🌊',
        'about-map-button': '📍 Open in Google Maps',

        // Cocktails
        'cocktail-1-name': 'Tropical Paradise',
        'cocktail-1-desc': 'Rum, pineapple, coconut & lime - pure island magic!',
        'cocktail-2-name': 'Coconut Mojito',
        'cocktail-2-desc': 'Fresh mint, lime, coconut water & white rum',
        'cocktail-3-name': 'Sunset Punch',
        'cocktail-3-desc': 'Passion fruit, mango, vodka & a splash of sunshine',

        // Smoothies
        'smoothie-pineapple-name': 'Pineapple Power',
        'smoothie-pineapple-desc': 'Fresh pineapple & coconut',
        'smoothie-berry-name': 'Berry Bliss',
        'smoothie-berry-desc': 'Strawberry & pineapple',
        'smoothie-mango-name': 'Mango Magic',
        'smoothie-mango-desc': 'Fresh mango smoothie',
        'smoothie-ocean-name': 'Ocean Bowl',
        'smoothie-ocean-desc': 'Acai bowl with fruits',

        // Gallery
        'gallery-caramel-name': 'Caramel Macchiato',
        'gallery-caramel-desc': 'Sweet layers of coffee perfection ☕',
        'gallery-latte-name': 'Iced Latte',
        'gallery-latte-desc': 'Cool coffee bliss for hot island days 🧊',
        'gallery-honey-lemon-name': 'Honey Lemon Tea',
        'gallery-honey-lemon-desc': 'Refreshing citrus with a tropical twist 🍋',
        'gallery-beach-vibes-name': 'Beach Vibes',
        'gallery-beach-vibes-desc': 'Perfect spot for your morning coffee ritual',
        'gallery-sunrise-name': 'Sunrise Sessions',
        'gallery-sunrise-desc': 'Start your day with the island\'s best coffee',
        'gallery-island-life-name': 'Island Life',
        'gallery-island-life-desc': 'Where every moment feels like vacation',
        'gallery-social-title': 'Share Your Sun Chasers\' Moment! 📱',
        'gallery-social-desc': 'Tag us @sun.chasers.cafe in your photos and become part of our tropical family! 🌺',
        'gallery-hashtag-1': '#SunChasersCafe',
        'gallery-hashtag-2': '#KohPhanganCoffee',
        'gallery-hashtag-3': '#IslandVibes',

        // Breakfast
        'breakfast-hearty-title': '🍳 Hearty Plates',
        'breakfast-eggs-bacon-name': 'Eggs, Bacon & Toast',
        'breakfast-eggs-bacon-desc': 'Classic breakfast done right',
        'breakfast-omelette-name': 'Tropical Omelette',
        'breakfast-omelette-desc': 'Fluffy eggs with local flavors',
        'breakfast-muesli-name': 'Muesli & Yogurt',
        'breakfast-muesli-desc': 'Fresh granola & creamy yogurt',
        'breakfast-sweet-title': '🥞 Sweet Treats',
        'breakfast-french-toast-name': 'French Toast & Bacon',
        'breakfast-french-toast-desc': 'Golden & crispy perfection',
        'breakfast-waffle-name': 'Waffle & Ice Cream',
        'breakfast-waffle-desc': 'Crispy waffle with vanilla ice cream',
        'breakfast-croissant-name': 'Croissant & Bacon',
        'breakfast-croissant-desc': 'Buttery croissant with crispy bacon',

        // Coffee
        'coffee-vibes-title': '☕ Coffee Vibes',
        'coffee-signature-title': 'Our Signature Drinks 📸',
        'coffee-caramel-name': 'Caramel Macchiato',
        'coffee-caramel-desc': 'Sweet & indulgent',
        'coffee-iced-latte-name': 'Iced Latte',
        'coffee-iced-latte-desc': 'Cool & creamy',
        'coffee-honey-lemon-name': 'Honey Lemon Tea',
        'coffee-honey-lemon-desc': 'Refreshing & zesty',
        'coffee-espresso-name': 'Espresso',
        'coffee-espresso-desc': 'Strong & bold',
        'coffee-latte-name': 'Latte',
        'coffee-latte-desc': 'Smooth & creamy',
        'coffee-cappuccino-name': 'Cappuccino',
        'coffee-cappuccino-desc': 'Foamy perfection',
        'coffee-cold-brew-name': 'Cold Brew',
        'coffee-cold-brew-desc': 'Chill & smooth',
        'coffee-chill-title': '🥤 Chill Drinks',
        'coffee-orange-juice-name': 'Fresh Orange Juice',
        'coffee-orange-juice-desc': 'Squeezed daily',
        'coffee-iced-coffee-name': 'Iced Coffee',
        'coffee-iced-coffee-desc': 'Perfect for hot days',
        'coffee-dirty-chai-name': 'Dirty Chai',
        'coffee-dirty-chai-desc': 'Spiced chai with espresso',

        // Footer
        'footer-find-us': '📍 Find Us',
        'footer-call-us': '📞 Call Us',
        'footer-hours': '⏰ Hours',
        'footer-hours-time': 'Daily 9AM - 5PM',
        'footer-hours-desc': 'Perfect for sunrise & sunset! 🌅',
        'footer-social-title': 'Follow Our Island Adventures! 📱',
        'footer-social-desc': 'See our daily specials, beach vibes & happy customers! ✨',
        'footer-tagline': 'Made with ❤️ and lots of ☕ at Sun Chasers\' Cafe • Come chase the sun with us! 🌴'
    },

    th: {
        // Header
        'cafe-name': 'ซัน เชสเซอร์ คาเฟ่',
        'cafe-name-thai': 'Sun Chasers\' Cafe',
        'nav-cocktails': '🍹 ค็อกเทล',
        'nav-smoothies': '🥤 สมูทตี้',
        'nav-gallery': '📸 แกลเลอรี่',
        'nav-breakfast': '🥞 อาหารเช้า',
        'nav-coffee': '☕ กาแฟ',

        // Hero section
        'hero-title': 'ยินดีต้อนรับสู่สวรรค์',
        'hero-subtitle': 'ที่ทุกการดื่มให้ความรู้สึกเหมือนวันหยุด ✨',
        'hero-description': 'บรรยากาศสบายๆ เครื่องดื่มสดใหม่ และอาหารอร่อยในคาเฟ่ชายหาดของเรา เหมาะสำหรับนักเป้ นักท่องเที่ยว และทุกคนที่มาไล่ตามแสงแดด! 🌴',
        'btn-cocktails': '🍹 ค็อกเทลเขตร้อน',
        'btn-smoothies': '🥤 สมูทตี้สดใหม่',

        // About section
        'about-title': 'บรรยากาศของเรา 🌊',
        'about-text1': 'ตั้งอยู่บนถนนทองใสที่สวยงามในบ้านใต้ เราเป็นจุดหมายปลายทางสำหรับกาแฟที่ยอดเยี่ยม สมูทตี้สดใหม่ และบรรยากาศเกาะที่ผ่อนคลาย',
        'about-text2': 'ไม่ว่าคุณจะเริ่มต้นวันด้วยอาหารเช้า ดื่มสมูทตี้เย็นๆ หรือชมพระอาทิตย์ตกพร้อมค็อกเทล - เรามีทุกอย่างให้คุณ! 🌅',
        'contact-title': 'มาแฮงเอาท์กับเรา! 📍',

        // Sections
        'cocktails-title': 'ค็อกเทลเขตร้อน',
        'cocktails-subtitle': 'เครื่องดื่มสุดเจ๋งสำหรับชมพระอาทิตย์ตก 🌅',
        'smoothies-title': 'สมูทตี้สดใหม่',
        'smoothies-subtitle': 'ผลไม้เขตร้อนปั่นให้เป็นเครื่องดื่มสุดแสนอร่อย 🌿',
        'gallery-title': 'แกลเลอรี่',
        'gallery-subtitle': 'ลิ้มรสความงาม และแชร์บรรยากาศดีๆ 📱',
        'breakfast-title': 'อาหารเช้าและบรันช์',
        'breakfast-subtitle': 'เริ่มต้นวันแบบเกาะแก้ว 🌺',
        'coffee-title': 'กาแฟและเครื่องดื่มอื่นๆ',
        'coffee-subtitle': 'เติมพลังให้การผจญภัยบนเกาะ ⚡',

        // About section details
        'about-feature-1': 'เป็นมิตรกับนักเล่นเซิร์ฟและนักเป้',
        'about-feature-2': 'วัตถุดิบท้องถิ่นสดใหม่',
        'about-feature-3': 'บรรยากาศชายหาดสบายๆ',
        'about-map-title': 'หาเราในแผนที่ 🗺️',
        'about-map-desc': '🏄‍♂️ เดินไม่ไกลจากหาด! สถานที่ที่เหมาะสำหรับเติมพลังก่อนหรือหลังการผจญภัย 🌊',
        'about-map-button': '📍 เปิดใน Google Maps',

        // Cocktails
        'cocktail-1-name': 'สวรรค์เขตร้อน',
        'cocktail-1-desc': 'รัม สับปะรด มะพร้าว และมะนาว - เวทมนตร์แห่งเกาะที่แท้จริง!',
        'cocktail-2-name': 'โมฮิโต้มะพร้าว',
        'cocktail-2-desc': 'สะระแหน่สด มะนาว น้ำมะพร้าว และรัมขาว',
        'cocktail-3-name': 'พันช์พระอาทิตย์ตก',
        'cocktail-3-desc': 'เสาวรส มะม่วง วอดก้า และแสงแดดอันแสนหวาน',

        // Smoothies
        'smoothie-pineapple-name': 'พลังสับปะรด',
        'smoothie-pineapple-desc': 'สับปะรดสดและมะพร้าว',
        'smoothie-berry-name': 'ความสุขเบอร์รี่',
        'smoothie-berry-desc': 'สตรอเบอร์รี่และสับปะรด',
        'smoothie-mango-name': 'เวทมนตร์มะม่วง',
        'smoothie-mango-desc': 'สมูทตี้มะม่วงสด',
        'smoothie-ocean-name': 'ชามมหาสมุทร',
        'smoothie-ocean-desc': 'อาซาอีโบว์ลกับผลไม้',

        // Gallery
        'gallery-caramel-name': 'คาราเมลแมคคิอาโต้',
        'gallery-caramel-desc': 'ชั้นหวานของความสมบูรณ์แบบกาแฟ ☕',
        'gallery-latte-name': 'ไอซ์ลาเต้',
        'gallery-latte-desc': 'ความสุขกาแฟเย็นสำหรับวันร้อนของเกาะ 🧊',
        'gallery-honey-lemon-name': 'ชาน้ำผึ้งมะนาว',
        'gallery-honey-lemon-desc': 'ซิตรัสสดชื่นกับการผสมผสานแบบเขตร้อน 🍋',
        'gallery-beach-vibes-name': 'บรรยากาศชายหาด',
        'gallery-beach-vibes-desc': 'สถานที่เหมาะสำหรับพิธีกรรมกาแฟยามเช้า',
        'gallery-sunrise-name': 'เซสชั่นพระอาทิตย์ขึ้น',
        'gallery-sunrise-desc': 'เริ่มต้นวันด้วยกาแฟที่ดีที่สุดของเกาะ',
        'gallery-island-life-name': 'ชีวิตเกาะ',
        'gallery-island-life-desc': 'ที่ซึ่งทุกช่วงเวลารู้สึกเหมือนวันหยุด',
        'gallery-social-title': 'แชร์ช่วงเวลาซัน เชสเซอร์ของคุณ! 📱',
        'gallery-social-desc': 'แท็กเราที่ @sun.chasers.cafe ในรูปของคุณและเป็นส่วนหนึ่งของครอบครัวเขตร้อนของเรา! 🌺',
        'gallery-hashtag-1': '#SunChasersCafe',
        'gallery-hashtag-2': '#KohPhanganCoffee',
        'gallery-hashtag-3': '#IslandVibes',

        // Breakfast
        'breakfast-hearty-title': '🍳 จานหนักหน่วง',
        'breakfast-eggs-bacon-name': 'ไข่ เบคอน และขนมปัง',
        'breakfast-eggs-bacon-desc': 'อาหารเช้าคลาสสิกที่ทำได้ถูกต้อง',
        'breakfast-omelette-name': 'ออมเล็ตเขตร้อน',
        'breakfast-omelette-desc': 'ไข่ฟูพร้อมรสชาติท้องถิ่น',
        'breakfast-muesli-name': 'มูสลี่และโยเกิร์ต',
        'breakfast-muesli-desc': 'กราโนลาสดและโยเกิร์ตครีมมี่',
        'breakfast-sweet-title': '🥞 ของหวาน',
        'breakfast-french-toast-name': 'เฟรนช์โทสต์และเบคอน',
        'breakfast-french-toast-desc': 'ความสมบูรณ์แบบสีทองและกรอบ',
        'breakfast-waffle-name': 'วาฟเฟิลและไอศกรีม',
        'breakfast-waffle-desc': 'วาฟเฟิลกรอบพร้อมไอศกรีมวานิลลา',
        'breakfast-croissant-name': 'ครัวซองต์และเบคอน',
        'breakfast-croissant-desc': 'ครัวซองต์เนยพร้อมเบคอนกรอบ',

        // Coffee
        'coffee-vibes-title': '☕ บรรยากาศกาแฟ',
        'coffee-signature-title': 'เครื่องดื่มซิกเนเจอร์ของเรา 📸',
        'coffee-caramel-name': 'คาราเมลแมคคิอาโต้',
        'coffee-caramel-desc': 'หวานและฟุ่มเฟือย',
        'coffee-iced-latte-name': 'ไอซ์ลาเต้',
        'coffee-iced-latte-desc': 'เย็นและครีมมี่',
        'coffee-honey-lemon-name': 'ชาน้ำผึ้งมะนาว',
        'coffee-honey-lemon-desc': 'สดชื่นและเปรี้ยว',
        'coffee-espresso-name': 'เอสเปรสโซ่',
        'coffee-espresso-desc': 'แข็งแกร่งและกล้าหาญ',
        'coffee-latte-name': 'ลาเต้',
        'coffee-latte-desc': 'นุ่มและครีมมี่',
        'coffee-cappuccino-name': 'คาปูชิโน่',
        'coffee-cappuccino-desc': 'ความสมบูรณ์แบบโฟมมี่',
        'coffee-cold-brew-name': 'โคลด์บรู',
        'coffee-cold-brew-desc': 'เย็นและนุ่ม',
        'coffee-chill-title': '🥤 เครื่องดื่มเย็น',
        'coffee-orange-juice-name': 'น้ำส้มคั้นสด',
        'coffee-orange-juice-desc': 'คั้นทุกวัน',
        'coffee-iced-coffee-name': 'กาแฟเย็น',
        'coffee-iced-coffee-desc': 'เหมาะสำหรับวันร้อน',
        'coffee-dirty-chai-name': 'ดีร์ตี้ชาย',
        'coffee-dirty-chai-desc': 'ชายเครื่องเทศพร้อมเอสเปรสโซ่',

        // Footer
        'footer-find-us': '📍 หาเรา',
        'footer-call-us': '📞 โทรหาเรา',
        'footer-hours': '⏰ เวลาเปิด',
        'footer-hours-time': 'ทุกวัน 9:00 - 17:00 น.',
        'footer-hours-desc': 'เหมาะสำหรับพระอาทิตย์ขึ้นและตก! 🌅',
        'footer-social-title': 'ติดตามการผจญภัยบนเกาะของเรา! 📱',
        'footer-social-desc': 'ดูเมนูพิเศษประจำวัน บรรยากาศชายหาด และลูกค้าที่มีความสุข! ✨',
        'footer-tagline': 'สร้างขึ้นด้วย ❤️ และกาแฟเยอะๆ ที่ซัน เชสเซอร์ คาเฟ่ • มาไล่ตามแสงแดดกับเรา! 🌴'
    },

    my: {
        // Header
        'cafe-name': 'ဆန်း ချေဆာ့စ် ကဖေး',
        'cafe-name-thai': 'Sun Chasers\' Cafe',
        'nav-cocktails': '🍹 ကော့တေး',
        'nav-smoothies': '🥤 သီလူးရည်',
        'nav-gallery': '📸 ပုံများ',
        'nav-breakfast': '🥞 နံနက်စာ',
        'nav-coffee': '☕ ကော်ဖီ',

        // Hero section
        'hero-title': 'နတ်ဘုံသို့ ကြိုဆိုပါသည်',
        'hero-subtitle': 'တိုက်တိုက်ဆိုင်ဆိုင် သောက်ရုံနဲ့ အားလပ်ရက်လို ခံစားရမယ် ✨',
        'hero-description': 'စိတ်ချမ်းသာမှု၊ လတ်ဆတ်သော အချိုရည်များနှင့် ကောင်းမွန်သော အစားအစာများရှိသည့် ကမ်းခြေကဖေဆိုင်တွင်။ ခရီးသွားများ၊ လှိုင်းစီးသမားများနှင့် နေရောင်ရှာသူအားလုံးအတွက် ပြီးပြည့်စုံသောနေရာ! 🌴',
        'btn-cocktails': '🍹 အပူပိုင်းကော့တေး',
        'btn-smoothies': '🥤 လတ်ဆတ်သော သီလူးရည်',

        // About section
        'about-title': 'ကျွန်ုပ်တို့၏ ခံစားချက် 🌊',
        'about-text1': 'ဘန်တိုင်းရှိ လှပသောထောင်ဆိုင်လမ်းတွင် တည်ရှိပြီး အံ့သြဖွယ်ကော်ဖီ၊ လတ်ဆတ်သောသီလူးရည်များနှင့် အေးချမ်းသောကျွန်းစိတ်ခံစားမှုအတွက် သင်၏ ရွေးချယ်မှုဖြစ်သည်။',
        'about-text2': 'သင်သည် နံနက်စာဖြင့် နေ့ကို စတင်ခြင်း၊ သီလူးရည်ဖြင့် အေးမြသွားခြင်း သို့မဟုတ် ကော့တေးဖြင့် နေဝင်ချိန်ကို ကြည့်ခြင်းဖြစ်စေ - ကျွန်ုပ်တို့တွင် သင့်အတွက် အားလုံးရှိပါသည်! 🌅',
        'contact-title': 'ကျွန်ုပ်တို့နှင့်အတူ လာလည်ပါ! 📍',

        // Sections
        'cocktails-title': 'အပူပိုင်းကော့တေးများ',
        'cocktails-subtitle': 'နေဝင်ချိန်အတွက် ထိုက်တန်သော အရသာများ 🌅',
        'smoothies-title': 'လတ်ဆတ်သော သီလူးရည်များ',
        'smoothies-subtitle': 'အပူပိုင်းသီလူးများကို ပြီးပြည့်စုံစွာ ရောနှောထားသည် 🌿',
        'gallery-title': 'ပုံများ',
        'gallery-subtitle': 'အရသာနှင့် ခံစားမှုများကို မျှဝေပါ 📱',
        'breakfast-title': 'နံနက်စာနှင့် ဘရန့်ချ်',
        'breakfast-subtitle': 'ကျွန်းပုံစံဖြင့် သင့်နေ့ကို စတင်ပါ 🌺',
        'coffee-title': 'ကော်ဖီနှင့် အခြားများ',
        'coffee-subtitle': 'သင့်ကျွန်းစွန့်စားမှုများအတွက် စွမ်းအင်ဖြည့်ပါ ⚡',

        // About section details
        'about-feature-1': 'လှိုင်းစီးသမားများနှင့် ခရီးသွားများအတွက် ကောင်းမွန်',
        'about-feature-2': 'လတ်ဆတ်သော ဒေသခံ ပါဝင်ပစ္စည်းများ',
        'about-feature-3': 'အေးချမ်းသော ကမ်းခြေ ပတ်ဝန်းကျင်',
        'about-map-title': 'မြေပုံတွင် ကျွန်ုပ်တို့ကို ရှာပါ 🗺️',
        'about-map-desc': '🏄‍♂️ ကမ်းခြေမှ လမ်းလျှောက်ပြီး အနီးအနား! သင့်စွန့်စားမှုများမတိုင်မီ သို့မဟုတ် နောက်ပိုင်းတွင် စွမ်းအင်ဖြည့်ရန် ပြီးပြည့်စုံသောနေရာ 🌊',
        'about-map-button': '📍 Google Maps တွင် ဖွင့်ပါ',

        // Cocktails
        'cocktail-1-name': 'အပူပိုင်း နတ်ဘုံ',
        'cocktail-1-desc': 'ရမ်၊ နံနံသီး၊ အုန်းသီး နှင့် သံပုရာသီး - စင်ကြယ်သော ကျွန်းမှုန်လုံ!',
        'cocktail-2-name': 'အုန်းသီး မိုဟီတို',
        'cocktail-2-desc': 'လတ်ဆတ်သော ပူတီးနှား၊ သံပုရာသီး၊ အုန်းရည် နှင့် အဖြူရမ်',
        'cocktail-3-name': 'နေဝင်ချိန် ပန်ချ်',
        'cocktail-3-desc': 'စိတ်ကူးစိတ်သန်းသီး၊ သရက်သီး၊ ဗော့ဒ်ကာ နှင့် နေရောင်ခြည်တစ်စက်',

        // Smoothies
        'smoothie-pineapple-name': 'နံနံသီး ပါဝါ',
        'smoothie-pineapple-desc': 'လတ်ဆတ်သော နံနံသီးနှင့် အုန်းသီး',
        'smoothie-berry-name': 'ဘယ်ရီ ဘလစ်စ်',
        'smoothie-berry-desc': 'စတော်ဘယ်ရီနှင့် နံနံသီး',
        'smoothie-mango-name': 'သရက်သီး မှုန်းလုံ',
        'smoothie-mango-desc': 'လတ်ဆတ်သော သရက်သီး သီလူးရည်',
        'smoothie-ocean-name': 'သမုဒ္ဒရာ ပန်းကန်',
        'smoothie-ocean-desc': 'အာစိုင်း ပန်းကန် နှင့် သီးများ',

        // Gallery
        'gallery-caramel-name': 'ကာရမဲလ် မက်ချာတို',
        'gallery-caramel-desc': 'ကော်ဖီ ပြီးပြည့်စုံမှု၏ ချိုမြိန်သော အလွှာများ ☕',
        'gallery-latte-name': 'ရေခဲ လက်တေး',
        'gallery-latte-desc': 'ကျွန်း ပူပြင်းသောနေ့များအတွက် အေးချမ်းသော ကော်ဖီ ပျော်ရွှင်မှု 🧊',
        'gallery-honey-lemon-name': 'ပျားရည် သံပုရာရွက် လက်ဖက်ရည်',
        'gallery-honey-lemon-desc': 'အပူပိုင်း ရောနှောမှုနှင့် စိတ်လန်းဆန်းသော ဆစ်ထရပ် 🍋',
        'gallery-beach-vibes-name': 'ကမ်းခြေ ခံစားမှုများ',
        'gallery-beach-vibes-desc': 'သင့် နံနက်ပိုင်း ကော်ဖီ ရိုးရာအတွက် ပြီးပြည့်စုံသော နေရာ',
        'gallery-sunrise-name': 'နေထွက် အစည်းအဝေးများ',
        'gallery-sunrise-desc': 'ကျွန်း၏ အကောင်းဆုံး ကော်ဖီနှင့် သင့်နေ့ကို စတင်ပါ',
        'gallery-island-life-name': 'ကျွန်း ဘဝ',
        'gallery-island-life-desc': 'တိုက်တိုက်ဆိုင်ဆိုင် အားလပ်ရက်လို ခံစားရသော နေရာ',
        'gallery-social-title': 'သင့် ဆန်း ချေဆာ့စ် အချိန်ကို မျှဝေပါ! 📱',
        'gallery-social-desc': 'သင့်ဓာတ်ပုံများတွင် ကျွန်ုပ်တို့ကို @sun.chasers.cafe ဖြင့် တက်ဂ်လုပ်ပြီး ကျွန်ုပ်တို့၏ အပူပိုင်း မိသားစု၏ တစ်စိတ်တစ်ပိုင်း ဖြစ်ပါ! 🌺',
        'gallery-hashtag-1': '#SunChasersCafe',
        'gallery-hashtag-2': '#KohPhanganCoffee',
        'gallery-hashtag-3': '#IslandVibes',

        // Breakfast
        'breakfast-hearty-title': '🍳 ခွန်အားပြည့် ပန်းကန်များ',
        'breakfast-eggs-bacon-name': 'ကြက်ဥ၊ ဘေကွန်နှင့် ပေါင်မုန့်',
        'breakfast-eggs-bacon-desc': 'မှန်ကန်စွာ ပြုလုပ်ထားသော ဂန္တဝင် နံနက်စာ',
        'breakfast-omelette-name': 'အပူပိုင်း ဥမုန့်',
        'breakfast-omelette-desc': 'ဒေသခံ အရသာများနှင့် ပွေ့သော ကြက်ဥများ',
        'breakfast-muesli-name': 'မူဆလီနှင့် ဒိန်ချဥ်',
        'breakfast-muesli-desc': 'လတ်ဆတ်သော ဂရာနိုလာနှင့် ကြွေးမုန့် ဒိန်ချဥ်',
        'breakfast-sweet-title': '🥞 ချိုမြိန် အစားအစာများ',
        'breakfast-french-toast-name': 'ပြင်သစ် ပေါင်မုန့်နှင့် ဘေကွန်',
        'breakfast-french-toast-desc': 'ရွှေရောင်နှင့် ကြွပ်ရွတ်သော ပြီးပြည့်စုံမှု',
        'breakfast-waffle-name': 'ဝက်ဖယ်နှင့် ရေခဲမုန့်',
        'breakfast-waffle-desc': 'ဗာနီလာ ရေခဲမုန့်နှင့် ကြွပ်ရွတ်သော ဝက်ဖယ်',
        'breakfast-croissant-name': 'ကရိုအင်ဆန့်နှင့် ဘေကွန်',
        'breakfast-croissant-desc': 'ကြွပ်ရွတ်သော ဘေကွန်နှင့် ထောပတ် ကရိုအင်ဆန့်',

        // Coffee
        'coffee-vibes-title': '☕ ကော်ဖီ ခံစားမှုများ',
        'coffee-signature-title': 'ကျွန်ုပ်တို့၏ လက်မှတ် အချိုရည်များ 📸',
        'coffee-caramel-name': 'ကာရမဲလ် မက်ချာတို',
        'coffee-caramel-desc': 'ချိုမြိန်နှင့် ဇိမ်ခံ',
        'coffee-iced-latte-name': 'ရေခဲ လက်တေး',
        'coffee-iced-latte-desc': 'အေးချမ်းနှင့် ကြွေးမုန့်',
        'coffee-honey-lemon-name': 'ပျားရည် သံပုရာရွက် လက်ဖက်ရည်',
        'coffee-honey-lemon-desc': 'စိတ်လန်းဆန်းနှင့် ချဉ်စပ်',
        'coffee-espresso-name': 'အက်စ်ပရက်ဆို',
        'coffee-espresso-desc': 'ခိုင်မာနှင့် ရဲရင့်',
        'coffee-latte-name': 'လက်တေး',
        'coffee-latte-desc': 'ချောမွေ့နှင့် ကြွေးမုန့်',
        'coffee-cappuccino-name': 'ကပ်ပူချီနို',
        'coffee-cappuccino-desc': 'အမြှုပ် ပြီးပြည့်စုံမှု',
        'coffee-cold-brew-name': 'အေးအချိုရည်',
        'coffee-cold-brew-desc': 'အေးချမ်းနှင့် ချောမွေ့',
        'coffee-chill-title': '🥤 အေးချမ်း အချိုရည်များ',
        'coffee-orange-juice-name': 'လတ်ဆတ်သော လိမ္မော်ရည်',
        'coffee-orange-juice-desc': 'နေ့စဉ် ညှစ်ထားသော',
        'coffee-iced-coffee-name': 'ရေခဲ ကော်ဖီ',
        'coffee-iced-coffee-desc': 'ပူပြင်းသော နေ့များအတွက် ပြီးပြည့်စုံ',
        'coffee-dirty-chai-name': 'ညစ်ပတ် ချိုင်း',
        'coffee-dirty-chai-desc': 'အက်စ်ပရက်ဆိုနှင့် ခံတွင်းမွှေး ချိုင်း',

        // Footer
        'footer-find-us': '📍 ကျွန်ုပ်တို့ကို ရှာပါ',
        'footer-call-us': '📞 ကျွန်ုပ်တို့ကို ခေါ်ပါ',
        'footer-hours': '⏰ အချိန်',
        'footer-hours-time': 'နေ့စဉ် မနက် ၉ နာရီမှ ညနေ ၅ နာရီ',
        'footer-hours-desc': 'နေထွက်နှင့် နေဝင်အတွက် ပြီးပြည့်စုံ! 🌅',
        'footer-social-title': 'ကျွန်ုပ်တို့၏ ကျွန်းစွန့်စားမှုများကို ဖောလိုပါ! 📱',
        'footer-social-desc': 'ကျွန်ုပ်တို့၏ နေ့စဉ်အထူး၊ ကမ်းခြေခံစားမှုများနှင့် ပျော်ရွှင်သောဖောက်သည်များကို ကြည့်ပါ! ✨',
        'footer-tagline': '❤️ နှင့် ကော်ဖီများစွာဖြင့် ဆန်း ချေဆာ့စ် ကဖေးတွင် ပြုလုပ်ထားသည် • ကျွန်ုပ်တို့နှင့်အတူ နေရောင်ကို လိုက်ပါ! 🌴'
    }
};

// Translation function
function translatePage(language) {
    const elements = document.querySelectorAll('[data-translate]');
    elements.forEach(element => {
        const key = element.getAttribute('data-translate');
        if (translations[language] && translations[language][key]) {
            element.textContent = translations[language][key];
        }
    });

    // Save language preference
    localStorage.setItem('preferred-language', language);
}

// Language selector event listener
document.addEventListener('DOMContentLoaded', function () {
    const languageSelector = document.getElementById('language-selector');

    // Load saved language preference
    const savedLanguage = localStorage.getItem('preferred-language') || 'en';
    languageSelector.value = savedLanguage;
    translatePage(savedLanguage);

    // Handle language change
    languageSelector.addEventListener('change', function () {
        translatePage(this.value);
    });
});