const EthCalendar = {
    months: [
        "መስከረም", "ጥቅምት", "ኅዳር", "ታኅሣሥ", "ጥር", "የካቲት",
        "መጋቢት", "ሚያዝያ", "ግንቦት", "ሰኔ", "ሐምሌ", "ነሐሴ", "ጳጉሜን"
    ],

    isEthLeapYear(ethYear) {
        return (ethYear % 4) === 3;
    },

    getDaysInMonth(ethYear, ethMonth) {
        if (ethMonth >= 1 && ethMonth <= 12) return 30;
        if (ethMonth === 13) return this.isEthLeapYear(ethYear) ? 6 : 5;
        return 30;
    },

    toEthiopian(date) {
        const gcYear = date.getFullYear();
        const gcMonth = date.getMonth() + 1;
        const gcDay = date.getDate();

        const a = Math.floor((14 - gcMonth) / 12);
        const y = gcYear + 4800 - a;
        const m = gcMonth + 12 * a - 3;
        const jdn = gcDay + Math.floor((153 * m + 2) / 5) + 365 * y +
                    Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400) - 32045;

        const era = 1723856;
        const r = (jdn - era) % 1461;
        const n = (r % 365) + 365 * Math.floor(r / 1460);

        const ethYear = 4 * Math.floor((jdn - era) / 1461) + Math.floor(r / 365) - Math.floor(r / 1460);
        const ethMonth = Math.floor(n / 30) + 1;
        const ethDay = (n % 30) + 1;

        return {
            year: ethYear,
            month: ethMonth,
            day: ethDay,
            monthName: this.months[ethMonth - 1]
        };
    },

    toGregorian(ethYear, ethMonth, ethDay) {
        const era = 1723856;
        const jdn = (era + 365) + 365 * (ethYear - 1) + Math.floor(ethYear / 4) +
                    30 * ethMonth + ethDay - 31;

        const f = jdn + 1401 + Math.floor((Math.floor((4 * jdn + 274277) / 146097) * 3) / 4) - 38;
        const e = 4 * f + 3;
        const g = Math.floor((e % 1461) / 4);
        const h = 5 * g + 2;
        const gcDay = Math.floor((h % 153) / 5) + 1;
        const gcMonth = ((Math.floor(h / 153) + 2) % 12) + 1;
        const gcYear = Math.floor(e / 1461) - 4716 + Math.floor((12 + 2 - gcMonth) / 12);

        return new Date(gcYear, gcMonth - 1, gcDay);
    }
};