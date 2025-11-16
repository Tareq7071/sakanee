const housingTypesTitle = document.getElementById('housingTypesTitle');
const housingOptions = document.getElementById('housingOptions');
const housingListTitle = document.getElementById('housingListTitle');
const housingList = document.getElementById('housingList');

const openUniversityModalBtn = document.getElementById('openUniversityModalBtn');
const universitySelectionModal = document.getElementById('universitySelectionModal');
const closeUniversityModalBtn = document.getElementById('closeUniversityModalBtn');
const universitiesList = document.getElementById('universitiesList');

const groupOptions = document.getElementById('groupOptions');
const housingDetailsModal = document.getElementById('housingDetailsModal');
const closeHousingDetailsModalBtn = document.getElementById('closeHousingDetailsModalBtn');
const housingDetailsTitle = document.getElementById('housingDetailsTitle');
const housingDetailsImages = document.getElementById('housingDetailsImages');
const housingDetailsLocation = document.getElementById('housingDetailsLocation');
const housingDetailsPeople = document.getElementById('housingDetailsPeople');
const housingDetailsPrice = document.getElementById('housingDetailsPrice');
const housingDetailsFacilities = document.getElementById('housingDetailsFacilities');
const housingDetailsDescription = document.getElementById('housingDetailsDescription');

// --- Language Switch Elements ---
const siteTitle = document.getElementById('site-title');
const siteSlogan = document.getElementById('site-slogan');
const languageToggleButton = document.getElementById('language-toggle-btn');
const htmlElement = document.documentElement; // Get the <html> tag

let currentLang = localStorage.getItem('lang') || 'ar'; // Get lang from localStorage or default to Arabic

// --- Language Dictionary ---
const translations = {
    ar: {
        siteTitle: "سكني",
        siteSlogan: "وجهتك الأولى للسكن الجامعي الآمن والمريح",
        navFeatures: "مزايا السكن",
        navChooseUni: "اختر جامعتك",
        navTypes: "أنواع السكن",
        navContact: "تواصل معنا",
        heroTitle: "احجز سكنك الجامعي بسهولة وأمان",
        heroText: "نحن نوفّر لك أفضل خيارات السكن الجامعي بخدمات عالية الجودة لتضمن الراحة طوال فترة دراستك.",
        featuresSectionTitle: "مزايا السكن",
        feature1Title: "غرف مؤثثة",
        feature1Desc: "كل الغرف تحتوي على أثاث حديث، تكييف.",
        feature2Title: "موقع مثالي",
        feature2Desc: "قرب السكن من الجامعات والخدمات العامة.",
        feature3Title: "صيانة دورية",
        feature3Desc: "خدمات صيانة سريعة ومجدولة لضمان بيئة مثالية.",
        feature4Title: "خدمة التنظيف",
        feature4Desc: "خدمة التنظيف تقدم باحترافية عالية من قبل فرق مدربة لضمان بيئه نظيفة و صحية و مريحة للسكن",
        typesSectionTitle: "أنواع السكن",
        singleHousingBox: {
            title: "سكن فردي",
            description: "للطالب الذي يبحث عن الخصوصية التامة والهدوء."
        },
        sharedHousingBox: {
            title: "سكن مشترك",
            description: "غرف بتكلفة أقل ومناسبة للتواصل الاجتماعي."
        },
        contactSectionTitle: "تواصل معنا",
        contactEmail: "📧 البريد الإلكتروني: info@sakani.com",
        contactPhone: "📞 الهاتف: 966500000000+",
        contactAddress: "📍 العنوان: الاردن , عمان",
        footerText: "&copy; 2025 سكني - جميع الحقوق محفوظة",
        modalUniTitle: "اختر جامعتك",
        detailsLocation: "المكان:",
        detailsPeople: "عدد الأشخاص:",
        detailsPrice: "السعر:",
        detailsFacilities: "المرافق:",
        housingListTitlePrefix: "السكنات المتاحة:",
        availableFor: "متوفر لـ",
        person: "شخص",
        people: "أشخاص",
        full: "السكن ممتلئ",
        currentCapacity: "السعة الحالية:",
        viewDetails: "عرض التفاصيل",
        notAvailable: "⚠ لا توجد سكنات متاحة في هذه المجموعة.",
        chooseUniFirst: "الرجاء اختيار الجامعة أولاً من \"اختر جامعتك\"!",
        groupPrefix: "مجموعة ",
        noGroups: "لا توجد مجموعات متاحة لهذا النوع من السكن في هذه الجامعة."
    },
    en: {
        siteTitle: "Sakane",
        siteSlogan: "Your Premier Destination for Safe and Comfortable University Accommodation",
        navFeatures: "Accommodation Features",
        navChooseUni: "Choose Your University",
        navTypes: "Accommodation Types",
        navContact: "Contact Us",
        heroTitle: "Book Your University Accommodation Easily and Securely",
        heroText: "We offer you the best university accommodation options with high-quality services to ensure your comfort throughout your studies.",
        featuresSectionTitle: "Accommodation Features",
        feature1Title: "Furnished Rooms",
        feature1Desc: "All rooms include modern furniture, air conditioning.",
        feature2Title: "Ideal Location",
        feature2Desc: "Proximity of accommodation to universities and public services.",
        feature3Title: "Regular Maintenance",
        feature3Desc: "Fast and scheduled maintenance services to ensure an ideal environment.",
        feature4Title: "Cleaning Service",
        feature4Desc: "Cleaning service provided professionally by trained teams to ensure a clean, healthy, and comfortable living environment.",
        typesSectionTitle: "Accommodation Types",
        singleHousingBox: {
            title: "Single Housing",
            description: "For students seeking complete privacy and quiet."
        },
        sharedHousingBox: {
            title: "Shared Housing",
            description: "Rooms at a lower cost suitable for social interaction."
        },
        contactSectionTitle: "Contact Us",
        contactEmail: "📧 Email: info@sakani.com",
        contactPhone: "📞 Phone: +966500000000",
        contactAddress: "📍 Address: Amman, Jordan",
        footerText: "&copy; 2025 Sakane - All rights reserved",
        modalUniTitle: "Choose Your University",
        detailsLocation: "Location:",
        detailsPeople: "Number of people:",
        detailsPrice: "Price:",
        detailsFacilities: "Facilities:",
        housingListTitlePrefix: "Available Accommodations:",
        availableFor: "Available for",
        person: "person",
        people: "people",
        full: "Accommodation Full",
        currentCapacity: "Current Capacity:",
        viewDetails: "View Details",
        notAvailable: "⚠ No accommodations available in this group.",
        chooseUniFirst: "Please choose your university first from \"Choose Your University\"!",
        groupPrefix: "Group ",
        noGroups: "No groups available for this accommodation type in this university."
    }
};

// --- Update UI with selected language ---
function updateContent() {
    // Update HTML lang attribute and dir
    htmlElement.lang = currentLang;
    htmlElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';

    // Update the site title and slogan
    if (siteTitle) siteTitle.textContent = translations[currentLang].siteTitle;
    if (siteSlogan) siteSlogan.textContent = translations[currentLang].siteSlogan;

    // Update language toggle button text
    if (languageToggleButton) {
        languageToggleButton.textContent = currentLang === 'ar' ? 'English' : 'العربية';
    }

    // Update elements with data-lang-key attribute
    document.querySelectorAll('[data-lang-key]').forEach(element => {
        const key = element.dataset.langKey;
        if (translations[currentLang][key]) {
            // Special handling for box descriptions if they are objects
            if (typeof translations[currentLang][key] === 'object' && key.endsWith('Box')) {
                element.querySelector('h3').textContent = translations[currentLang][key].title;
                element.querySelector('p').textContent = translations[currentLang][key].description;
            } else {
                element.innerHTML = translations[currentLang][key];
            }
        }
    });

    // Re-render university list (if modal is open)
    populateUniversitiesList();

    // Re-render group options (if visible)
    if (groupOptions.classList.contains('show')) {
        showGroupOptions(); // Re-render groups with new language
    }

    // Re-render housing options (if visible)
    if (housingOptions.style.display === 'block' && housingOptions.style.opacity === '1') {
        updateHousingOptions();
    }

    // Update housing types section title (as it changes dynamically)
    if (selectedUniversityName) {
        housingTypesTitle.textContent = `${translations[currentLang].typesSectionTitle} ${currentLang === 'ar' ? 'في' : 'in'} ${selectedUniversityName}`;
    } else {
        housingTypesTitle.textContent = translations[currentLang].typesSectionTitle;
    }

    // Update housing details modal content if it's open (title is dynamic, other static elements updated by data-lang-key)
    if (housingDetailsModal.classList.contains('show')) {
        // Need to re-populate details if they rely on translated strings
        // For simplicity, just update the static labels. Dynamic content (name, location, price, description) remains the same.
        // It's already handled by data-lang-key for strong tags inside the modal
    }

    // Update title of the document
    document.title = translations[currentLang].siteTitle + (currentLang === 'ar' ? ' - السكن الجامعي الأمثل' : ' - The Optimal University Accommodation');
}

// --- Event Listener for Language Toggle ---
if (languageToggleButton) {
    languageToggleButton.addEventListener('click', () => {
        currentLang = currentLang === 'ar' ? 'en' : 'ar';
        localStorage.setItem('lang', currentLang); // Save preference
        updateContent(); // Update UI
    });
}

// --- Existing JS Code (No changes needed for functionality, just moved to after new code) ---

let selectedUniversityValue = null;
let selectedUniversityName = null;
let selectedType = null;
let selectedGroup = null;

const roomData = {
    aabu: { // جامعة ال البيت
        name: { ar: "جامعة آل البيت", en: "Al-Bayt University" },
        single: {
            groupA: [
                {
                    id: 'aabu-s-a1',
                    name: { ar: "سكن فردي A1 (آل البيت)", en: "Single Housing A1 (Al-Bayt)" },
                    people: 1,
                    location: { ar: "مبنى 1، الطابق 3", en: "Building 1, 3rd Floor" },
                    price: "2000 دينار/شهر", // Price can remain untranslated or translated if currency changes
                    facilities: { ar: "مكتب، سرير، حمام خاص، واي فاي", en: "Desk, bed, private bathroom, Wi-Fi" },
                    description: { ar: "غرفة فردية مريحة مع إطلالة جميلة، مثالية للتركيز الدراسي.", en: "Comfortable single room with a beautiful view, ideal for focused study." },
                    images: [
                        "img/sakan A al-albyat/s1.jpg",
                        "img/sakan A al-albyat/s2.jpg",
                        "img/sakan A al-albyat/s3.jpg",
                        "img/sakan A al-albyat/s4.jpg"
                    ]
                },
                {
                    id: 'aabu-s-a2',
                    name: { ar: "سكن فردي A2 (آل البيت)", en: "Single Housing A2 (Al-Bayt)" },
                    people: 0,
                    location: { ar: "مبنى 1، الطابق 4", en: "Building 1, 4th Floor" },
                    price: "1950 دينار/شهر",
                    facilities: { ar: "مكتب، سرير، حمام خاص، واي فاي، ثلاجة صغيرة", en: "Desk, bed, private bathroom, Wi-Fi, mini-fridge" },
                    description: { ar: "غرفة فردية عملية، مثالية للطلاب الذين يبحثون عن الهدوء.", en: "Practical single room, ideal for students seeking quiet." },
                    images: [
                        "https://via.placeholder.com/600x400/2E8B57/FFFFFF?text=AABU+Single+A2_1",
                        "https://via.placeholder.com/600x400/3CB371/FFFFFF?text=AABU+Single+A2_2"
                    ]
                }
            ],
            groupB: [
                {
                    id: 'aabu-s-b1',
                    name: { ar: "سكن فردي B1 (آل البيت)", en: "Single Housing B1 (Al-Bayt)" },
                    people: 1,
                    location: { ar: "مبنى 2، الطابق 1", en: "Building 2, 1st Floor" },
                    price: "2100 دينار/شهر",
                    facilities: { ar: "مكتب، سرير، حمام خاص، واي فاي، شرفة", en: "Desk, bed, private bathroom, Wi-Fi, balcony" },
                    description: { ar: "غرفة فردية واسعة مع شرفة خاصة لإطلالة مميزة.", en: "Spacious single room with a private balcony for a unique view." },
                    images: [
                        "https://via.placeholder.com/600x400/4169E1/FFFFFF?text=AABU+Single+B1_1",
                        "https://via.placeholder.com/600x400/1E90FF/FFFFFF?text=AABU+Single+B1_2"
                    ]
                }
            ],
            groupC: [
                {
                    id: 'aabu-s-c1',
                    name: { ar: "سكن فردي C1 (آل البيت)", en: "Single Housing C1 (Al-Bayt)" },
                    people: 0,
                    location: { ar: "مبنى 2، الطابق 1", en: "Building 2, 1st Floor" },
                    price: "2100 دينار/شهر",
                    facilities: { ar: "مكتب، سرير، حمام خاص، واي فاي، شرفة", en: "Desk, bed, private bathroom, Wi-Fi, balcony" },
                    description: { ar: "غرفة فردية واسعة مع شرفة خاصة وإمكانية الوصول السريع للخدمات.", en: "Spacious single room with a private balcony and quick access to services." },
                    images: [
                        "https://via.placeholder.com/600x400/8A2BE2/FFFFFF?text=AABU+Single+C1_1",
                        "https://via.placeholder.com/600x400/9932CC/FFFFFF?text=AABU+Single+C1_2"
                    ]
                }
            ]
        },
        shared: {
            groupA: [
                {
                    id: 'aabu-sh-a1',
                    name: { ar: "سكن مشترك A1 (آل البيت)", en: "Shared Housing A1 (Al-Bayt)" },
                    people: 2,
                    location: { ar: "مبنى 3، الطابق 2", en: "Building 3, 2nd Floor" },
                    price: "1200 دينار/شخص/شهر",
                    facilities: { ar: "سريرين، مكتبين، حمام مشترك، واي فاي", en: "Two beds, two desks, shared bathroom, Wi-Fi" },
                    description: { ar: "غرفة مشتركة لطالبين، جو هادئ للدراسة والتعاون.", en: "Shared room for two students, quiet environment for studying and collaboration." },
                    images: [
                        "https://via.placeholder.com/600x400/DAA520/FFFFFF?text=AABU+Shared+A1_1",
                        "https://via.placeholder.com/600x400/B8860B/FFFFFF?text=AABU+Shared+A1_2",
                        "https://via.placeholder.com/600x400/CD853F/FFFFFF?text=AABU+Shared+A1_3"
                    ]
                },
                {
                    id: 'aabu-sh-a2',
                    name: { ar: "سكن مشترك A2 (آل البيت)", en: "Shared Housing A2 (Al-Bayt)" },
                    people: 3,
                    location: { ar: "مبنى 3، الطابق 3", en: "Building 3, 3rd Floor" },
                    price: "1100 دينار/شخص/شهر",
                    facilities: { ar: "3 أسرة، 3 مكاتب، حمام مشترك، واي فاي", en: "3 beds, 3 desks, shared bathroom, Wi-Fi" },
                    description: { ar: "غرفة لثلاثة طلاب، مناسبة للأصدقاء وتكوين علاقات جديدة.", en: "Room for three students, suitable for friends and making new connections." },
                    images: [
                        "https://via.placeholder.com/600x400/5F9EA0/FFFFFF?text=AABU+Shared+A2_1",
                        "https://via.placeholder.com/600x400/4682B4/FFFFFF?text=AABU+Shared+A2_2"
                    ]
                }
            ],
            groupB: [
                {
                    id: 'aabu-sh-b1',
                    name: { ar: "سكن مشترك B1 (آل البيت)", en: "Shared Housing B1 (Al-Bayt)" },
                    people: 4,
                    location: { ar: "مبنى 2، الطابق 1", en: "Building 2, 1st Floor" },
                    price: "2100 دينار/شهر",
                    facilities: { ar: "4 أسرة، مكاتب، حمامين، واي فاي، مطبخ صغير مشترك", en: "4 beds, desks, two bathrooms, Wi-Fi, small shared kitchen" },
                    description: { ar: "شقة مشتركة لأربعة طلاب، مثالية للحياة الجماعية النشطة.", en: "Shared apartment for four students, ideal for active group living." },
                    images: [
                        "https://via.placeholder.com/600x400/6A5ACD/FFFFFF?text=AABU+Shared+B1_1",
                        "https://via.placeholder.com/600x400/483D8B/FFFFFF?text=AABU+Shared+B1_2",
                        "https://via.placeholder.com/600x400/7B68EE/FFFFFF?text=AABU+Shared+B1_3"
                    ]
                }
            ],
            groupC: [
                {
                    id: 'aabu-sh-c1',
                    name: { ar: "سكن مشترك C1 (آل البيت)", en: "Shared Housing C1 (Al-Bayt)" },
                    people: 1,
                    location: { ar: "مبنى 2، الطابق 1", en: "Building 2, 1st Floor" },
                    price: "2100 دينار/شهر",
                    facilities: { ar: "أسرة، مكاتب، حمام، واي فاي", en: "Beds, desks, bathroom, Wi-Fi" },
                    description: { ar: "غرفة مشتركة بسعة كبيرة، توفر مساحة للراحة والدراسة.", en: "Large capacity shared room, providing space for rest and study." },
                    images: [
                        "https://via.placeholder.com/600x400/20B2AA/FFFFFF?text=AABU+Shared+C1_1",
                        "https://via.placeholder.com/600x400/008B8B/FFFFFF?text=AABU+Shared+C1_2"
                    ]
                }
            ]
        }
    },
    bau: { // جامعة البلقاء التطبيقية
        name: { ar: "جامعة البلقاء التطبيقية", en: "Al-Balqa Applied University" },
        single: {
            groupA: [
                {
                    id: 'bau-s-a1',
                    name: { ar: "سكن فردي A1 (البلقاء)", en: "Single Housing A1 (Al-Balqa)" },
                    people: 1,
                    location: { ar: "مبنى 5، الطابق 1", en: "Building 5, 1st Floor" },
                    price: "2200 دينار/شهر",
                    facilities: { ar: "مكتب، سرير، حمام خاص، واي فاي، مطبخ صغير", en: "Desk, bed, private bathroom, Wi-Fi, small kitchen" },
                    description: { ar: "شقة استوديو فردية مع جميع المرافق الأساسية.", en: "Self-contained studio apartment with all basic amenities." },
                    images: [
                        "https://via.placeholder.com/600x400/DC143C/FFFFFF?text=BAU+Single+A1_1",
                        "https://via.placeholder.com/600x400/B22222/FFFFFF?text=BAU+Single+A1_2"
                    ]
                }
            ],
            groupB: [
                {
                    id: 'bau-s-b1',
                    name: { ar: "سكن فردي B1 (البلقاء)", en: "Single Housing B1 (Al-Balqa)" },
                    people: 0,
                    location: { ar: "مبنى 6، الطابق 2", en: "Building 6, 2nd Floor" },
                    price: "2050 دينار/شهر",
                    facilities: { ar: "مكتب، سرير، حمام خاص، واي فاي", en: "Desk, bed, private bathroom, Wi-Fi" },
                    description: { ar: "غرفة فردية هادئة قريبة من المكتبة والمرافق الجامعية.", en: "Quiet single room close to the library and university facilities." },
                    images: [
                        "https://via.placeholder.com/600x400/FFD700/FFFFFF?text=BAU+Single+B1_1",
                        "https://via.placeholder.com/600x400/DAA520/FFFFFF?text=BAU+Single+B1_2"
                    ]
                }
            ],
            groupC: [
                {
                    id: 'bau-s-c1',
                    name: { ar: "سكن فردي C1 (البلقاء)", en: "Single Housing C1 (Al-Balqa)" },
                    people: 1,
                    location: { ar: "مبنى 7، الطابق 3", en: "Building 7, 3rd Floor" },
                    price: "2150 دينار/شهر",
                    facilities: { ar: "مكتب، سرير، حمام خاص، واي فاي، إطلالة على الحديقة", en: "Desk, bed, private bathroom, Wi-Fi, garden view" },
                    description: { ar: "غرفة فردية مع إطلالة جميلة توفر بيئة مريحة للدراسة.", en: "Single room with a beautiful view, providing a comfortable study environment." },
                    images: [
                        "https://via.placeholder.com/600x400/483D8B/FFFFFF?text=BAU+Single+C1_1",
                        "https://via.placeholder.com/600x400/6A5ACD/FFFFFF?text=BAU+Single+C1_2"
                    ]
                }
            ]
        },
        shared: {
            groupA: [
                {
                    id: 'bau-sh-a1',
                    name: { ar: "سكن مشترك A1 (البلقاء)", en: "Shared Housing A1 (Al-Balqa)" },
                    people: 2,
                    location: { ar: "مبنى 7، الطابق 4", en: "Building 7, 4th Floor" },
                    price: "1300 دينار/شخص/شهر",
                    facilities: { ar: "سريرين، حمام مشترك، واي فاي، صالة مشتركة", en: "Two beds, shared bathroom, Wi-Fi, common lounge" },
                    description: { ar: "غرفة واسعة لطالبين، مثالية للمذاكرة الجماعية والتفاعل.", en: "Spacious room for two students, ideal for group study and interaction." },
                    images: [
                        "https://via.placeholder.com/600x400/228B22/FFFFFF?text=BAU+Shared+A1_1",
                        "https://via.placeholder.com/600x400/32CD32/FFFFFF?text=BAU+Shared+A1_2",
                        "https://via.placeholder.com/600x400/9ACD32/FFFFFF?text=BAU+Shared+A1_3"
                    ]
                }
            ],
            groupB: [
                {
                    id: 'bau-sh-b1',
                    name: { ar: "سكن مشترك B1 (البلقاء)", en: "Shared Housing B1 (Al-Balqa)" },
                    people: 4,
                    location: { ar: "مبنى 6، الطابق 2", en: "Building 6, 2nd Floor" },
                    price: "1150 دينار/شخص/شهر",
                    facilities: { ar: "4 أسرة، مكاتب، حمامين، واي فاي", en: "4 beds, desks, two bathrooms, Wi-Fi" },
                    description: { ar: "سكن مشترك بسعة 4 طلاب، يوفر بيئة اجتماعية غنية.", en: "Shared accommodation for 4 students, providing a rich social environment." },
                    images: [
                        "https://via.placeholder.com/600x400/4682B4/FFFFFF?text=BAU+Shared+B1_1",
                        "https://via.placeholder.com/600x400/5F9EA0/FFFFFF?text=BAU+Shared+B1_2"
                    ]
                }
            ],
            groupC: [
                {
                    id: 'bau-sh-c1',
                    name: { ar: "سكن مشترك C1 (البلقاء)", en: "Shared Housing C1 (Al-Balqa)" },
                    people: 3,
                    location: { ar: "مبنى 8، الطابق 1", en: "Building 8, 1st Floor" },
                    price: "1250 دينار/شخص/شهر",
                    facilities: { ar: "3 أسرة، مكاتب، حمام مشترك، مطبخ مشترك", en: "3 beds, desks, shared bathroom, shared kitchen" },
                    description: { ar: "غرفة لثلاثة طلاب، مع إمكانية الوصول إلى مطبخ مشترك مجهز.", en: "Room for three students, with access to a equipped shared kitchen." },
                    images: [
                        "https://via.placeholder.com/600x400/B0E0E6/FFFFFF?text=BAU+Shared+C1_1",
                        "https://via.placeholder.com/600x400/ADD8E6/FFFFFF?text=BAU+Shared+C1_2"
                    ]
                }
            ]
        }
    },
    ju: { // الجامعة الاردنية
        name: { ar: "الجامعة الأردنية", en: "University of Jordan" },
        single: {
            groupA: [
                {
                    id: 'ju-s-a1',
                    name: { ar: "سكن فردي A1 (الأردنية)", en: "Single Housing A1 (Jordanian)" },
                    people: 1,
                    location: { ar: "مبنى 10، الطابق 5", en: "Building 10, 5th Floor" },
                    price: "1800 دينار/شهر",
                    facilities: { ar: "مكتب، سرير، حمام خاص، واي فاي", en: "Desk, bed, private bathroom, Wi-Fi" },
                    description: { ar: "غرفة فردية اقتصادية ومريحة، تضمن الخصوصية التامة.", en: "Economical and comfortable single room, ensuring complete privacy." },
                    images: [
                        "https://via.placeholder.com/600x400/800000/FFFFFF?text=JU+Single+A1_1",
                        "https://via.placeholder.com/600x400/8B0000/FFFFFF?text=JU+Single+A1_2",
                        "https://via.placeholder.com/600x400/A52A2A/FFFFFF?text=JU+Single+A1_3"
                    ]
                }
            ],
            groupB: [
                {
                    id: 'ju-s-b1',
                    name: { ar: "سكن فردي B1 (الأردنية)", en: "Single Housing B1 (Jordanian)" },
                    people: 0,
                    location: { ar: "مبنى 12، الطابق 2", en: "Building 12, 2nd Floor" },
                    price: "1050 دينار/شخص/شهر",
                    facilities: { ar: "سريرين، حمام مشترك، واي فاي، منطقة جلوس", en: "Two beds, shared bathroom, Wi-Fi, seating area" },
                    description: { ar: "غرفة لطالبين مع منطقة جلوس مشتركة، مثالية للدراسة والمناقشات.", en: "Room for two students with a shared seating area, ideal for study and discussions." },
                    images: [
                        "https://via.placeholder.com/600x400/FF4500/FFFFFF?text=JU+Single+B1_1",
                        "https://via.placeholder.com/600x400/FF6347/FFFFFF?text=JU+Single+B1_2"
                    ]
                }
            ],
            groupC: [
                {
                    id: 'ju-s-c1',
                    name: { ar: "سكن فردي C1 (الأردنية)", en: "Single Housing C1 (Jordanian)" },
                    people: 1,
                    location: { ar: "مبنى 11، الطابق 1", en: "Building 11, 1st Floor" },
                    price: "1900 دينار/شهر",
                    facilities: { ar: "مكتب، سرير، حمام خاص، واي فاي، إطلالة على الجامعة", en: "Desk, bed, private bathroom, Wi-Fi, university view" },
                    description: { ar: "غرفة فردية واسعة مع إطلالة مباشرة على حرم الجامعة.", en: "Spacious single room with a direct view of the university campus." },
                    images: [
                        "https://via.placeholder.com/600x400/556B2F/FFFFFF?text=JU+Single+C1_1",
                        "https://via.placeholder.com/600x400/6B8E23/FFFFFF?text=JU+Single+C1_2"
                    ]
                }
            ]
        },
        shared: {
            groupA: [
                {
                    id: 'ju-sh-a1',
                    name: { ar: "سكن مشترك A1 (الأردنية)", en: "Shared Housing A1 (Jordanian)" },
                    people: 3,
                    location: { ar: "مبنى 11، الطابق 1", en: "Building 11, 1st Floor" },
                    price: "950 دينار/شخص/شهر",
                    facilities: { ar: "3 أسرة، حمام مشترك، واي فاي، منطقة معيشة مشتركة", en: "3 beds, shared bathroom, Wi-Fi, common living area" },
                    description: { ar: "غرفة مشتركة لثلاثة طلاب، بأسعار تنافسية وموقع مركزي.", en: "Shared room for three students, competitive prices and central location." },
                    images: [
                        "https://via.placeholder.com/600x400/4B0082/FFFFFF?text=JU+Shared+A1_1",
                        "https://via.placeholder.com/600x400/8A2BE2/FFFFFF?text=JU+Shared+A1_2",
                        "https://via.placeholder.com/600x400/9400D3/FFFFFF?text=JU+Shared+A1_3"
                    ]
                }
            ],
            groupB: [
                {
                    id: 'ju-sh-b1',
                    name: { ar: "سكن مشترك B1 (الأردنية)", en: "Shared Housing B1 (Jordanian)" },
                    people: 2,
                    location: { ar: "مبنى 12، الطابق 2", en: "Building 12, 2nd Floor" },
                    price: "1050 دينار/شخص/شهر",
                    facilities: { ar: "سريرين، حمام مشترك، واي فاي، منطقة جلوس", en: "Two beds, shared bathroom, Wi-Fi, seating area" },
                    description: { ar: "غرفة لطالبين مع منطقة جلوس مشتركة، توفر مساحة للدراسة والاسترخاء.", en: "Room for two students with a shared seating area, providing space for study and relaxation." },
                    images: [
                        "https://via.placeholder.com/600x400/00CED1/FFFFFF?text=JU+Shared+B1_1",
                        "https://via.placeholder.com/600x400/40E0D0/FFFFFF?text=JU+Shared+B1_2"
                    ]
                }
            ],
            groupC: [
                {
                    id: 'ju-sh-c1',
                    name: { ar: "سكن مشترك C1 (الأردنية)", en: "Shared Housing C1 (Jordanian)" },
                    people: 4,
                    location: { ar: "مبنى 13، الطابق 3", en: "Building 13, 3rd Floor" },
                    price: "1000 دينار/شخص/شهر",
                    facilities: { ar: "4 أسرة، مكاتب، حمامين، واي فاي، بلكونة", en: "4 beds, desks, two bathrooms, Wi-Fi, balcony" },
                    description: { ar: "شقة مشتركة كبيرة بسعة 4 طلاب مع بلكونة خاصة.", en: "Large shared apartment for 4 students with a private balcony." },
                    images: [
                        "https://via.placeholder.com/600x400/FFC0CB/FFFFFF?text=JU+Shared+C1_1",
                        "https://via.placeholder.com/600x400/FFB6C1/FFFFFF?text=JU+Shared+C1_2",
                        "https://via.placeholder.com/600x400/FF1493/FFFFFF?text=JU+Shared+C1_3"
                    ]
                }
            ]
        }
    },
    mu: { // جامعة مؤتة
        name: { ar: "جامعة مؤتة", en: "Mutah University" },
        single: {
            groupA: [
                {
                    id: 'mu-s-a1',
                    name: { ar: "سكن فردي A1 (مؤتة)", en: "Single Housing A1 (Mutah)" },
                    people: 1,
                    location: { ar: "مبنى 15، الطابق 1", en: "Building 15, 1st Floor" },
                    price: "1750 دينار/شهر",
                    facilities: { ar: "مكتب، سرير، حمام خاص، واي فاي", en: "Desk, bed, private bathroom, Wi-Fi" },
                    description: { ar: "غرفة فردية مريحة وقريبة من الكليات الرئيسية.", en: "Comfortable single room close to main faculties." },
                    images: [
                        "https://via.placeholder.com/600x400/4B0082/FFFFFF?text=MU+Single+A1_1",
                        "https://via.placeholder.com/600x400/8A2BE2/FFFFFF?text=MU+Single+A1_2"
                    ]
                }
            ],
            groupB: [
                {
                    id: 'mu-s-b1',
                    name: { ar: "سكن فردي B1 (مؤتة)", en: "Single Housing B1 (Mutah)" },
                    people: 0,
                    location: { ar: "مبنى 16، الطابق 2", en: "Building 16, 2nd Floor" },
                    price: "1600 دينار/شهر",
                    facilities: { ar: "مكتب، سرير، حمام خاص، واي فاي، مساحة دراسية إضافية", en: "Desk, bed, private bathroom, Wi-Fi, extra study space" },
                    description: { ar: "غرفة فردية عملية مع مساحة إضافية للدراسة أو التخزين.", en: "Practical single room with extra space for study or storage." },
                    images: [
                        "https://via.placeholder.com/600x400/0000CD/FFFFFF?text=MU+Single+B1_1",
                        "https://via.placeholder.com/600x400/0000FF/FFFFFF?text=MU+Single+B1_2"
                    ]
                }
            ],
            groupC: [
                {
                    id: 'mu-s-c1',
                    name: { ar: "سكن فردي C1 (مؤتة)", en: "Single Housing C1 (Mutah)" },
                    people: 1,
                    location: { ar: "مبنى 17، الطابق 3", en: "Building 17, 3rd Floor" },
                    price: "1850 دينار/شهر",
                    facilities: { ar: "مكتب، سرير، حمام خاص، واي فاي، إطلالة جبلية", en: "Desk, bed, private bathroom, Wi-Fi, mountain view" },
                    description: { ar: "غرفة فردية بإطلالة طبيعية خلابة، جو هادئ للدراسة.", en: "Single room with a breathtaking natural view, quiet study atmosphere." },
                    images: [
                        "https://via.placeholder.com/600x400/008080/FFFFFF?text=MU+Single+C1_1",
                        "https://via.placeholder.com/600x400/20B2AA/FFFFFF?text=MU+Single+C1_2"
                    ]
                }
            ]
        },
        shared: {
            groupA: [
                {
                    id: 'mu-sh-a1',
                    name: { ar: "سكن مشترك A1 (مؤتة)", en: "Shared Housing A1 (Mutah)" },
                    people: 3,
                    location: { ar: "مبنى 18، الطابق 1", en: "Building 18, 1st Floor" },
                    price: "900 دينار/شخص/شهر",
                    facilities: { ar: "3 أسرة، حمام مشترك، واي فاي، منطقة معيشة مشتركة", en: "3 beds, shared bathroom, Wi-Fi, common living area" },
                    description: { ar: "غرفة مشتركة لثلاثة طلاب، توفر مساحة للتعاون الاجتماعي.", en: "Shared room for three students, providing space for social collaboration." },
                    images: [
                        "https://via.placeholder.com/600x400/FF0000/FFFFFF?text=MU+Shared+A1_1",
                        "https://via.placeholder.com/600x400/FF4500/FFFFFF?text=MU+Shared+A1_2",
                        "https://via.placeholder.com/600x400/FF6347/FFFFFF?text=MU+Shared+A1_3"
                    ]
                }
            ],
            groupB: [
                {
                    id: 'mu-sh-b1',
                    name: { ar: "سكن مشترك B1 (مؤتة)", en: "Shared Housing B1 (Mutah)" },
                    people: 2,
                    location: { ar: "مبنى 19، الطابق 2", en: "Building 19, 2nd Floor" },
                    price: "1000 دينار/شخص/شهر",
                    facilities: { ar: "سريرين، حمام مشترك، واي فاي، مطبخ صغير مشترك", en: "Two beds, shared bathroom, Wi-Fi, small shared kitchen" },
                    description: { ar: "غرفة لطالبين مع مطبخ صغير، مثالية لإعداد الوجبات الخفيفة.", en: "Room for two students with a small kitchen, ideal for preparing light meals." },
                    images: [
                        "https://via.placeholder.com/600x400/8B4513/FFFFFF?text=MU+Shared+B1_1",
                        "https://via.placeholder.com/600x400/A0522D/FFFFFF?text=MU+Shared+B1_2"
                    ]
                }
            ],
            groupC: [
                {
                    id: 'mu-sh-c1',
                    name: { ar: "سكن مشترك C1 (مؤتة)", en: "Shared Housing C1 (Mutah)" },
                    people: 4,
                    location: { ar: "مبنى 20، الطابق 3", en: "Building 20, 3rd Floor" },
                    price: "950 دينار/شخص/شهر",
                    facilities: { ar: "4 أسرة، مكاتب، حمامين، واي فاي، قاعة دراسة مشتركة", en: "4 beds, desks, two bathrooms, Wi-Fi, shared study lounge" },
                    description: { ar: "شقة مشتركة بسعة 4 طلاب مع قاعة دراسة مخصصة.", en: "Shared apartment for 4 students with a dedicated study lounge." },
                    images: [
                        "https://via.placeholder.com/600x400/48D1CC/FFFFFF?text=MU+Shared+C1_1",
                        "https://via.placeholder.com/600x400/40E0D0/FFFFFF?text=MU+Shared+C1_2",
                        "https://via.placeholder.com/600x400/00CED1/FFFFFF?text=MU+Shared+C1_3"
                    ]
                }
            ]
        }
    },
    YU: { // جامعة اليرموك
        name: { ar: "جامعة اليرموك", en: "Yarmouk University" },
        single: {
            groupA: [
                {
                    id: 'yu-s-a1',
                    name: { ar: "سكن فردي A1 (اليرموك)", en: "Single Housing A1 (Yarmouk)" },
                    people: 1,
                    location: { ar: "مبنى 22، الطابق 4", en: "Building 22, 4th Floor" },
                    price: "1900 دينار/شهر",
                    facilities: { ar: "مكتب، سرير، حمام خاص، واي فاي، منطقة جلوس مدمجة", en: "Desk, bed, private bathroom, Wi-Fi, integrated seating area" },
                    description: { ar: "غرفة فردية مريحة مع منطقة جلوس صغيرة للاسترخاء.", en: "Comfortable single room with a small seating area for relaxation." },
                    images: [
                        "https://via.placeholder.com/600x400/2F4F4F/FFFFFF?text=YU+Single+A1_1",
                        "https://via.placeholder.com/600x400/696969/FFFFFF?text=YU+Single+A1_2"
                    ]
                }
            ],
            groupB: [
                {
                    id: 'yu-s-b1',
                    name: { ar: "سكن فردي B1 (اليرموك)", en: "Single Housing B1 (Yarmouk)" },
                    people: 0,
                    location: { ar: "مبنى 23، الطابق 5", en: "Building 23, 5th Floor" },
                    price: "1850 دينار/شهر",
                    facilities: { ar: "مكتب، سرير، حمام خاص، واي فاي، بلكونة صغيرة", en: "Desk, bed, private bathroom, Wi-Fi, small balcony" },
                    description: { ar: "غرفة فردية هادئة مع بلكونة للاستمتاع بالهواء الطلق.", en: "Quiet single room with a balcony to enjoy the fresh air." },
                    images: [
                        "https://via.placeholder.com/600x400/778899/FFFFFF?text=YU+Single+B1_1",
                        "https://via.placeholder.com/600x400/B0C4DE/FFFFFF?text=YU+Single+B1_2"
                    ]
                }
            ],
            groupC: [
                {
                    id: 'yu-s-c1',
                    name: { ar: "سكن فردي C1 (اليرموك)", en: "Single Housing C1 (Yarmouk)" },
                    people: 1,
                    location: { ar: "مبنى 24، الطابق 6", en: "Building 24, 6th Floor" },
                    price: "2000 دينار/شهر",
                    facilities: { ar: "مكتب، سرير، حمام خاص، واي فاي، إطلالة بانورامية", en: "Desk, bed, private bathroom, Wi-Fi, panoramic view" },
                    description: { ar: "غرفة فردية فاخرة مع إطلالة بانورامية على المدينة.", en: "Luxurious single room with a panoramic city view." },
                    images: [
                        "https://via.placeholder.com/600x400/808000/FFFFFF?text=YU+Single+C1_1",
                        "https://via.placeholder.com/600x400/BDB76B/FFFFFF?text=YU+Single+C1_2"
                    ]
                }
            ]
        },
        shared: {
            groupA: [
                {
                    id: 'yu-sh-a1',
                    name: { ar: "سكن مشترك A1 (اليرموك)", en: "Shared Housing A1 (Yarmouk)" },
                    people: 3,
                    location: { ar: "مبنى 25، الطابق 1", en: "Building 25, 1st Floor" },
                    price: "1100 دينار/شخص/شهر",
                    facilities: { ar: "3 أسرة، حمام مشترك، واي فاي، منطقة طعام مشتركة", en: "3 beds, shared bathroom, Wi-Fi, shared dining area" },
                    description: { ar: "غرفة مشتركة لثلاثة طلاب، مثالية للطلاب الذين يحبون الطهي الجماعي.", en: "Shared room for three students, ideal for students who enjoy communal cooking." },
                    images: [
                        "https://via.placeholder.com/600x400/8B008B/FFFFFF?text=YU+Shared+A1_1",
                        "https://via.placeholder.com/600x400/9932CC/FFFFFF?text=YU+Shared+A1_2",
                        "https://via.placeholder.com/600x400/BA55D3/FFFFFF?text=YU+Shared+A1_3"
                    ]
                }
            ],
            groupB: [
                {
                    id: 'yu-sh-b1',
                    name: { ar: "سكن مشترك B1 (اليرموك)", en: "Shared Housing B1 (Yarmouk)" },
                    people: 2,
                    location: { ar: "مبنى 26، الطابق 2", en: "Building 26, 2nd Floor" },
                    price: "1200 دينار/شخص/شهر",
                    facilities: { ar: "سريرين، حمام مشترك، واي فاي، صالة ألعاب", en: "Two beds, shared bathroom, Wi-Fi, game room" },
                    description: { ar: "غرفة لطالبين مع إمكانية الوصول إلى صالة ألعاب صغيرة في السكن.", en: "Room for two students with access to a small game room in the accommodation." },
                    images: [
                        "https://via.placeholder.com/600x400/006400/FFFFFF?text=YU+Shared+B1_1",
                        "https://via.placeholder.com/600x400/228B22/FFFFFF?text=YU+Shared+B1_2"
                    ]
                }
            ],
            groupC: [
                {
                    id: 'yu-sh-c1',
                    name: { ar: "سكن مشترك C1 (اليرموك)", en: "Shared Housing C1 (Yarmouk)" },
                    people: 4,
                    location: { ar: "مبنى 27، الطابق 3", en: "Building 27, 3rd Floor" },
                    price: "1150 دينار/شخص/شهر",
                    facilities: { ar: "4 أسرة، مكاتب، حمامين، واي فاي، منطقة مشتركة للدراسة", en: "4 beds, desks, two bathrooms, Wi-Fi, shared study area" },
                    description: { ar: "شقة مشتركة فسيحة لـ 4 طلاب مع منطقة دراسة مخصصة.", en: "Spacious shared apartment for 4 students with a dedicated study area." },
                    images: [
                        "https://via.placeholder.com/600x400/FF8C00/FFFFFF?text=YU+Shared+C1_1",
                        "https://via.placeholder.com/600x400/FFA500/FFFFFF?text=YU+Shared+C1_2",
                        "https://via.placeholder.com/600x400/FFD700/FFFFFF?text=YU+Shared+C1_3"
                    ]
                }
            ]
        }
    }
};

/**
 * دالة لتعبئة قائمة الجامعات داخل المودال.
 */
function populateUniversitiesList() {
    universitiesList.innerHTML = '';
    Object.keys(roomData).forEach(key => {
        const universityName = roomData[key].name[currentLang]; // Get translated name
        const li = document.createElement('li');
        li.textContent = universityName;
        li.dataset.universityKey = key;
        li.tabIndex = 0;
        li.role = 'button';

        if (selectedUniversityValue === key) {
            li.classList.add('active');
        }

        li.addEventListener('click', () => handleUniversitySelection(key));
        li.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                handleUniversitySelection(key);
            }
        });
        universitiesList.appendChild(li);
    });
}

/**
 * دالة لفتح مودال اختيار الجامعة.
 */
function openUniversityModal() {
    populateUniversitiesList();
    universitySelectionModal.classList.add('show');
}

/**
 * دالة لإغلاق مودال اختيار الجامعة.
 */
function closeUniversityModal() {
    universitySelectionModal.classList.remove('show');
}

/**
 * دالة لمعالجة اختيار الجامعة.
 * @param {string} universityKey - مفتاح الجامعة (aabu, bau, ju).
 */
function handleUniversitySelection(universityKey) {
    selectedUniversityValue = universityKey;
    selectedUniversityName = roomData[selectedUniversityValue].name[currentLang]; // Get translated name
    console.log(`University selected: ${selectedUniversityName}`);

    document.querySelectorAll('#universitiesList li').forEach(li => {
        li.classList.remove('active');
        if (li.dataset.universityKey === universityKey) {
            li.classList.add('active');
        }
    });

    // Update section title based on selected university
    housingTypesTitle.textContent = `${translations[currentLang].typesSectionTitle} ${currentLang === 'ar' ? 'في' : 'in'} ${selectedUniversityName}`;

    hideGroupOptions();
    hideHousingOptions();
    selectedType = null;
    selectedGroup = null;
    document.querySelectorAll('.types .box').forEach(box => {
        box.classList.remove('active');
    });

    closeUniversityModal();
    document.getElementById('types').scrollIntoView({ behavior: 'smooth' });
}

/**
 * دالة لمعالجة اختيار نوع السكن (فردي أو مشترك).
 * @param {string} type - نوع السكن ('single' أو 'shared').
 */
function handleHousingSelection(type) {
    if (!selectedUniversityValue) {
        alert(translations[currentLang].chooseUniFirst); // Translated alert
        return;
    }

    document.querySelectorAll('.types .box').forEach(box => {
        box.classList.remove('active');
    });

    const selectedBox = document.getElementById(`${type}Housing`);
    if (selectedBox) {
        selectedBox.classList.add('active');
        selectedType = type;
        selectedGroup = null;

        showGroupOptions();
        hideHousingOptions();
    } else {
        console.error(`Element not found: ${type}Housing`);
    }
}

/**
 * دالة لعرض خيارات المجموعات (A, B, C)
 */
function showGroupOptions() {
    const universityData = roomData[selectedUniversityValue];
    const availableGroups = universityData?.[selectedType] ? Object.keys(universityData[selectedType]) : [];

    if (availableGroups.length === 0) {
        groupOptions.innerHTML = `<p>${translations[currentLang].noGroups}</p>`; // Translated message
        groupOptions.classList.add('show');
        return;
    }

    groupOptions.innerHTML = availableGroups.map(groupKey => `
        <div class="group-box" data-group-key="${groupKey}">${translations[currentLang].groupPrefix}${groupKey.replace('group', '')}</div>
    `).join('');
    groupOptions.classList.add('show');
}

/**
 * دالة لإخفاء خيارات المجموعات
 */
function hideGroupOptions() {
    groupOptions.classList.remove('show');
    groupOptions.innerHTML = '';
}

/**
 * دالة لإخفاء خيارات السكنات
 */
function hideHousingOptions() {
    housingOptions.style.opacity = '0';
    setTimeout(() => {
        housingOptions.style.display = 'none';
        housingList.innerHTML = '';
    }, 300);
}

/**
 * دالة لمعالجة اختيار مجموعة فرعية (A, B, C)
 * @param {string} groupKey - مفتاح المجموعة ('groupA', 'groupB', إلخ).
 */
function handleGroupSelection(groupKey) {
    document.querySelectorAll('.group-options .group-box').forEach(box => {
        box.classList.remove('active');
    });

    const selectedGroupBox = groupOptions.querySelector(`[data-group-key="${groupKey}"]`);
    if (selectedGroupBox) {
        selectedGroupBox.classList.add('active');
        selectedGroup = groupKey;
        updateHousingOptions();
    }
}

/**
 * دالة لتحديث وعرض خيارات السكن المتاحة بناءً على الجامعة ونوع السكن والمجموعة المحددة.
 */
function updateHousingOptions() {
    if (!selectedType || !selectedUniversityValue || !selectedGroup) {
        hideHousingOptions();
        return;
    }

    const universityData = roomData[selectedUniversityValue];
    let options = universityData?.[selectedType]?.[selectedGroup];

    housingListTitle.textContent = `${translations[currentLang].housingListTitlePrefix} ${roomData[selectedUniversityValue].name[currentLang]} - ${selectedType === 'single' ? translations[currentLang].singleHousingBox.title : translations[currentLang].sharedHousingBox.title} (${translations[currentLang].groupPrefix}${selectedGroup.replace('group', '')})`;

    if (!options || options.length === 0) {
        housingList.innerHTML = `<li>${translations[currentLang].notAvailable}</li>`; // Translated message
        housingOptions.style.display = 'block';
        housingOptions.style.opacity = '1';
        return;
    }

    options.sort((a, b) => {
        if (selectedType === 'single') {
            return a.people - b.people;
        } else {
            const order = [3, 2, 1, 0, 4];
            const indexA = order.indexOf(a.people);
            const indexB = order.indexOf(b.people);

            if (indexA !== -1 && indexB !== -1) {
                return indexA - indexB;
            }
            if (indexA !== -1) return -1;
            if (indexB !== -1) return 1;
            return a.people - b.people;
        }
    });


    housingList.innerHTML = options.map(opt => {
        let availabilityText;

        if (selectedType === 'single') {
            if (opt.people >= 1) {
                availabilityText = translations[currentLang].full;
            } else {
                availabilityText = `${translations[currentLang].availableFor} 1 ${translations[currentLang].person}`;
            }
        } else {
            const maxCapacity = 4;
            if (opt.people >= maxCapacity) {
                availabilityText = translations[currentLang].full;
            } else if (opt.people === 0) {
                availabilityText = `${translations[currentLang].availableFor} 4 ${translations[currentLang].people}`;
            } else {
                const remainingCapacity = maxCapacity - opt.people;
                if (remainingCapacity === 1) {
                    availabilityText = `${translations[currentLang].availableFor} 1 ${translations[currentLang].person}`;
                } else if (remainingCapacity > 1 && remainingCapacity <= 3) {
                    availabilityText = `${translations[currentLang].availableFor} ${remainingCapacity} ${translations[currentLang].people}`;
                } else {
                    availabilityText = `${translations[currentLang].currentCapacity}: ${opt.people} ${translations[currentLang].people}`;
                }
            }
        }

        return `<li data-housing-id="${opt.id}">
                    ${opt.name[currentLang]} - ${availabilityText}
                    <button class="view-details-btn" data-housing-id="${opt.id}">${translations[currentLang].viewDetails}</button>
                </li>`;
    }).join('');

    housingOptions.style.display = 'block';
    setTimeout(() => {
        housingOptions.style.opacity = '1';
    }, 10);
}

/**
 * دالة لفتح مودال تفاصيل السكن.
 * @param {string} housingId - ID السكن المطلوب عرض تفاصيله.
 */
function showHousingDetailsModal(housingId) {
    const universityData = roomData[selectedUniversityValue];
    const groupData = universityData?.[selectedType]?.[selectedGroup];
    const housing = groupData ? groupData.find(h => h.id === housingId) : null;

    if (housing) {
        housingDetailsTitle.textContent = housing.name[currentLang]; // Translated name

        housingDetailsImages.innerHTML = '';
        if (housing.images && housing.images.length > 0) {
            housing.images.forEach(imageUrl => {
                const imgElement = document.createElement('img');
                imgElement.src = imageUrl;
                imgElement.alt = housing.name[currentLang];
                housingDetailsImages.appendChild(imgElement);
            });
        } else {
            housingDetailsImages.innerHTML = `<p style="text-align: center; color: #777;">${currentLang === 'ar' ? 'لا تتوفر صور إضافية لهذا السكن.' : 'No additional images available for this accommodation.'}</p>`;
        }

        housingDetailsLocation.textContent = housing.location[currentLang]; // Translated location
        housingDetailsPeople.textContent = housing.people;
        housingDetailsPrice.textContent = housing.price;
        housingDetailsFacilities.textContent = housing.facilities[currentLang]; // Translated facilities
        housingDetailsDescription.textContent = housing.description[currentLang]; // Translated description

        housingDetailsModal.classList.add('show');
    } else {
        alert(currentLang === 'ar' ? 'عفواً، لم يتم العثور على تفاصيل لهذا السكن.' : 'Sorry, details for this accommodation were not found.');
    }
}

/**
 * دالة لإغلاق مودال تفاصيل السكن.
 */
function closeHousingDetailsModal() {
    housingDetailsModal.classList.remove('show');
}


// ************* Event Listeners *************

if (openUniversityModalBtn) {
    openUniversityModalBtn.addEventListener('click', (e) => {
        e.preventDefault();
        openUniversityModal();
    });
}

if (closeUniversityModalBtn) {
    closeUniversityModalBtn.addEventListener('click', closeUniversityModal);
}

universitySelectionModal.addEventListener('click', (event) => {
    if (event.target === universitySelectionModal) {
        closeUniversityModal();
    }
});

document.querySelectorAll('.types .box').forEach(box => {
    box.addEventListener('click', () => {
        const type = box.id.replace('Housing', '');
        handleHousingSelection(type);
    });
    box.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const type = box.id.replace('Housing', '');
            handleHousingSelection(type);
        }
    });
});

groupOptions.addEventListener('click', (event) => {
    const clickedGroupBox = event.target.closest('.group-box');
    if (clickedGroupBox) {
        const groupKey = clickedGroupBox.dataset.groupKey;
        handleGroupSelection(groupKey);
    }
});

housingList.addEventListener('click', (event) => {
    const viewDetailsButton = event.target.closest('.view-details-btn');
    if (viewDetailsButton) {
        const housingId = viewDetailsButton.dataset.housingId;
        showHousingDetailsModal(housingId);
    }
});

closeHousingDetailsModalBtn.addEventListener('click', closeHousingDetailsModal);

housingDetailsModal.addEventListener('click', (event) => {
    if (event.target === housingDetailsModal) {
        closeHousingDetailsModal();
    }
});

// Initial load: update content based on stored language, then hide modals
window.addEventListener('load', () => {
    updateContent(); // Apply initial language setting
    closeUniversityModal();
    hideGroupOptions();
    hideHousingOptions();
});