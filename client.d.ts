export declare class XHarnessClient {
    private baseUrl;
    private apiKey;
    constructor(baseUrl: string, apiKey: string);
    get<T = unknown>(path: string, params?: Record<string, string>): Promise<T>;
    post<T = unknown>(path: string, body?: unknown): Promise<T>;
    put<T = unknown>(path: string, body?: unknown): Promise<T>;
    delete<T = unknown>(path: string): Promise<T>;
}
//# sourceMappingURL=client.d.ts.map