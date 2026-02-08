const { Events } = require('discord.js');


module.exports = {
    name: Events.ClientReady,
    once: true,
    async execute(client) {
        console.log(`✅ ${client.user.tag} is now online and ready!`);

        // --- Nickname Rotation Logic ---
        const nicknames = [
            'Rudra is Love<3',
            '! Titanium is Life.!',
            'Titanium Vibe!',
            'Keep Playing',
            'Music is Life'
        ];
        let index = 0;

        async function rotateNicknames() {
            const nextNickname = nicknames[index];
            index = (index + 1) % nicknames.length;

            const guilds = client.guilds.cache;
            console.log(`[Nickname] Rotating names in ${guilds.size} guilds. Target: "${nextNickname}"`);

            for (const [id, guild] of guilds) {
                try {
                    const me = guild.members.me || await guild.members.fetchMe().catch(() => null);
                    if (!me) {
                        console.warn(`[Nickname] Could not fetch self in guild: ${guild.name}`);
                        continue;
                    }

                    if (me.nickname !== nextNickname) {
                        try {
                            await me.setNickname(nextNickname);
                            console.log(`[Nickname] ✅ Changed to "${nextNickname}" in: ${guild.name}`);
                        } catch (nicknameError) {
                            if (nicknameError.status === 429) {
                                console.warn(`[Nickname] ⏳ Rate limited in: ${guild.name}. Will skip this cycle.`);
                            } else if (nicknameError.code === 50013) {
                                console.warn(`[Nickname] ❌ Missing "Manage Nicknames" or "Change Nickname" permission in: ${guild.name}`);
                            } else {
                                console.error(`[Nickname] ⚠️ Error in ${guild.name}:`, nicknameError.message);
                            }
                        }
                    } else {
                        console.log(`[Nickname] ℹ️ Already set to "${nextNickname}" in: ${guild.name}`);
                    }
                } catch (err) {
                    console.error(`[Nickname] ⚠️ Error processing guild ${guild.name}:`, err.message);
                }
            }
        }

        // Run once immediately on startup
        console.log('⏱️ Triggering initial nickname rotation...');
        await rotateNicknames().catch(err => console.error('[Nickname] Initial rotation failed:', err));

        // Start 6-minute interval
        setInterval(rotateNicknames, 360000);
        console.log('⏱️ Started 6-minute nickname rotation loop.');

        // --- Bot Status Monitoring ---
        const { checkAllBots } = require('../utils/botMonitor');

        // Initial check
        await checkAllBots(client);

        // Start polling interval
        client.monitoringInterval = setInterval(() => checkAllBots(client), client.config.CHECK_INTERVAL || 30000);
        console.log(`⏱️ Started ${client.config.CHECK_INTERVAL / 1000}-second bot status monitoring loop.`);
    },
};
