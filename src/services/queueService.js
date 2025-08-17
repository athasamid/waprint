class QueueService {
    constructor() {
        this.queue = new Map()
    }

    add(job) {
        this.queue.set(job.id, job)
    }

    getAll() {
        return [...this.queue.values()]
    }

    get(jobId) {
        return this.queue.get(jobId)
    }

    update(jobId, updates) {
        if (!this.queue.has(jobId)) return;
        const job = this.queue.get(jobId);
        this.queue.set(jobId, { ...job, ...updates });
    }

    remove(jobId) {
        this.queue.delete(jobId)
    }
}

module.exports = QueueService