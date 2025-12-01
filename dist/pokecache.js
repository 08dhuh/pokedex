export class Cache {
    #cache = new Map();
    #reapIntervalId = undefined;
    #interval;
    constructor(interval) {
        this.#interval = interval;
    }
    #reap() {
        for (const [key, value] of this.#cache) {
            const now = Date.now();
            const lifetime = now - value.createdAt;
            if (lifetime >= this.#interval) {
                this.#cache.delete(key);
            }
        }
    }
    #startReapLoop() {
        this.#reapIntervalId = setInterval(() => this.#reap(), this.#interval);
    }
    stopReapLoop() {
        clearInterval(this.#reapIntervalId);
        this.#reapIntervalId = undefined;
    }
    add(key, value) {
        this.#cache.set(key, {
            createdAt: Date.now(),
            val: value
        });
        if (this.#reapIntervalId === undefined) {
            this.#startReapLoop();
        }
    }
    get(key) {
        return this.#cache.get(key)?.val;
    }
    has(key) {
        return this.#cache.has(key);
    }
}
