const fs = require('fs')
const path = require('path')

const configPath = path.join(__dirname, '../config.json')

function loadConfig() {
    try {
        if (fs.existsSync(configPath)) {
            return JSON.parse(fs.readFileSync(configPath, 'utf8'))
        }
    } catch (error) {

    }

    return {}
}

function saveConfig(config) {
    fs.writeFileSync(configPath, JSON.stringify(config, null, 1))
}

function createConfigFile() {
    saveConfig(getDefaultConfig())
}

function getDefaultConfig() {
    return {
        printSettings: {
            allowedFormats: ['.pdf', '.doc', '.docx', '.jpg', '.jpeg', '.png', '.txt'],
            maxFileSize: 10485760,
            printerName: 'default',
            defaultCopies: 1,
            allowedUsers: [],
            autoCleanup: true,
            cleanupInterval: 1800000
        },
        bot: {
            adminNumbers: [],
            enableLogging: true,
            responseLanguage: 'id'
        },
        security: {
            enableRateLimit: true,
            maxRequestsPerHour: 50,
            enableFileValidation: true,
            quarantineEnabled: false
        }
    }
}

module.exports = {
    loadConfig,
    saveConfig,
    getDefaultConfig,
    createConfigFile,
}