document.addEventListener('DOMContentLoaded', () => {
    if ('serviceWorker' in navigator && window.location.protocol !== 'file:') {
        navigator.serviceWorker.register('./service-worker.js').catch(() => {});
    }

    const nowGc = new Date();
    const todayEth = EthCalendar.toEthiopian(nowGc);

    let activeLang = 'en';
    let viewYear = todayEth.year;
    let viewMonth = todayEth.month;
    let selectedEth = { ...todayEth };

    const T = {
        en: {
            brandTitle: "Ethiopian Calendar",
            brandSub: "Bahire Hasab & Holiday Tracker",
            tabs: ["Dashboard", "Monthly Calendar", "Date Converter", "Holidays", "Reminders", "Events", "Culture", "Settings", "About"],
            todayBadge: "TODAY",
            gcLabel: "Gregorian",
            ecSuffix: "E.C.",
            monthlyView: "Monthly View",
            dateConverter: "Date Converter",
            addReminder: "Add Reminder",
            upcomingHolidays: "Upcoming Holidays",
            upcomingReminders: "Upcoming Reminders & Events",
            noReminders: "No items saved yet.",
            weekdays: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
            shortWeekdays: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
            months: ["Meskerem", "Tikimt", "Hidar", "Tahsas", "Tir", "Yekatit", "Megabit", "Miyazya", "Ginbot", "Sene", "Hamle", "Nehase", "Pagume"],
            daysWord: "Days",
            weatherTitle: "Weather Condition",
            refreshOnline: "Refresh Online",
            saveBtn: "Save",
            weatherConds: { sunny: "Sunny / Clear", cloudy: "Partly Cloudy", rainy: "Rainy", cool: "Cool / Breezy" },
            personalNotesTitle: "Personal Self-Notes",
            deleteBtn: "Delete",
            clockPrefix: "Time",
            ethClockPrefix: "Ethiopian Time"
        },
        am: {
            brandTitle: "የኢትዮጵያ ቀን መቁጠሪያ",
            brandSub: "ባሕረ ሃሳብ እና የበዓላት መከታተያ",
            tabs: ["ዳሽቦርድ", "ወርሃዊ ካላንደር", "ቀን መቀየሪያ", "በዓላት", "ማስታወሻዎች", "ዝግጅቶች", "ባህልና ሰዓት", "ቅንብር", "ስለ ፕሮጀክቱ"],
            todayBadge: "ዛሬ",
            gcLabel: "የፈረንጆች",
            ecSuffix: "ዓ.ም",
            monthlyView: "ወርሃዊ እይታ",
            dateConverter: "ቀን መቀየሪያ",
            addReminder: "ማስታወሻ ጨምር",
            upcomingHolidays: "መጪ በዓላት",
            upcomingReminders: "መጪ ማስታወሻዎች እና ዝግጅቶች",
            noReminders: "እስካሁን የተቀመጠ ነገር የለም።",
            weekdays: ["እሑድ", "ሰኞ", "ማክሰኞ", "ረቡዕ", "ሐሙስ", "ዓርብ", "ቅዳሜ"],
            shortWeekdays: ["እሑድ", "ሰኞ", "ማክሰ", "ረቡዕ", "ሐሙስ", "ዓርብ", "ቅዳሜ"],
            months: ["መስከረም", "ጥቅምት", "ኅዳር", "ታኅሣሥ", "ጥር", "የካቲት", "መጋቢት", "ሚያዝያ", "ግንቦት", "ሰኔ", "ሐምሌ", "ነሐሴ", "ጳጉሜን"],
            daysWord: "ቀናት",
            weatherTitle: "የአየር ሁኔታ",
            refreshOnline: "Online አድስ",
            saveBtn: "አስቀምጥ",
            weatherConds: { sunny: "ጸሐያማ", cloudy: "ደመናማ", rainy: "ዝናባማ", cool: "ቀዝቃዛ / ነፋሻማ" },
            personalNotesTitle: "ለራስ ሃሳብ ማስታወሻ",
            deleteBtn: "አጥፋ",
            clockPrefix: "ሰዓት",
            ethClockPrefix: "የኢትዮጵያ ሰዓት"
        },
        ti: {
            brandTitle: "ኢትዮጵያዊ ዓውደ-ኣዋርሕ",
            brandSub: "ባሕረ ሓሳብን መከታተሊ በዓላትን",
            tabs: ["ዳሽቦርድ", "ወርሓዊ ካላንደር", "መቀየሪ ዕለት", "በዓላት", "መዘከሪታት", "ምድባት", "ባህልን ሰዓትን", "ቅጥዕታት", "ብዛዕባ"],
            todayBadge: "ሎሚ",
            gcLabel: "ፈረንጂ",
            ecSuffix: "ዓ.ም",
            monthlyView: "ወርሓዊ ርእይቶ",
            dateConverter: "መቀየሪ ዕለት",
            addReminder: "መዘከሪ ወስኽ",
            upcomingHolidays: "ዝመጽእ በዓላት",
            upcomingReminders: "ዝመጽእ መዘከሪታትን ምድባትን",
            noReminders: "ዝተቀመጠ ነገር የለን።",
            weekdays: ["ሰንበት", "ሰኑይ", "ሰሉስ", "ረቡዕ", "ሓሙስ", "ዓርቢ", "ቀዳም"],
            shortWeekdays: ["ሰንበ", "ሰኑይ", "ሰሉስ", "ረቡዕ", "ሓሙስ", "ዓርቢ", "ቀዳም"],
            months: ["መስከረም", "ጥቅምቲ", "ሕዳር", "ታሕሳስ", "ጥሪ", "ለካቲት", "መጋቢት", "ሚያዝያ", "ግንቦት", "ሰነ", "ሓምለ", "ነሓሰ", "ጳጉሜን"],
            daysWord: "መዓልታት",
            weatherTitle: "ኩነታት ኣየር",
            refreshOnline: "Online ኣሕድስ",
            saveBtn: "ዓቅብ",
            weatherConds: { sunny: "ጸሓያዊ", cloudy: "ደበናዊ", rainy: "ዝናባዊ", cool: "ዝሑል" },
            personalNotesTitle: "ናይ ርእሲ ሓሳብ መዘከሪ",
            deleteBtn: "ኣጥፍእ",
            clockPrefix: "ሰዓት",
            ethClockPrefix: "ሰዓት ኢትዮጵያ"
        },
        om: {
            brandTitle: "Dhahaan Barii Itoophiyaa",
            brandSub: "Bahire Hasab fi Hordoffii Ayyaanaa",
            tabs: ["Daashboordii", "Kalaandarii Ji'aa", "Jijjiirtuu Guyyaa", "Ayyaanota", "Yaadannoo", "Sagantaa", "Aadaa fi Sa'aatii", "Sajoo", "Waa'ee"],
            todayBadge: "HAR'A",
            gcLabel: "Faranjii",
            ecSuffix: "A.L.I",
            monthlyView: "Ilaalcha Ji'aa",
            dateConverter: "Jijjiirtuu Guyyaa",
            addReminder: "Yaadannoo Hori",
            upcomingHolidays: "Ayyaanota Dhufan",
            upcomingReminders: "Yaadannoo fi Sagantaa Dhufan",
            noReminders: "Wantoonni galmaa'an hin jiran.",
            weekdays: ["Dilbata", "Wiixata", "Qibxata", "Roobii", "Kamisa", "Jimaata", "Sanbata"],
            shortWeekdays: ["Dil", "Wix", "Qib", "Rob", "Kam", "Jim", "San"],
            months: ["Fulbaana", "Onkololeessa", "Sadaasa", "Muddee", "Amajjii", "Guraandhala", "Bitootessa", "Ebla", "Caamsaa", "Waxabajjii", "Adoolessa", "Hagayya", "Qaammee"],
            daysWord: "Guyyoota",
            weatherTitle: "Haala Qilleensaa",
            refreshOnline: "Online Haaromsi",
            saveBtn: "Olkaa'i",
            weatherConds: { sunny: "Aduu / Ifa", cloudy: "Duumeessa'aa", rainy: "Rooba'aa", cool: "Qabbanaa'aa" },
            personalNotesTitle: "Yaadannoo Yaada Mataa",
            deleteBtn: "Haqi",
            clockPrefix: "Sa'aatii",
            ethClockPrefix: "Sa'aatii Itoophiyaa"
        }
    };

    const langSelect = document.getElementById('lang-select');
    const settingsLang = document.getElementById('settings-lang');
    const themeToggleBtn = document.getElementById('theme-toggle-btn');

    function switchTab(tabName) {
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.tab === tabName);
        });
        document.querySelectorAll('.tab-panel').forEach(panel => {
            panel.classList.toggle('active', panel.id === `tab-${tabName}`);
        });
    }

    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    document.getElementById('quick-monthly-btn').addEventListener('click', () => switchTab('monthly'));
    document.getElementById('quick-converter-btn').addEventListener('click', () => switchTab('converter'));
    document.getElementById('quick-reminder-btn').addEventListener('click', () => switchTab('reminders'));

    themeToggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        themeToggleBtn.textContent = document.body.classList.contains('dark-mode') ? '🌙' : '☀';
    });

    function getMonthName(m) {
        return T[activeLang].months[m - 1] || EthCalendar.monthsAm[m - 1];
    }

    function formatEth12Hour(d, lang) {
        const h24 = d.getHours();
        const mins = String(d.getMinutes()).padStart(2, '0');
        const ethHr = ((h24 + 6) % 12) || 12;
        if (lang === 'en') {
            const part = h24 < 6 ? "Night" : h24 < 12 ? "Morning" : h24 < 18 ? "Afternoon" : "Evening";
            return `${ethHr}:${mins} (${part})`;
        }
        if (lang === 'ti') {
            const part = h24 < 6 ? "ለይቲ" : h24 < 12 ? "ንጉሆ" : h24 < 18 ? "ድሕሪ ቀትሪ" : "ምሸት";
            return `${part} ${ethHr}:${mins}`;
        }
        if (lang === 'om') {
            const part = h24 < 6 ? "Halkan" : h24 < 12 ? "Ganama" : h24 < 18 ? "Waaree booda" : "Galgalala";
            return `${part} ${ethHr}:${mins}`;
        }
        const part = h24 < 6 ? "ሌሊት" : h24 < 12 ? "ጠዋት" : h24 < 18 ? "ከሰዓት" : "ማታ";
        return `${part} ${ethHr}:${mins}`;
    }

    function updateClocks() {
        const now = new Date();
        const t = T[activeLang];
        const stdStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        const ethStr = formatEth12Hour(now, activeLang);
        const line = `${t.clockPrefix}: ${stdStr}  |  ${t.ethClockPrefix}: ${ethStr}`;
        document.getElementById('hero-clock-display').textContent = line;
        const cEl = document.getElementById('culture-live-time');
        if (cEl) cEl.textContent = line;
    }

    function renderWeather() {
        const t = T[activeLang];
        const city = document.getElementById('weather-city').value.trim() || 'Gondar';
        const condKey = document.getElementById('weather-cond').value;
        const condLabel = t.weatherConds[condKey] || condKey;
        const temp = document.getElementById('weather-temp').value || '22';
        document.getElementById('weather-output').textContent = `${city}: ${condLabel} • ${temp}°C`;
    }

    document.getElementById('weather-save-btn').addEventListener('click', () => {
        try {
            localStorage.setItem('eth_cal_weather_v2', JSON.stringify({
                city: document.getElementById('weather-city').value,
                cond: document.getElementById('weather-cond').value,
                temp: document.getElementById('weather-temp').value
            }));
        } catch (e) {}
        renderWeather();
    });

    document.getElementById('weather-online-btn').addEventListener('click', async () => {
        const city = document.getElementById('weather-city').value.trim() || 'Gondar';
        if (!navigator.onLine) { renderWeather(); return; }
        try {
            const gRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`);
            const gData = await gRes.json();
            if (!gData.results || !gData.results.length) { renderWeather(); return; }
            const { latitude, longitude, name } = gData.results[0];
            const wRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`);
            const wData = await wRes.json();
            if (wData.current_weather) {
                const temp = wData.current_weather.temperature;
                const code = wData.current_weather.weathercode;
                document.getElementById('weather-city').value = name || city;
                document.getElementById('weather-temp').value = temp;
                document.getElementById('weather-cond').value = code === 0 ? 'sunny' : code >= 51 ? 'rainy' : temp <= 15 ? 'cool' : 'cloudy';
            }
        } catch (e) {}
        renderWeather();
    });

    function getNotes() {
        try { return JSON.parse(localStorage.getItem('eth_cal_self_notes_v2') || '[]'); } catch (e) { return []; }
    }
    function setNotes(arr) {
        try { localStorage.setItem('eth_cal_self_notes_v2', JSON.stringify(arr)); } catch (e) {}
    }

    function renderNotes() {
        const ul = document.getElementById('personal-notes-list');
        const notes = getNotes();
        ul.innerHTML = '';
        notes.forEach(n => {
            const li = document.createElement('li');
            const sp = document.createElement('span');
            sp.textContent = n.text;
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'del-mini-btn';
            btn.textContent = T[activeLang].deleteBtn;
            btn.addEventListener('click', () => {
                setNotes(getNotes().filter(x => x.id !== n.id));
                renderNotes();
            });
            li.appendChild(sp);
            li.appendChild(btn);
            ul.appendChild(li);
        });
    }

    document.getElementById('personal-note-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const inp = document.getElementById('personal-note-input');
        const val = inp.value.trim();
        if (!val) return;
        const arr = getNotes();
        arr.unshift({ id: Date.now(), text: val });
        setNotes(arr);
        inp.value = '';
        renderNotes();
    });

    function renderUpcomingHolidays() {
        const box = document.getElementById('upcoming-holidays-list');
        box.innerHTML = '';
        const list = (typeof EthHolidays !== 'undefined' && EthHolidays.getUpcomingHolidays)
            ? EthHolidays.getUpcomingHolidays(nowGc, 4)
            : [];
        list.forEach(item => {
            const div = document.createElement('div');
            div.className = 'holiday-tile';
            const title = activeLang === 'en' && item.nameEn ? item.nameEn : item.name;
            div.innerHTML = `<strong>${title}</strong><span>${item.ethDateText} (${item.gcDate.toLocaleDateString()})</span>`;
            box.appendChild(div);
        });
    }

    function renderMonthlyView() {
        const t = T[activeLang];
        document.getElementById('cal-month-year').textContent = `${getMonthName(viewMonth)} ${viewYear} ${t.ecSuffix}`;
        const ev = EthCalendar.getEvangelist(viewYear);
        document.getElementById('evangelist-label').textContent = activeLang === 'en' ? ev.en : ev.am;

        const wkRow = document.getElementById('cal-weekdays');
        wkRow.innerHTML = '';
        t.shortWeekdays.forEach(w => {
            const d = document.createElement('div');
            d.textContent = w;
            wkRow.appendChild(d);
        });

        const grid = document.getElementById('cal-days-grid');
        grid.innerHTML = '';
        const firstGc = EthCalendar.toGregorian(viewYear, viewMonth, 1);
        for (let i = 0; i < firstGc.getDay(); i++) {
            grid.appendChild(document.createElement('div'));
        }
        const maxD = EthCalendar.getDaysInMonth(viewYear, viewMonth);
        for (let d = 1; d <= maxD; d++) {
            const cell = document.createElement('div');
            cell.className = 'cal-day';
            if (viewYear === todayEth.year && viewMonth === todayEth.month && d === todayEth.day) {
                cell.classList.add('is-today');
            }
            const gcD = EthCalendar.toGregorian(viewYear, viewMonth, d);
            cell.innerHTML = `<span class="d-eth">${d}</span><span class="d-gc">${gcD.getDate()}/${gcD.getMonth() + 1}</span>`;
            cell.addEventListener('click', () => {
                selectedEth = { year: viewYear, month: viewMonth, day: d };
                renderRemindersList();
                switchTab('reminders');
            });
            grid.appendChild(cell);
        }

        const mGrid = document.getElementById('months-13-grid');
        mGrid.innerHTML = '';
        for (let m = 1; m <= 13; m++) {
            const card = document.createElement('div');
            card.className = 'm13-card';
            card.innerHTML = `<strong>${m}. ${getMonthName(m)}</strong><span>${EthCalendar.getDaysInMonth(viewYear, m)} ${t.daysWord}</span>`;
            card.addEventListener('click', () => { viewMonth = m; renderMonthlyView(); });
            mGrid.appendChild(card);
        }
    }

    function renderRemindersList() {
        const ul = document.getElementById('date-reminders-list');
        const dashBox = document.getElementById('upcoming-reminders-box');
        const key = `${selectedEth.year}-${selectedEth.month}-${selectedEth.day}`;
        const items = (typeof ReminderManager !== 'undefined') ? ReminderManager.getByDate(key) : [];
        ul.innerHTML = '';
        if (!items.length) {
            dashBox.textContent = T[activeLang].noReminders;
            return;
        }
        dashBox.innerHTML = '';
        items.forEach(it => {
            const li = document.createElement('li');
            const sp = document.createElement('span');
            sp.textContent = `${getMonthName(selectedEth.month)} ${selectedEth.day}: ${it.text}`;
            const del = document.createElement('button');
            del.type = 'button';
            del.className = 'del-mini-btn';
            del.textContent = T[activeLang].deleteBtn;
            del.addEventListener('click', () => {
                ReminderManager.remove(key, it.id);
                renderRemindersList();
            });
            li.appendChild(sp);
            li.appendChild(del);
            ul.appendChild(li);

            const p = document.createElement('div');
            p.className = 'holiday-tile';
            p.innerHTML = `<strong>${it.text}</strong><span>${getMonthName(selectedEth.month)} ${selectedEth.day}, ${selectedEth.year}</span>`;
            dashBox.appendChild(p);
        });
    }

    function renderBahireHasab() {
        const yr = parseInt(document.getElementById('bh-year-input').value, 10) || todayEth.year;
        const bh = EthCalendar.calculateBahireHasab(yr);
        document.getElementById('bh-summary-box').textContent =
            `${bh.evangelist.am} | ወንበር፡ ${bh.wenber} | አበቅቴ፡ ${bh.abekte} | መጥቅዕ፡ ${bh.metqi} (${bh.metqiMonthNameAm}) | ትውሳክ፡ ${bh.tewsak}`;
        const ul = document.getElementById('bh-movable-list');
        ul.innerHTML = '';
        bh.movableEvents.forEach(ev => {
            const li = document.createElement('li');
            li.innerHTML = `<span><strong>${activeLang === 'en' ? ev.en : ev.am}</strong></span><span>${activeLang === 'en' ? ev.ethMonthNameEn : ev.ethMonthNameAm} ${ev.ethDay}</span>`;
            ul.appendChild(li);
        });
    }

    function renderHijri() {
        const val = document.getElementById('hijri-gc-input').value;
        const off = parseInt(document.getElementById('hijri-offset').value, 10) || 0;
        const [y, m, d] = val ? val.split('-').map(Number) : [nowGc.getFullYear(), nowGc.getMonth() + 1, nowGc.getDate()];
        const h = EthCalendar.toHijri(new Date(y, m - 1, d), off);
        document.getElementById('hijri-result-output').textContent = `${h.day} ${h.monthName} ${h.year} AH`;
    }

    function applyLang() {
        const t = T[activeLang];
        document.getElementById('brand-title').textContent = t.brandTitle;
        document.getElementById('brand-subtitle').textContent = t.brandSub;
        document.querySelectorAll('.nav-btn').forEach((btn, idx) => {
            if (t.tabs[idx]) btn.textContent = t.tabs[idx];
        });
        document.getElementById('hero-today-badge').textContent = t.todayBadge;
        document.getElementById('hero-weekday').textContent = t.weekdays[nowGc.getDay()];
        document.getElementById('hero-eth-date').textContent = `${getMonthName(todayEth.month)} ${todayEth.day}, ${todayEth.year} ${t.ecSuffix}`;
        document.getElementById('hero-gc-date').textContent = `${t.gcLabel}: ${nowGc.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}`;
        document.getElementById('qc-monthly-label').textContent = t.monthlyView;
        document.getElementById('qc-converter-label').textContent = t.dateConverter;
        document.getElementById('qc-reminder-label').textContent = t.addReminder;
        document.getElementById('dash-holidays-title').textContent = t.upcomingHolidays;
        document.getElementById('dash-reminders-title').textContent = t.upcomingReminders;
        document.getElementById('weather-heading').textContent = t.weatherTitle;
        document.getElementById('weather-online-btn').textContent = t.refreshOnline;
        document.getElementById('weather-save-btn').textContent = t.saveBtn;
        document.getElementById('personal-notes-heading').textContent = t.personalNotesTitle;
        document.getElementById('personal-note-add-btn').textContent = t.saveBtn;

        const mSel = document.getElementById('ec-month-select');
        const prevM = mSel.value || String(todayEth.month);
        mSel.innerHTML = '';
        for (let m = 1; m <= 13; m++) {
            const opt = document.createElement('option');
            opt.value = String(m);
            opt.textContent = `${m}. ${getMonthName(m)}`;
            mSel.appendChild(opt);
        }
        mSel.value = prevM;

        renderWeather();
        renderUpcomingHolidays();
        renderMonthlyView();
        renderRemindersList();
        renderBahireHasab();
        renderHijri();
        renderNotes();
        updateClocks();
    }

    function syncLang(code) {
        activeLang = code;
        langSelect.value = code;
        settingsLang.value = code;
        applyLang();
    }

    langSelect.addEventListener('change', () => syncLang(langSelect.value));
    settingsLang.addEventListener('change', () => syncLang(settingsLang.value));

    document.getElementById('prev-month-btn').addEventListener('click', () => {
        viewMonth--;
        if (viewMonth < 1) { viewMonth = 13; viewYear--; }
        renderMonthlyView();
    });
    document.getElementById('next-month-btn').addEventListener('click', () => {
        viewMonth++;
        if (viewMonth > 13) { viewMonth = 1; viewYear++; }
        renderMonthlyView();
    });
    document.getElementById('jump-today-btn').addEventListener('click', () => {
        viewYear = todayEth.year;
        viewMonth = todayEth.month;
        renderMonthlyView();
    });

    const isoNow = nowGc.toISOString().split('T')[0];
    document.getElementById('gc-input').value = isoNow;
    document.getElementById('hijri-gc-input').value = isoNow;
    document.getElementById('ec-day-input').value = todayEth.day;
    document.getElementById('ec-year-input').value = todayEth.year;
    document.getElementById('bh-year-input').value = todayEth.year;

    document.getElementById('gc-to-ec-btn').addEventListener('click', () => {
        const v = document.getElementById('gc-input').value;
        if (!v) return;
        const [y, m, d] = v.split('-').map(Number);
        const dt = new Date(y, m - 1, d);
        const eth = EthCalendar.toEthiopian(dt);
        document.getElementById('gc-to-ec-output').textContent =
            `${T[activeLang].weekdays[dt.getDay()]}, ${getMonthName(eth.month)} ${eth.day}, ${eth.year} ${T[activeLang].ecSuffix}`;
    });

    document.getElementById('ec-to-gc-btn').addEventListener('click', () => {
        const m = parseInt(document.getElementById('ec-month-select').value, 10) || 1;
        const d = parseInt(document.getElementById('ec-day-input').value, 10) || 1;
        const y = parseInt(document.getElementById('ec-year-input').value, 10) || todayEth.year;
        const gc = EthCalendar.toGregorian(y, m, d);
        document.getElementById('ec-to-gc-output').textContent = `${T[activeLang].weekdays[gc.getDay()]}, ${gc.toDateString()}`;
    });

    document.getElementById('age-calc-btn').addEventListener('click', () => {
        const v = document.getElementById('age-birth-input').value;
        if (!v) return;
        const [y, m, d] = v.split('-').map(Number);
        const age = EthCalendar.calculateAge(new Date(y, m - 1, d), nowGc);
        if (age) {
            document.getElementById('age-calc-output').textContent =
                `${age.years} Years, ${age.months} Months, ${age.days} Days (${age.totalDays.toLocaleString()} days)`;
        }
    });

    document.getElementById('bh-calc-btn').addEventListener('click', renderBahireHasab);
    document.getElementById('hijri-calc-btn').addEventListener('click', renderHijri);

    document.getElementById('date-reminder-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const inp = document.getElementById('date-reminder-text');
        if (!inp.value.trim()) return;
        const key = `${selectedEth.year}-${selectedEth.month}-${selectedEth.day}`;
        ReminderManager.add(key, inp.value.trim());
        inp.value = '';
        renderRemindersList();
    });

    try {
        const wSaved = JSON.parse(localStorage.getItem('eth_cal_weather_v2') || 'null');
        if (wSaved) {
            if (wSaved.city) document.getElementById('weather-city').value = wSaved.city;
            if (wSaved.cond) document.getElementById('weather-cond').value = wSaved.cond;
            if (wSaved.temp !== undefined) document.getElementById('weather-temp').value = wSaved.temp;
        }
    } catch (e) {}

    syncLang('en');
    setInterval(updateClocks, 1000);
});