const { Client, GatewayIntentBits, EmbedBuilder, Collection } = require('discord.js');
const fs = require('fs');
const path = require('path');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildPresences,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildVoiceStates
  ]
});

// CONFIG - Multiple bots and ping roles supported
const config = {
  CHANNEL_ID: "channel id to send notifications",
  PING_ROLES: [
    "Roles ID to ping when bot goes offline or online", // Add more role IDs as needed
  ],
  EMOJIS: {
    online: "Online-Emoji-Here",
    offline: "Offline-Emoji-Here"
  },
  CHECK_INTERVAL: 30000, // 30 seconds
  BOTS: [
    {
      NAME: "1. Bot Name",
      ID: "Bot ID"
    },
    {
      NAME: "2. Bot Name",
      ID: "Bot ID" // Example second bot
    },
    // Add more bots as needed
  ]
};

// Attach config to client for access in events
client.config = config;

// Event handler setup
client.events = new Collection();

// Load events
const eventsPath = path.join(__dirname, 'events');
const eventFiles = fs.readdirSync(eventsPath).filter(file => file.endsWith('.js'));

for (const file of eventFiles) {
  const filePath = path.join(eventsPath, file);
  const event = require(filePath);

  if (event.once) {
    client.once(event.name, (...args) => event.execute(...args));
  } else {
    client.on(event.name, (...args) => event.execute(...args));
  }

  client.events.set(event.name, event);
  console.log(`📁 Loaded event: ${event.name}`);
}

// Track status for each bot
client.botStatuses = new Map();

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\n🛑 Shutting down bot monitor...');

  // Clear monitoring interval if it exists
  if (client.monitoringInterval) {
    clearInterval(client.monitoringInterval);
    console.log('⏰ Monitoring interval cleared');
  }

  // Clear presence manager activities
  if (client.presenceManager) {
    client.presenceManager.clearRotatingActivities();
    console.log('🎯 Presence manager cleaned up');
  }

  client.destroy();
  process.exit(0);
});

process.on('unhandledRejection', (error) => {
  console.error('Unhandled promise rejection:', error);
});

client.login(process.env.TOKEN || 'Bot-token-here');