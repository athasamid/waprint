const fs = require('fs')
const path = require('path')

class LoggingService {
    constructor(enableLogging = true, logName = 'bot-wa') {
        this.enableLogging = enableLogging
        const logDir = path.join(__dirname, '../logs')
        if (enableLogging && !fs.existsSync(logDir)) {
            fs.mkdirSync(logDir)
        }

        this.logFile = path.join(logDir, `${logName}-${new Date().toISOString().split('T')[0]}.log`)
    }

    log(level, message, data = null) {
        const timestamp = new Date.toISOString()
        const logEntry = `[${timestamp}] ${level.toUpperCase()}: ${message}`
        console.log(logEntry)

        if (this.enableLogging) {
            const fullEntryData = data ? `${logEntry} | Data: ${JSON.stringify(data)}\n` : `${logEntry}\n`
            fs.appendFileSync(fullEntryData)
        }
    }
}

module.exports = LoggingService