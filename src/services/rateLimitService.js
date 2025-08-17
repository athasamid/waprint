class RateLimitService {
    constructor(maxPerHour) {
        this.maxPerHour = maxPerHour
        this.requestMap = new Map()
    }

    isAllowed(userNumber) {
        const now = Date.now()
        const oneHourAgo = now - 3600000
        if (!this.requestMap.has(userNumber)) this.requestMap.set(userNumber, [])
        const history = this.requestMap.get(userNumber).filter(ts => ts > oneHourAgo);
        history.push(now)
        this.requestMap.set(userNumber, history)
        return history.length < this.maxPerHour
    }
}

module.exports = RateLimitService