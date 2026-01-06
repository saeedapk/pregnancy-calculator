// Pregnancy Calculator Logic
const PregnancyCalculator = {
    // Constants
    PREGNANCY_DURATION_DAYS: 280, // 40 weeks

    // Calculate pregnancy information from LMP date
    calculate(lmpDate) {
        const lmp = new Date(lmpDate);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        lmp.setHours(0, 0, 0, 0);

        // Calculate due date (LMP + 280 days)
        const dueDate = new Date(lmp);
        dueDate.setDate(dueDate.getDate() + this.PREGNANCY_DURATION_DAYS);

        // Calculate days pregnant
        const daysPregnant = Math.floor((today - lmp) / (1000 * 60 * 60 * 24));

        // Calculate current week and day
        const currentWeek = Math.floor(daysPregnant / 7);
        const currentDay = daysPregnant % 7;

        // Calculate days remaining
        const daysRemaining = Math.max(0, Math.floor((dueDate - today) / (1000 * 60 * 60 * 24)));

        // Calculate trimester
        let trimester;
        if (currentWeek <= 12) {
            trimester = 1;
        } else if (currentWeek <= 26) {
            trimester = 2;
        } else {
            trimester = 3;
        }

        // Calculate progress percentage
        const progressPercentage = Math.min(100, Math.max(0, (daysPregnant / this.PREGNANCY_DURATION_DAYS) * 100));

        // Conception date (approximately 2 weeks after LMP)
        const conceptionDate = new Date(lmp);
        conceptionDate.setDate(conceptionDate.getDate() + 14);

        return {
            lmpDate: lmp,
            dueDate: dueDate,
            conceptionDate: conceptionDate,
            currentWeek: Math.min(40, Math.max(0, currentWeek)),
            currentDay: currentDay,
            daysPregnant: daysPregnant,
            daysRemaining: daysRemaining,
            trimester: trimester,
            progressPercentage: progressPercentage,
            isValid: daysPregnant >= 0 && daysPregnant <= this.PREGNANCY_DURATION_DAYS + 14
        };
    },

    // Format date for display
    formatDate(date, lang = 'en') {
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        return date.toLocaleDateString(lang, options);
    },

    // Get trimester name
    getTrimesterName(trimester, lang = 'en') {
        const names = {
            en: ['First', 'Second', 'Third'],
            ar: ['الأول', 'الثاني', 'الثالث'],
            es: ['Primero', 'Segundo', 'Tercero'],
            fr: ['Premier', 'Deuxième', 'Troisième'],
            de: ['Erstes', 'Zweites', 'Drittes'],
            it: ['Primo', 'Secondo', 'Terzo'],
            pt: ['Primeiro', 'Segundo', 'Terceiro'],
            ru: ['Первый', 'Второй', 'Третий'],
            zh: ['第一', '第二', '第三'],
            ja: ['第1', '第2', '第3'],
            ko: ['첫째', '둘째', '셋째'],
            hi: ['पहला', 'दूसरा', 'तीसरा'],
            tr: ['Birinci', 'İkinci', 'Üçüncü']
        };

        const langNames = names[lang] || names.en;
        return langNames[trimester - 1] || langNames[0];
    },

    // Get baby size comparison for each week
    getBabySize(week) {
        const sizes = {
            4: { size: 'Poppy seed', cm: 0.1 },
            5: { size: 'Sesame seed', cm: 0.2 },
            6: { size: 'Lentil', cm: 0.4 },
            7: { size: 'Blueberry', cm: 0.8 },
            8: { size: 'Kidney bean', cm: 1.6 },
            9: { size: 'Grape', cm: 2.3 },
            10: { size: 'Kumquat', cm: 3.1 },
            11: { size: 'Fig', cm: 4.1 },
            12: { size: 'Lime', cm: 5.4 },
            13: { size: 'Pea pod', cm: 7.4 },
            14: { size: 'Lemon', cm: 8.7 },
            15: { size: 'Apple', cm: 10.1 },
            16: { size: 'Avocado', cm: 11.6 },
            17: { size: 'Turnip', cm: 13 },
            18: { size: 'Bell pepper', cm: 14.2 },
            19: { size: 'Mango', cm: 15.3 },
            20: { size: 'Banana', cm: 16.4 },
            21: { size: 'Carrot', cm: 26.7 },
            22: { size: 'Spaghetti squash', cm: 27.8 },
            23: { size: 'Large mango', cm: 28.9 },
            24: { size: 'Ear of corn', cm: 30 },
            25: { size: 'Rutabaga', cm: 34.6 },
            26: { size: 'Scallion', cm: 35.6 },
            27: { size: 'Cauliflower', cm: 36.6 },
            28: { size: 'Eggplant', cm: 37.6 },
            29: { size: 'Butternut squash', cm: 38.6 },
            30: { size: 'Cabbage', cm: 39.9 },
            31: { size: 'Coconut', cm: 41.1 },
            32: { size: 'Jicama', cm: 42.4 },
            33: { size: 'Pineapple', cm: 43.7 },
            34: { size: 'Cantaloupe', cm: 45 },
            35: { size: 'Honeydew melon', cm: 46.2 },
            36: { size: 'Romaine lettuce', cm: 47.4 },
            37: { size: 'Swiss chard', cm: 48.6 },
            38: { size: 'Leek', cm: 49.8 },
            39: { size: 'Watermelon', cm: 50.7 },
            40: { size: 'Pumpkin', cm: 51.2 }
        };

        return sizes[week] || { size: 'Tiny', cm: 0 };
    },

    // Get week information
    getWeekInfo(week) {
        const weekData = {
            1: {
                development: "Your pregnancy begins with the first day of your last menstrual period.",
                symptoms: "You may not experience any symptoms yet.",
                tips: "Start taking prenatal vitamins if you haven't already."
            },
            4: {
                development: "The blastocyst implants in the uterine lining. The placenta begins to form.",
                symptoms: "Light spotting, fatigue, breast tenderness may begin.",
                tips: "Avoid alcohol, smoking, and limit caffeine intake."
            },
            8: {
                development: "Baby's facial features are forming. Arms and legs are developing.",
                symptoms: "Morning sickness, frequent urination, mood swings.",
                tips: "Eat small, frequent meals to help with nausea."
            },
            12: {
                development: "Baby can make sucking movements. Fingernails are forming.",
                symptoms: "Nausea may start to decrease. More energy.",
                tips: "Good time for dental checkup. Schedule prenatal screenings."
            },
            16: {
                development: "Baby can hear sounds. Bones are hardening.",
                symptoms: "You may start to feel baby's movements (quickening).",
                tips: "Start sleeping on your side for better blood flow."
            },
            20: {
                development: "Baby is developing taste buds. Can recognize your voice.",
                symptoms: "Backaches, leg cramps may begin.",
                tips: "Stay hydrated and do gentle stretches."
            },
            24: {
                development: "Baby's lungs are developing. Can respond to sounds.",
                symptoms: "Braxton Hicks contractions may begin.",
                tips: "Take glucose tolerance test. Monitor baby's movements."
            },
            28: {
                development: "Baby's eyes can open and close. Brain is growing rapidly.",
                symptoms: "Shortness of breath, trouble sleeping.",
                tips: "Start counting kicks. Prepare for third trimester."
            },
            32: {
                development: "Baby is gaining weight. Practicing breathing movements.",
                symptoms: "Frequent urination returns. Heartburn may increase.",
                tips: "Pack your hospital bag. Attend childbirth classes."
            },
            36: {
                development: "Baby's lungs are nearly mature. Head may engage in pelvis.",
                symptoms: "Increased pelvic pressure. Nesting instinct.",
                tips: "Know the signs of labor. Finalize birth plan."
            },
            40: {
                development: "Baby is full term and ready for birth!",
                symptoms: "Possible loss of mucus plug, water breaking, contractions.",
                tips: "Rest as much as possible. Contact your healthcare provider if labor begins."
            }
        };

        // Find the closest week data
        const availableWeeks = Object.keys(weekData).map(Number).sort((a, b) => a - b);
        let closestWeek = availableWeeks[0];

        for (const w of availableWeeks) {
            if (w <= week) closestWeek = w;
            else break;
        }

        return weekData[closestWeek] || weekData[1];
    }
};

// Initialize calculator on page load
document.addEventListener('DOMContentLoaded', () => {
    const calculateBtn = document.getElementById('calculateBtn');
    const lmpDateInput = document.getElementById('lmpDate');
    const calcResults = document.getElementById('calcResults');

    if (calculateBtn && lmpDateInput) {
        // Set max date to today
        const today = new Date().toISOString().split('T')[0];
        lmpDateInput.max = today;

        // Set min date to 42 weeks ago
        const minDate = new Date();
        minDate.setDate(minDate.getDate() - 294);
        lmpDateInput.min = minDate.toISOString().split('T')[0];

        calculateBtn.addEventListener('click', () => {
            const lmpValue = lmpDateInput.value;

            if (!lmpValue) {
                alert(i18n.t('quickCalc.enterDate') || 'Please enter your last menstrual period date');
                return;
            }

            const result = PregnancyCalculator.calculate(lmpValue);

            if (!result.isValid) {
                alert(i18n.t('quickCalc.invalidDate') || 'Please enter a valid date');
                return;
            }

            // Update results
            const dueDateEl = document.getElementById('dueDateResult');
            const currentWeekEl = document.getElementById('currentWeekResult');
            const daysRemainingEl = document.getElementById('daysRemainingResult');
            const trimesterEl = document.getElementById('trimesterResult');
            const heroWeekEl = document.getElementById('heroWeek');

            if (dueDateEl) {
                dueDateEl.textContent = PregnancyCalculator.formatDate(result.dueDate, i18n.currentLang);
            }

            if (currentWeekEl) {
                const weeksText = i18n.translations.common?.weeks || 'weeks';
                const daysText = i18n.translations.common?.days || 'days';
                currentWeekEl.textContent = `${result.currentWeek} ${weeksText}, ${result.currentDay} ${daysText}`;
            }

            if (daysRemainingEl) {
                const daysText = i18n.translations.common?.days || 'days';
                daysRemainingEl.textContent = `${result.daysRemaining} ${daysText}`;
            }

            if (trimesterEl) {
                trimesterEl.textContent = PregnancyCalculator.getTrimesterName(result.trimester, i18n.currentLang);
            }

            if (heroWeekEl) {
                heroWeekEl.textContent = result.currentWeek;
            }

            // Show results
            if (calcResults) {
                calcResults.style.display = 'grid';
                calcResults.classList.add('show');
            }

            // Save to localStorage
            localStorage.setItem('pregnancyData', JSON.stringify({
                lmpDate: lmpValue,
                calculated: new Date().toISOString()
            }));
        });

        // Load saved data - wait for translations to load first
        const savedData = localStorage.getItem('pregnancyData');
        if (savedData) {
            const data = JSON.parse(savedData);
            lmpDateInput.value = data.lmpDate;
            // Auto-calculate after translations are loaded
            const waitForTranslations = () => {
                if (i18n.translations && i18n.translations.common) {
                    calculateBtn.click();
                } else {
                    setTimeout(waitForTranslations, 50);
                }
            };
            setTimeout(waitForTranslations, 50);
        }
    }
});
