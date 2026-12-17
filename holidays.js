const EthHolidays = {
    fixed: [
        { month: 1, day: 1, name: "እንቁጣጣሽ (አዲስ ዓመት)", nameEn: "Enkutatash (New Year)" },
        { month: 1, day: 17, name: "መስቀል", nameEn: "Meskel" },
        { month: 4, day: 29, name: "ገና (የኢየሱስ ክርስቶስ ልደት)", nameEn: "Genna (Christmas)" },
        { month: 5, day: 11, name: "ጥምቀት", nameEn: "Timkat (Epiphany)" },
        { month: 6, day: 23, name: "የዓድዋ ድል በዓል", nameEn: "Adwa Victory Day" },
        { month: 8, day: 23, name: "የዓለም የሠራተኞች ቀን", nameEn: "International Labor Day" },
        { month: 8, day: 27, name: "የአርበኞች ድል ቀን", nameEn: "Patriots' Victory Day" },
        { month: 9, day: 20, name: "ደርግ የወደቀበት ቀን", nameEn: "Downfall of Derg" }
    ],

    getHolidaysForMonth(month) {
        return this.fixed.filter(h => h.month === month);
    },

    getHoliday(month, day) {
        return this.fixed.find(h => h.month === month && h.day === day);
    }
};