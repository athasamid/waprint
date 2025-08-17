const { Client, LocalAuth } = require('whatsapp-web.js')
const qrcode = require('qrcode-terminal')

class WhatsappBot {
    constructor({ config, services }) {
        this.config = config;
        this.logging = services.logging;
        this.queueService = services.queueService;
        this.rateLimiter = services.rateLimiter;
        this.client = new Client({ authStrategy: new LocalAuth() });
    }

    log(message, type = '') {
        console.log(`[WhatsappBot]${type ? ':' : '-' + type}: ${message}`)
    }

    start() {
        this.client.on('qr', qr => {
            this.log('🔗 Scan QR Code berikut untuk login:');
            qrcode.generate(qr, { small: true });
            this.logging.log('info', 'QR generated for WhatsApp login');
            this.log(`QR: ${qr}`, 'QRCODE')
        });
        this.client.on('ready', () => {
            const name = this.client.info.pushname
            const number = this.client.info.wid.user
            this.log('🤖 Enhanced WhatsApp Print Bot siap digunakan!');
            this.log(`📱 Terhubung sebagai: ${pushname}`);
            this.log(`📞 Nomor: ${number}`);
            this.logging.log('info', 'Bot connected successfully', {
                name,
                number
            })
            this.log(`CONNECTED ${JSON.stringify({ name, number })}`, "CONNECTION")
        });
        this.client.on('message', msg => this.handleMessage(msg));
        this.client.on('disconnected', (reason) => {
            this.log(`DISCONNECTED:${JSON.stringify({ reason })}`, 'CONNECTION')
            this.logging.log('error', 'BOT Disconnected', { reason })
        })
        this.client.on('auth_failure', (message) => {
            this.log('❌ Autentikasi gagal:', message)
            this.logging.log('error', 'Authentication failed', { message })
        })
        this.client.initialize();
    }

    async handleMessage(message) {
        const chatId = message.from
        const [from, chatDomain] = chatId.split('@')
        const isGroup = chatDomain == 'g.us'

        if (isGroup && !message.mentionedIds.includes(this.client.info.wid._serialized)) {
            return
        }

        if (this.config.security.enableRateLimit && !this.isAdmin(userNumber) && !this.rateLimiter.isAllowed(from)) {
            await message.reply('⏳ Anda telah mencapai batas maksimal request per jam. Coba lagi nanti.');
            return;
        }

        if (this.config.printSettings.allowedUsers.length > 0 && !this.isAdmin(userNumber)) {
            if (!this.config.printSettings.allowedUsers.includes(userNumber)) {
                await message.reply('❌ Maaf, Anda tidak memiliki akses ke layanan print ini.');
                this.logging.log('warn', 'Unauthorized access attempt', { user: userNumber });
                return;
            }
        }

        this.logging.log('info', 'Message received', {
            from: userNumber,
            type: message.type,
            hasMedia: message.hasMedia
        })


    }
}

module.exports = WhatsappBot