const StorageManager = {
    KEY: 'eth_calendar_reminders_habtamu',

    getAllReminders() {
        try {
            const data = localStorage.getItem(this.KEY);
            return data ? JSON.parse(data) : {};
        } catch (e) {
            return {};
        }
    },

    saveAllReminders(reminders) {
        try {
            localStorage.setItem(this.KEY, JSON.stringify(reminders));
        } catch (e) {}
    }
};