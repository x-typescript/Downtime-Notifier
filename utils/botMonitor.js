const { EmbedBuilder } = require('discord.js');

async function checkBotStatus(client, botConfig, guild) {
    const config = client.config;

    // Find the channel to send updates to
    const channel = guild.channels.cache.get(config.CHANNEL_ID);
    if (!channel) {
        console.warn(`[BotMonitor] ❌ Status Channel ${config.CHANNEL_ID} not found in guild ${guild.name}`);
        return;
    }
    // else { console.log(`[BotMonitor] ✅ Found channel: ${channel.name}`); }

    try {
        const botMember = await guild.members.fetch(botConfig.ID).catch(() => null);
        if (!botMember) {
            console.warn(`[BotMonitor] ⚠️ Bot ${botConfig.NAME} (${botConfig.ID}) not found in guild`);
            return;
        }

        const currentStatus = botMember.presence?.status || 'offline';

        // Initialize map if needed
        if (!client.botStatuses) client.botStatuses = new Map();

        const lastStatus = client.botStatuses.get(botConfig.ID);

        console.log(`[BotMonitor] Checking ${botConfig.NAME}: Last=${lastStatus}, Current=${currentStatus}`);

        // Only return if status is KNOWN and UNCHANGED
        if (client.botStatuses.has(botConfig.ID) && currentStatus === lastStatus) {
            // console.log(`[BotMonitor] Status unchanged for ${botConfig.NAME}`);
            return;
        }

        // If it's the first run (lastStatus is undefined), we PROCEED to notify.

        console.log(`[BotMonitor] 🚨 UPDATE DETECTED: ${botConfig.NAME} status changed: ${lastStatus} -> ${currentStatus}`);

        const highlightedColon = "`:`";
        const isOffline = currentStatus === 'offline';

        const embed = new EmbedBuilder()
            .setAuthor({
                name: `${botConfig.NAME} Status Update`,
                iconURL: botMember.user.displayAvatarURL()
            })
            .setDescription(
                isOffline
                    ? `${config.EMOJIS.offline} ${highlightedColon} <@${botConfig.ID}> is currently offline. Hang tight! ${botConfig.NAME} will be back shortly to assist you with the best moderation!`
                    : `${config.EMOJIS.online} ${highlightedColon} <@${botConfig.ID}> is now online and ready to serve!`
            )
            .setColor(isOffline ? 0xFF6B6B : 0x51CF66) // Red for offline, green for online
            .setTimestamp()
            .setFooter({ text: `Bot ID: ${botConfig.ID}` });

        // Create ping content for multiple roles (only when offline)
        const pingContent = isOffline
            ? config.PING_ROLES.map(roleId => `<@&${roleId}>`).join(' ')
            : null;

        await channel.send({
            content: pingContent || undefined,
            embeds: [embed]
        });

        // Update stored status
        client.botStatuses.set(botConfig.ID, currentStatus);

    } catch (error) {
        console.error(`[BotMonitor] Error checking status for ${botConfig.NAME}:`, error);
    }
}

async function checkAllBots(client) {
    if (!client.config || !client.config.BOTS) return;

    // Identify the guild. Since config has one CHANNEL_ID, we assume one "Main" guild or we find the guild having that channel.
    const channelId = client.config.CHANNEL_ID;
    const channel = client.channels.cache.get(channelId);

    if (!channel) {
        // Try fetching?
        return;
    }

    const guild = channel.guild;

    for (const botConfig of client.config.BOTS) {
        await checkBotStatus(client, botConfig, guild);
    }
}

module.exports = { checkBotStatus, checkAllBots };
