document.addEventListener('DOMContentLoaded', () => {
    const mainContent = document.getElementById('main-content');
    const detailsView = document.getElementById('details-view');
    const contactView = document.getElementById('contact-view');
    const aboutView = document.getElementById('about-view');
    const viewDetailsBtns = document.querySelectorAll('.view-details');
    const backToHome = document.getElementById('back-to-home');
    const bookingForm = document.getElementById('booking-form');
    const navLinks = document.querySelectorAll('.nav-link');
    const langToggleBtn = document.getElementById('lang-toggle');
    const langText = document.getElementById('lang-text');

    const translations = {
        en: {
            title: "Egypt horizon",
            logo: "Egypt horizon",
            nav_home: "Home",
            nav_places: "Places",
            nav_about: "About",
            nav_contact: "Contact",
            lang_btn: "العربية",
            hero_title: "Explore the Wonders of Egypt",
            hero_subtitle: "Journey through 5,000 years of history and discover breathtaking landscapes",
            hero_btn: "Explore Destinations",
            destinations_title: "Popular Tourist Destinations",
            destinations_subtitle: "Discover the most amazing places in Egypt",
            badge_starting: "Starting from",
            currency: "EGP",
            dest_pyramids_title: "Pyramids of Giza",
            dest_pyramids_loc: "Giza, Cairo",
            dest_pyramids_desc: "The Great Pyramids of Giza are among the most iconic monuments in the world. Built over 4,500 years ago, these magnificent structures continue to amaze visitors...",
            btn_view_details: "View Details",
            dest_museum_title: "Egyptian Museum",
            dest_museum_loc: "Tahrir Square, Cairo",
            dest_museum_desc: "The Egyptian Museum in Cairo houses the world's largest collection of ancient Egyptian artifacts. Explore over 120,000 items including the treasur...",
            dest_karnak_title: "Karnak Temple",
            dest_karnak_loc: "Luxor, Upper Egypt",
            dest_karnak_desc: "Karnak Temple is the largest ancient religious site in the world. This vast complex of temples, chapels, and pylons was built over 2,000 years....",
            dest_valley_title: "Valley of the Kings",
            dest_valley_loc: "West Bank, Luxor",
            dest_valley_desc: "The Valley of the Kings served as the royal burial ground for pharaohs of the New Kingdom. Discover the elaborately decorated tombs...",
            dest_sharm_title: "Sharm El Sheikh",
            dest_sharm_loc: "South Sinai",
            dest_sharm_desc: "Sharm El Sheikh is Egypt's premier beach resort destination on the Red Sea. Famous for its crystal-clear waters, vibrant coral reefs, and diverse...",
            dest_hurghada_title: "Hurghada",
            dest_hurghada_loc: "Red Sea Governorate",
            dest_hurghada_desc: "Hurghada is a vibrant coastal city on the Red Sea, renowned for its year-round sunshine, beautiful beaches, and world-class diving sites. Explore...",
            about_title: "About Egypt horizon",
            about_p1: "Welcome to Discover Egypt, your premier gateway to exploring the magnificent wonders of ancient and modern Egypt. With over 5,000 years of history, Egypt offers an unparalleled journey through time, from the majestic pyramids to the vibrant Red Sea resorts.",
            about_p2: "Our mission is to make Egyptian tourism accessible to everyone, providing comprehensive information about the country's most iconic destinations, competitive pricing, and a seamless booking experience.",
            about_p3: "Whether you're fascinated by ancient pharaonic civilization, seeking adventure in the desert, or looking to relax on pristine beaches, Egypt has something extraordinary for every traveler.",
            about_cta: "Start your Egyptian adventure today and create memories that will last a lifetime!",
            contact_title: "Contact Us",
            contact_subtitle: "Get in Touch",
            contact_desc: "Have questions about your trip to Egypt? Our team is here to help you plan the perfect Egyptian adventure.",
            contact_phone_label: "Phone",
            contact_email_label: "Email",
            contact_address_label: "Address",
            contact_addr_line1: "123 Tahrir Street",
            contact_addr_line2: "Cairo, Egypt",
            contact_hours_label: "Working Hours",
            contact_hours_days: "Sunday - Thursday: 9AM - 6PM",
            contact_hours_closed: "Friday - Saturday: Closed",
            booking_title: "Booking Form",
            form_name: "Full Name",
            form_name_placeholder: "Full Name",
            form_email: "Email Address",
            form_email_placeholder: "Email Address",
            form_date: "Visit Date",
            form_visitors: "Number of Visitors",
            form_ticket: "Ticket Type",
            ticket_select: "Select ticket type",
            ticket_adult: "Adult - 200 EGP",
            ticket_student: "Student - 100 EGP",
            ticket_vip: "VIP - 500 EGP",
            btn_submit: "Submit Booking",
            details_back: "Back to Home",
            details_about: "About",
            details_prices: "Ticket Prices",
            details_per_person: "per person",
            ticket_adult_label: "Adult",
            ticket_student_label: "Student",
            ticket_vip_label: "VIP",
            footer_desc: "Your trusted guide to exploring the magnificent wonders of Egypt. We offer the best tourist experiences across ancient monuments and modern attractions.",
            footer_links_title: "Quick Links",
            footer_contact_title: "Contact",
            footer_rights: "All rights reserved."
        },
        ar: {
            title: "أفق مصر - Egypt horizon",
            logo: "أفق مصر",
            nav_home: "الرئيسية",
            nav_places: "الأماكن",
            nav_about: "من نحن",
            nav_contact: "اتصل بنا",
            lang_btn: "English",
            hero_title: "استكشف عجائب مصر",
            hero_subtitle: "رحلة عبر 5000 عام من التاريخ واكتشف مناظر طبيعية خلابة",
            hero_btn: "استكشف الوجهات",
            destinations_title: "وجهات سياحية مشهورة",
            destinations_subtitle: "اكتشف أروع الأماكن في مصر",
            badge_starting: "تبدأ من",
            currency: "ج.م",
            dest_pyramids_title: "أهرامات الجيزة",
            dest_pyramids_loc: "الجيزة، القاهرة",
            dest_pyramids_desc: "تعد أهرامات الجيزة الكبرى من بين أكثر المعالم شهرة في العالم. بنيت منذ أكثر من 4500 عام، وتستمر هذه الهياكل الرائعة في إبهار الزوار...",
            btn_view_details: "عرض التفاصيل",
            dest_museum_title: "المتحف المصري",
            dest_museum_loc: "ميدان التحرير، القاهرة",
            dest_museum_desc: "يضم المتحف المصري بالقاهرة أكبر مجموعة في العالم من الآثار المصرية القديمة. استكشف أكثر من 120.000 قطعة بما في ذلك الكنوز...",
            dest_karnak_title: "معبد الكرنك",
            dest_karnak_loc: "الأقصر، صعيد مصر",
            dest_karnak_desc: "معبد الكرنك هو أكبر موقع ديني قديم في العالم. تم بناء هذا المجمع الواسع من المعابد والمصليات والصروح على مدى 2000 عام....",
            dest_valley_title: "وادي الملوك",
            dest_valley_loc: "البر الغربي، الأقصر",
            dest_valley_desc: "كان وادي الملوك بمثابة المقبرة الملكية لفراعنة الدولة الحديثة. اكتشف المقابر المزينة بإتقان...",
            dest_sharm_title: "شرم الشيخ",
            dest_sharm_loc: "جنوب سيناء",
            dest_sharm_desc: "شرم الشيخ هي الوجهة الرئيسية لمنتجعات الشواطئ في مصر على البحر الأحمر. تشتهر بمياهها الصافية وشعابها المرجانية النابضة بالحياة...",
            dest_hurghada_title: "الغردقة",
            dest_hurghada_loc: "محافظة البحر الأحمر",
            dest_hurghada_desc: "الغردقة مدينة ساحلية نابضة بالحياة على البحر الأحمر، مشهورة بأشعة الشمس طوال العام وشواطئها الجميلة ومواقع الغوص العالمية...",
            about_title: "حول أفق مصر",
            about_p1: "مرحبًا بكم في أفق مصر، بوابتكم الأولى لاستكشاف العجائب الرائعة لمصر القديمة والحديثة. مع أكثر من 5000 عام من التاريخ، تقدم مصر رحلة لا مثيل لها عبر الزمن.",
            about_p2: "مهمتنا هي جعل السياحة المصرية في متناول الجميع، وتوفير معلومات شاملة عن الوجهات الأكثر شهرة في البلاد، بأسعار تنافسية، وتجربة حجز سلسة.",
            about_p3: "سواء كنت مفتونًا بالحضارة الفرعونية القديمة، أو تبحث عن المغامرة في الصحراء، أو تتطلع للاسترخاء على الشواطئ البكر، فإن مصر لديها شيء استثنائي لكل مسافر.",
            about_cta: "ابدأ مغامرتك المصرية اليوم واصنع ذكريات تدوم مدى الحياة!",
            contact_title: "اتصل بنا",
            contact_subtitle: "تواصل معنا",
            contact_desc: "هل لديك أسئلة حول رحلتك إلى مصر؟ فريقنا هنا لمساعدتك في التخطيط للمغادرة المصرية المثالية.",
            contact_phone_label: "الهاتف",
            contact_email_label: "البريد الإلكتروني",
            contact_address_label: "العنوان",
            contact_addr_line1: "123 شارع التحرير",
            contact_addr_line2: "القاهرة، مصر",
            contact_hours_label: "ساعات العمل",
            contact_hours_days: "الأحد - الخميس: 9 صباحًا - 6 مساءً",
            contact_hours_closed: "الجمعة - السبت: مغلق",
            booking_title: "نموذج الحجز",
            form_name: "الاسم الكامل",
            form_name_placeholder: "الاسم الكامل",
            form_email: "البريد الإلكتروني",
            form_email_placeholder: "البريد الإلكتروني",
            form_date: "تاريخ الزيارة",
            form_visitors: "عدد الزوار",
            form_ticket: "نوع التذكرة",
            ticket_select: "اختر نوع التذكرة",
            ticket_adult: "بالغ - 200 ج.م",
            ticket_student: "طالب - 100 ج.م",
            ticket_vip: "VIP - 500 ج.م",
            btn_submit: "إرسال الحجز",
            details_back: "العودة للرئيسية",
            details_about: "حول",
            details_prices: "أسعار التذاكر",
            details_per_person: "للفرد",
            ticket_adult_label: "بالغ",
            ticket_student_label: "طالب",
            ticket_vip_label: "VIP",
            footer_desc: "دليلك الموثوق لاستكشاف عجائب مصر الرائعة. نحن نقدم أفضل التجارب السياحية عبر المعالم القديمة والوجهات الحديثة.",
            footer_links_title: "روابط سريعة",
            footer_contact_title: "اتصل بنا",
            footer_rights: "جميع الحقوق محفوظة."
        }
    };

    let currentLang = 'en';

    function updateLanguage(lang) {
        currentLang = lang;
        document.documentElement.lang = lang;
        document.documentElement.dir = (lang === 'ar') ? 'rtl' : 'ltr';
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang][key]) {
                el.innerText = translations[lang][key];
            }
        });
        document.querySelectorAll('[data-i18n-attr]').forEach(el => {
            const attrData = el.getAttribute('data-i18n-attr').split(':');
            const attr = attrData[0];
            const key = attrData[1];
            if (translations[lang][key]) {
                el.setAttribute(attr, translations[lang][key]);
            }
        });
        if (langText) langText.innerText = (lang === 'en') ? 'العربية' : 'English';
    }

    if (langToggleBtn) {
        langToggleBtn.addEventListener('click', () => {
            const newLang = (currentLang === 'en') ? 'ar' : 'en';
            updateLanguage(newLang);
        });
    }

    function switchView(viewName) {
        mainContent.classList.add('hidden');
        detailsView.classList.add('hidden');
        if (contactView) contactView.classList.add('hidden');
        if (aboutView) aboutView.classList.add('hidden');

        if (viewName === 'home' || viewName === 'places') {
            mainContent.classList.remove('hidden');
        } else if (viewName === 'contact') {
            if (contactView) contactView.classList.remove('hidden');
        } else if (viewName === 'about') {
            if (aboutView) aboutView.classList.remove('hidden');
        } else if (viewName === 'details') {
            detailsView.classList.remove('hidden');
        }
        window.scrollTo({ top: 0, behavior: 'instant' });
    }

    function setActiveNav(target) {
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.dataset.target === target || (target === 'details' && link.dataset.target === 'home')) {
                link.classList.add('active');
            }
        });
    }

    const heroExploreBtn = document.getElementById('hero-explore-btn');
    if (heroExploreBtn) {
        heroExploreBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const destinationsSection = document.querySelector('.destinations');
            if (destinationsSection) {
                destinationsSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    const menuToggle = document.getElementById('menu-toggle');
    const navbar = document.getElementById('navbar');

    if (menuToggle && navbar) {
        menuToggle.addEventListener('click', () => {
            navbar.classList.toggle('active');
            const icon = menuToggle.querySelector('i');
            if (navbar.classList.contains('active')) {
                icon.classList.replace('fa-bars', 'fa-times');
            } else {
                icon.classList.replace('fa-times', 'fa-bars');
            }
        });
    }

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = link.dataset.target;
            setActiveNav(target);
            switchView(target);
            if (navbar && navbar.classList.contains('active')) {
                navbar.classList.remove('active');
                if (menuToggle) {
                    menuToggle.querySelector('i').classList.replace('fa-times', 'fa-bars');
                }
            }
            if (target === 'places') {
                const destinationsSection = document.querySelector('.destinations');
                if (destinationsSection) {
                    destinationsSection.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });

    const destinationData = {
        pyramids: {
            img: "https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?auto=format&fit=crop&w=1200&q=80",
            titleKey: "dest_pyramids_title",
            locKey: "dest_pyramids_loc",
            descKey: "dest_pyramids_desc",
            prices: { adult: 200, student: 100, vip: 500 }
        },
        museum: {
            img: "Museum.jpg",
            titleKey: "dest_museum_title",
            locKey: "dest_museum_loc",
            descKey: "dest_museum_desc",
            prices: { adult: 180, student: 90, vip: 400 }
        },
        karnak: {
            img: "Karnak Temple.jpg",
            titleKey: "dest_karnak_title",
            locKey: "dest_karnak_loc",
            descKey: "dest_karnak_desc",
            prices: { adult: 220, student: 110, vip: 550 }
        },
        valley: {
            img: "VALLEY.jpg",
            titleKey: "dest_valley_title",
            locKey: "dest_valley_loc",
            descKey: "dest_valley_desc",
            prices: { adult: 240, student: 120, vip: 600 }
        },
        sharm: {
            img: "Sharm.jpg",
            titleKey: "dest_sharm_title",
            locKey: "dest_sharm_loc",
            descKey: "dest_sharm_desc",
            prices: { adult: 150, student: 75, vip: 300 }
        },
        hurghada: {
            img: "Hurghada.jpg",
            titleKey: "dest_hurghada_title",
            locKey: "dest_hurghada_loc",
            descKey: "dest_hurghada_desc",
            prices: { adult: 140, student: 70, vip: 280 }
        }
    };
    viewDetailsBtns.forEach((btn) => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const destId = btn.dataset.destination;
            const data = destinationData[destId];

            if (data) {
                const detailsImg = document.getElementById('details-img');
                detailsImg.src = data.img;
                detailsImg.alt = translations[currentLang][data.titleKey];
                const detailsTitle = document.getElementById('details-title');
                detailsTitle.setAttribute('data-i18n', data.titleKey);
                detailsTitle.innerText = translations[currentLang][data.titleKey];

                const detailsLoc = document.getElementById('details-loc');
                detailsLoc.setAttribute('data-i18n', data.locKey);
                detailsLoc.innerText = translations[currentLang][data.locKey];

                const detailsDesc = document.getElementById('details-desc');
                detailsDesc.setAttribute('data-i18n', data.descKey);
                detailsDesc.innerText = translations[currentLang][data.descKey];
                document.getElementById('price-adult').innerText = data.prices.adult;
                document.getElementById('price-student').innerText = data.prices.student;
                document.getElementById('price-vip').innerText = data.prices.vip;

                switchView('details');
                setActiveNav('details');
            }
        });
    });


    if (backToHome) {
        backToHome.addEventListener('click', (e) => {
            e.preventDefault();
            switchView('home');
            setActiveNav('home');
        });
    }
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = bookingForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;

            submitBtn.textContent = 'Booking Submitted! ✓';
            submitBtn.style.backgroundColor = '#28a745';
            submitBtn.disabled = true;

            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.style.backgroundColor = '';
                submitBtn.disabled = false;
                bookingForm.reset();
            }, 3000);
        });
    }
});
