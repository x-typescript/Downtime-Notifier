# 🚀 Downtime Notifier

A powerful and lightweight Discord bot built with **Discord.js v14** to monitor the status of your bots. Receive real-time notifications when your bots go offline or come back online, ensuring maximum uptime and quick response times.

---

## ✨ Features

- 🛡️ **Multi-Bot Monitoring:** Monitor multiple bots simultaneously.
- 🔔 **Instant Notifications:** Get alerted immediately in a designated channel.
- 🎯 **Role Pinging:** Automatically pings specified roles when a bot goes offline.
- 🎨 **Premium UI:** Beautifully formatted embeds with status-specific colors and emojis.
- 🔄 **Nickname & Activity Rotation:** Dynamic nickname and status message switching.
- 🔊 **24/7 Voice:** Includes a `!join` command to stay in voice channels 24/7.
- ⚙️ **Easy Configuration:** Simple setup in the `main.js` file.

---

## 🛠️ Installation

Follow these steps to get your own instance of **Downtime Notifier** up and running:

### 1. Clone the Repository
```bash
git clone https://github.com/x-typescript/Downtime-Notifier.git
cd Downtime-Notifier
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Setup Configuration
Open `main.js` and update the `config` object with your details:

```javascript
const config = {
  CHANNEL_ID: "YOUR_CHANNEL_ID", // Channel for alerts
  PING_ROLES: ["ROLE_ID_1", "ROLE_ID_2"], // Roles to ping on downtime
  EMOJIS: {
    online: "<a:Online:ID>", 
    offline: "<a:Offline:ID>"
  },
  CHECK_INTERVAL: 30000, // Check frequency (ms)
  BOTS: [
    { NAME: "Bot Name", ID: "BOT_USER_ID" },
    // Add more bots here
  ]
};
```

### 4. Set Your Token
You can either set an environment variable `TOKEN` or replace `'Bot-token-here'` at the bottom of `main.js`.

---

## 🚀 Running the Bot

To start the bot in production mode:
```bash
npm start
```

To start the bot in development mode:
```bash
npm run dev
```

---

## 📂 Project Structure

- `main.js`: The entry point and configuration hub.
- `events/`: Handles Discord events (e.g., `ready`).
- `utils/`: Contains the core logic for status monitoring.
- `package.json`: Manages project dependencies and scripts.

---

## 👨‍💻 Developer & Credits

This project was developed with ❤️ by **Rudra**.

- **GitHub:** [@x-typescript](https://github.com/x-typescript)
- **Repo:** [Downtime-Notifier](https://github.com/x-typescript/Downtime-Notifier)

---

## 📄 License

This project is open-source. Feel free to use and modify it as you see fit!

---
*Created for the community by Rudra (@x-typescript)*
