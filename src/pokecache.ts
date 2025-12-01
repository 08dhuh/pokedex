export type CacheEntry<T> = {
    createdAt: number,
    val: T
};

export class Cache {
    #cache = new Map<string, CacheEntry<any>>();
    #reapIntervalId: NodeJS.Timeout | undefined = undefined;
    #interval: number;

    constructor(interval: number) {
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

    add<T>(key: string, value: T) {
        this.#cache.set(key, {
            createdAt: Date.now(),
            val: value
        })
        if (this.#reapIntervalId === undefined) {
            this.#startReapLoop();

        }
    }
    get<T>(key: string): T | undefined {
        return this.#cache.get(key)?.val;
    }
    has<T>(key: string): boolean {
        return this.#cache.has(key);
    }


}