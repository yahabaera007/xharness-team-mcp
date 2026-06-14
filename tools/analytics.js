import { z } from 'zod';
export function registerAnalyticsTools(server, client) {
    server.tool('account_summary', 'アカウントの使用量サマリーを取得する', {
        account_id: z.string().optional().describe('X アカウント ID'),
    }, async ({ account_id }) => {
        const params = {};
        if (account_id)
            params.account_id = account_id;
        const res = await client.get('/api/usage/summary', params);
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    });
    server.tool('get_post_metrics', '指定したポストのエンゲージメント指標を取得する', {
        id: z.string().describe('ポスト ID'),
    }, async ({ id }) => {
        const res = await client.get(`/api/posts/${id}`);
        const metrics = {
            id: res.id,
            text: res.text,
            metrics: res.metrics ?? res.public_metrics ?? null,
            created_at: res.created_at,
        };
        return { content: [{ type: 'text', text: JSON.stringify(metrics, null, 2) }] };
    });
    server.tool('get_gate_analytics', 'エンゲージメントゲートごとの使用量集計を取得する', {
        account_id: z.string().optional().describe('X アカウント ID'),
    }, async ({ account_id }) => {
        const params = {};
        if (account_id)
            params.account_id = account_id;
        const res = await client.get('/api/usage/by-gate', params);
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    });
    server.tool('get_usage_summary', '全アカウントの使用量サマリーを取得する', {}, async () => {
        const res = await client.get('/api/usage/summary');
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    });
    server.tool('get_usage_daily', '日別使用量データを取得する', {
        account_id: z.string().optional().describe('X アカウント ID'),
        days: z.string().optional().describe('取得する日数（デフォルト 30）'),
    }, async ({ account_id, days }) => {
        const params = {};
        if (account_id)
            params.account_id = account_id;
        if (days)
            params.days = days;
        const res = await client.get('/api/usage/daily', params);
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    });
}
//# sourceMappingURL=analytics.js.map