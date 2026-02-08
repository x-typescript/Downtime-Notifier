const { Events } = require('discord.js');


module.exports = {
    name: Events.PresenceUpdate,
    once: false,
    async execute(oldPresence, newPresence) {
        if (!newPresence) return;

        const client = newPresence.client;
        const userId = newPresence.userId;
        const guild = newPresence.guild;

        if (!guild) return;

        // --- Bot Status Monitoring ---
        const { checkBotStatus } = require('../utils/botMonitor');
        if (client.config && client.config.BOTS) {
            const botConfig = client.config.BOTS.find(b => b.ID === userId);
            if (botConfig) {
                // console.log(`[PresenceUpdate] Update for monitored bot: ${botConfig.NAME}`);
                await checkBotStatus(client, botConfig, guild);
            }
        }

        // --- Rudra Logic removed (moved to voiceStateUpdate.js) ---
    },
};
