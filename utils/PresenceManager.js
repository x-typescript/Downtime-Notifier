const { ActivityType } = require('discord.js');

/**
 * Presence and Activity Manager for Discord Bot
 * Handles bot status, activities, and presence updates
 */
class PresenceManager {
    constructor(client) {
        this.client = client;
        this.currentActivityIndex = 0;
        this.activityInterval = null;
    }

    /**
     * Predefined activity configurations
     */
    static get ACTIVITIES() {
        return [
            {
                name: 'Bot Status Monitor',
                type: ActivityType.Watching,
            },
            {
                name: 'Server Health',
                type: ActivityType.Monitoring,
            },
            {
                name: 'Bot Presence Updates',
                type: ActivityType.Listening,
            },
            {
                name: 'System Status',
                type: ActivityType.Custom,
                state: '🟢 All Systems Online'
            }
        ];
    }

    /**
     * Status options for the bot
     */
    static get STATUSES() {
        return {
            ONLINE: 'online',
            IDLE: 'idle',
            DND: 'dnd',
            INVISIBLE: 'invisible'
        };
    }

    /**
     * Sets a static presence for the bot
     * @param {string} status - Bot status (online, idle, dnd, invisible)
     * @param {Object} activity - Activity object
     */
    async setStaticPresence(status = 'online', activity = null) {
        try {
            const presenceData = { status };
            
            if (activity) {
                presenceData.activities = [activity];
            } else {
                // Default activity based on bot count
                presenceData.activities = [{
                    name: `${this.client.config.BOTS.length} bots | Status Monitor`,
                    type: ActivityType.Watching,
                }];
            }

            await this.client.user.setPresence(presenceData);
            console.log(`🎯 Bot presence set: ${status} | ${presenceData.activities[0].name}`);
        } catch (error) {
            console.error('❌ Error setting static presence:', error);
        }
    }

    /**
     * Sets up rotating activities that change periodically
     * @param {number} intervalMs - Interval in milliseconds (default: 30 seconds)
     * @param {Array} customActivities - Custom activities array (optional)
     */
    async setRotatingActivities(intervalMs = 30000, customActivities = null) {
        const activities = customActivities || this.getDefaultRotatingActivities();
        
        // Clear existing interval if any
        if (this.activityInterval) {
            clearInterval(this.activityInterval);
        }

        // Set initial activity
        await this.updateActivity(activities[0]);

        // Start rotation
        this.activityInterval = setInterval(async () => {
            this.currentActivityIndex = (this.currentActivityIndex + 1) % activities.length;
            await this.updateActivity(activities[this.currentActivityIndex]);
        }, intervalMs);

        console.log(`🔄 Rotating activities started with ${activities.length} activities`);
    }

    /**
     * Gets default rotating activities based on bot configuration
     */
    getDefaultRotatingActivities() {
        const botCount = this.client.config.BOTS.length;
        const roleCount = this.client.config.PING_ROLES.length;

        return [
            {
                name: `${botCount} bots | Status Monitor`,
                type: ActivityType.Watching,
            },
            {
                name: 'Bot Health Checks',
                type: ActivityType.Listening,
            },
            {
                name: `${roleCount} ping roles configured`,
                type: ActivityType.Custom,
                state: '⚙️ System Configuration'
            },
            {
                name: 'Presence Updates',
                type: ActivityType.Monitoring,
            }
        ];
    }

    /**
     * Updates the current activity
     * @param {Object} activity - Activity object
     */
    async updateActivity(activity) {
        try {
            await this.client.user.setActivity(activity);
            console.log(`🎮 Activity updated: ${activity.name}`);
        } catch (error) {
            console.error('❌ Error updating activity:', error);
        }
    }

    /**
     * Sets bot status based on monitoring state
     * @param {boolean} allBotsOnline - Whether all monitored bots are online
     */
    async setStatusBasedOnBots(allBotsOnline) {
        const status = allBotsOnline ? 'online' : 'dnd';
        const activity = {
            name: allBotsOnline ? 'All bots online ✅' : 'Some bots offline ⚠️',
            type: ActivityType.Custom,
            state: allBotsOnline ? '🟢 System Healthy' : '🔴 Issues Detected'
        };

        await this.setStaticPresence(status, activity);
    }

    /**
     * Sets presence for maintenance mode
     */
    async setMaintenanceMode() {
        await this.setStaticPresence('dnd', {
            name: 'Under Maintenance',
            type: ActivityType.Custom,
            state: '🔧 System Maintenance'
        });
    }

    /**
     * Clears any rotating activity intervals
     */
    clearRotatingActivities() {
        if (this.activityInterval) {
            clearInterval(this.activityInterval);
            this.activityInterval = null;
            console.log('🛑 Rotating activities stopped');
        }
    }

    /**
     * Resets to default monitoring presence
     */
    async resetToDefault() {
        this.clearRotatingActivities();
        await this.setStaticPresence('online');
    }
}

module.exports = PresenceManager;
