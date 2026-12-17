const ReminderManager = {
    getByDate(dateKey) {
        const all = StorageManager.getAllReminders();
        return all[dateKey] || [];
    },

    add(dateKey, text) {
        const all = StorageManager.getAllReminders();
        if (!all[dateKey]) {
            all[dateKey] = [];
        }
        all[dateKey].push({ id: Date.now(), text });
        StorageManager.saveAllReminders(all);
    },

    remove(dateKey, id) {
        const all = StorageManager.getAllReminders();
        if (all[dateKey]) {
            all[dateKey] = all[dateKey].filter(item => item.id !== id);
            if (all[dateKey].length === 0) {
                delete all[dateKey];
            }
            StorageManager.saveAllReminders(all);
        }
    },

    hasReminders(dateKey) {
        return this.getByDate(dateKey).length > 0;
    }
};