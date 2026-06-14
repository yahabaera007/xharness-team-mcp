import { z } from 'zod';
export function registerAdminTools(server, client) {
    server.tool('grant_access', 'スタッフに X アカウントへのアクセス権を付与する', {
        staffId: z.string().describe('スタッフ ID'),
        x_account_id: z.string().describe('アクセス権を付与する X アカウント ID'),
        role: z.enum(['owner', 'admin', 'writer', 'viewer']).describe('付与するロール'),
    }, async ({ staffId, x_account_id, role }) => {
        const res = await client.post(`/api/staff/${staffId}/access`, { x_account_id, role });
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    });
    server.tool('revoke_access', 'スタッフから X アカウントへのアクセス権を剥奪する', {
        staffId: z.string().describe('スタッフ ID'),
        accountId: z.string().describe('アクセス権を剥奪する X アカウント ID'),
    }, async ({ staffId, accountId }) => {
        const res = await client.delete(`/api/staff/${staffId}/access/${accountId}`);
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    });
    server.tool('list_access', '指定スタッフのアクセス権一覧を取得する', {
        staffId: z.string().describe('スタッフ ID'),
    }, async ({ staffId }) => {
        const res = await client.get(`/api/staff/${staffId}/access`);
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    });
    server.tool('toggle_auto_features', '自動機能（自動投稿・自動 DM など）の有効/無効を切り替える', {
        enabled: z.boolean().describe('有効にする場合は true、無効にする場合は false'),
    }, async ({ enabled }) => {
        const res = await client.put('/api/settings', {
            key: 'auto_features_enabled',
            value: enabled ? 'true' : 'false',
        });
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    });
    server.tool('get_capabilities', 'サーバーが対応している機能と API 制限を取得する', {}, async () => {
        const res = await client.get('/api/capabilities');
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    });
    server.tool('get_health', 'サーバーのヘルスチェック結果を取得する', {}, async () => {
        const res = await client.get('/api/health');
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    });
    server.tool('export_audit_logs', '監査ログを最大 200 件エクスポートする', {}, async () => {
        const res = await client.get('/api/audit-logs', { limit: '200' });
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    });
}
//# sourceMappingURL=admin.js.map