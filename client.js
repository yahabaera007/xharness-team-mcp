// HTTP client for X Harness Team Edition Worker API
// REIMPLEMENT: Independent implementation
export class XHarnessClient {
    baseUrl;
    apiKey;
    constructor(baseUrl, apiKey) {
        this.baseUrl = baseUrl.replace(/\/$/, '');
        this.apiKey = apiKey;
    }
    async get(path, params) {
        const url = new URL(`${this.baseUrl}${path}`);
        if (params) {
            for (const [key, value] of Object.entries(params)) {
                if (value !== undefined && value !== null) {
                    url.searchParams.set(key, String(value));
                }
            }
        }
        const res = await fetch(url.toString(), {
            headers: { Authorization: `Bearer ${this.apiKey}` },
        });
        if (!res.ok) {
            const body = await res.text();
            throw new Error(`API error ${res.status}: ${body}`);
        }
        return res.json();
    }
    async post(path, body) {
        const res = await fetch(`${this.baseUrl}${path}`, {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${this.apiKey}`,
                'Content-Type': 'application/json',
            },
            body: body ? JSON.stringify(body) : undefined,
        });
        if (!res.ok) {
            const text = await res.text();
            throw new Error(`API error ${res.status}: ${text}`);
        }
        return res.json();
    }
    async put(path, body) {
        const res = await fetch(`${this.baseUrl}${path}`, {
            method: 'PUT',
            headers: {
                Authorization: `Bearer ${this.apiKey}`,
                'Content-Type': 'application/json',
            },
            body: body ? JSON.stringify(body) : undefined,
        });
        if (!res.ok) {
            const text = await res.text();
            throw new Error(`API error ${res.status}: ${text}`);
        }
        return res.json();
    }
    async delete(path) {
        const res = await fetch(`${this.baseUrl}${path}`, {
            method: 'DELETE',
            headers: { Authorization: `Bearer ${this.apiKey}` },
        });
        if (!res.ok) {
            const text = await res.text();
            throw new Error(`API error ${res.status}: ${text}`);
        }
        return res.json();
    }
}
//# sourceMappingURL=client.js.map