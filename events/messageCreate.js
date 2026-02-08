const { Events } = require('discord.js');
const { joinVoiceChannel, getVoiceConnection } = require('@discordjs/voice');

module.exports = {
    name: Events.MessageCreate,
    once: false,
    async execute(message) {
        // Ignore bot messages
        if (message.author.bot) return;

        // Command: !join
        if (message.content.toLowerCase() === '!join') {

            // Check if member is in a voice channel
            if (!message.member.voice.channel) {
                return message.reply('❌ You need to be in a Voice Channel first!');
            }

            const channel = message.member.voice.channel;

            try {
                // Join the voice channel
                const connection = joinVoiceChannel({
                    channelId: channel.id,
                    guildId: channel.guild.id,
                    adapterCreator: channel.guild.voiceAdapterCreator,
                    selfDeaf: true,
                    selfMute: false, // Keep mic open if you want, but usually selfDeaf is enough
                });

                // Connection success message
                message.reply(`✅ Joined ${channel.name} and bound to stay 24/7!`);
                console.log(`🔊 Joined voice channel: ${channel.name} (${channel.id})`);

                // Error handling for the connection
                connection.on('error', error => {
                    console.error('Connection Error:', error);
                });

                // Monitor disconnects?
                // For 24/7, we might want to auto-reconnect logic, but simple join is usually enough for now unless kicked.

            } catch (error) {
                console.error(error);
                message.reply('❌ Failed to join voice channel.');
            }
        }
    },
};
