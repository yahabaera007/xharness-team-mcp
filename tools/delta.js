import { z } from 'zod';
export function registerDeltaTools(server, client) {
    // ── Approvals ──────────────────────────────────────────────────────────────
    server.tool('request_approval', '承認リクエストを作成する（AI エージェントが人間の承認を求める際に使用）', {
        account_id: z.string().describe('対象 X アカウント ID'),
        resource_type: z.string().describe('承認対象のリソース種別（例: post, dm, gate）'),
        resource_id: z.string().describe('承認対象のリソース ID'),
        note: z.string().optional().describe('承認者へのメモ'),
    }, async (params) => {
        const res = await client.post('/api/approvals', params);
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    });
    server.tool('list_approvals', '承認リクエスト一覧を取得する', {
        status: z.enum(['pending', 'approved', 'rejected']).optional().describe('フィルタするステータス'),
        x_account_id: z.string().optional().describe('X アカウント ID'),
    }, async ({ status, x_account_id }) => {
        const params = {};
        if (status)
            params.status = status;
        if (x_account_id)
            params.x_account_id = x_account_id;
        const res = await client.get('/api/approvals', params);
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    });
    server.tool('approve_request', '承認リクエストを承認する', {
        id: z.string().describe('承認リクエスト ID'),
    }, async ({ id }) => {
        const res = await client.put(`/api/approvals/${id}`, { status: 'approved' });
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    });
    server.tool('reject_request', '承認リクエストを却下する', {
        id: z.string().describe('承認リクエスト ID'),
        note: z.string().optional().describe('却下理由'),
    }, async ({ id, note }) => {
        const body = { status: 'rejected' };
        if (note)
            body.note = note;
        const res = await client.put(`/api/approvals/${id}`, body);
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    });
    server.tool('get_approval_status', '指定した承認リクエストのステータスを取得する', {
        id: z.string().describe('承認リクエスト ID'),
    }, async ({ id }) => {
        const all = await client.get('/api/approvals');
        const found = Array.isArray(all)
            ? all.find((item) => item.id === id)
            : null;
        const result = found ?? { error: `approval ${id} not found` };
        return { content: [{ type: 'text', text: JSON.stringify(result, null, 2) }] };
    });
    // ── Audit Logs ─────────────────────────────────────────────────────────────
    server.tool('search_audit_logs', '監査ログを条件で検索する', {
        account_id: z.string().optional().describe('X アカウント ID'),
        staff_id: z.string().optional().describe('スタッフ ID'),
        action: z.string().optional().describe('アクション種別（例: post_created）'),
        limit: z.string().optional().describe('取得件数上限（デフォルト 50）'),
    }, async ({ account_id, staff_id, action, limit }) => {
        const params = {};
        if (account_id)
            params.account_id = account_id;
        if (staff_id)
            params.staff_id = staff_id;
        if (action)
            params.action = action;
        if (limit)
            params.limit = limit;
        const res = await client.get('/api/audit-logs', params);
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    });
    // ── Notification Channels ──────────────────────────────────────────────────
    server.tool('create_notification_channel', '通知チャンネル（Slack / Webhook など）を作成する', {
        account_id: z.string().describe('X アカウント ID'),
        name: z.string().min(1).describe('チャンネル名'),
        type: z.enum(['slack', 'discord', 'webhook']).describe('チャンネル種別'),
        url: z.string().url().describe('送信先 URL'),
        events: z.array(z.string()).optional().describe('購読するイベント種別リスト'),
    }, async (params) => {
        const res = await client.post('/api/notification-channels', params);
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    });
    server.tool('list_notification_channels', '通知チャンネル一覧を取得する', {
        account_id: z.string().optional().describe('X アカウント ID'),
    }, async ({ account_id }) => {
        const params = {};
        if (account_id)
            params.account_id = account_id;
        const res = await client.get('/api/notification-channels', params);
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    });
    server.tool('update_notification_channel', '指定した通知チャンネルを更新する', {
        id: z.string().describe('チャンネル ID'),
        name: z.string().optional().describe('チャンネル名'),
        url: z.string().url().optional().describe('送信先 URL'),
        events: z.array(z.string()).optional().describe('購読するイベント種別リスト'),
    }, async ({ id, ...body }) => {
        const res = await client.put(`/api/notification-channels/${id}`, body);
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    });
    server.tool('delete_notification_channel', '指定した通知チャンネルを削除する', {
        id: z.string().describe('削除するチャンネル ID'),
    }, async ({ id }) => {
        const res = await client.delete(`/api/notification-channels/${id}`);
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    });
    // ── Settings ───────────────────────────────────────────────────────────────
    server.tool('list_settings', 'すべてのシステム設定を取得する', {}, async () => {
        const res = await client.get('/api/settings');
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    });
    server.tool('get_setting', '指定したキーのシステム設定値を取得する', {
        key: z.string().describe('設定キー名'),
    }, async ({ key }) => {
        const res = await client.get(`/api/settings/${key}`);
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    });
    server.tool('set_setting', 'システム設定値を更新する', {
        key: z.string().describe('設定キー名'),
        value: z.string().describe('設定値'),
    }, async (params) => {
        const res = await client.put('/api/settings', params);
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    });
    // ── Evergreen Pool ─────────────────────────────────────────────────────────
    server.tool('add_to_evergreen_pool', 'エバーグリーンコンテンツプールにコンテンツを追加する（Worker 未実装・スタブ）', {
        account_id: z.string().describe('X アカウント ID'),
        content: z.string().min(1).describe('ポストするコンテンツ本文'),
        category: z.string().optional().describe('コンテンツカテゴリ'),
        weight: z.number().int().min(1).max(100).optional().describe('抽選ウェイト（1-100）'),
    }, async (params) => {
        const res = await client.post('/api/evergreen-pool', params);
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    });
    server.tool('list_evergreen_pool', 'エバーグリーンコンテンツプールの一覧を取得する', {
        account_id: z.string().optional().describe('X アカウント ID'),
    }, async ({ account_id }) => {
        const params = {};
        if (account_id)
            params.account_id = account_id;
        const res = await client.get('/api/evergreen-pool', params);
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    });
    // ── Best Times ─────────────────────────────────────────────────────────────
    server.tool('get_best_times', 'アカウントのエンゲージメントが高い最適な投稿時間帯を取得する', {
        account_id: z.string().optional().describe('X アカウント ID'),
    }, async ({ account_id }) => {
        const params = {};
        if (account_id)
            params.account_id = account_id;
        const res = await client.get('/api/best-times', params);
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    });
    server.tool('schedule_at_best_time', '最適な時間帯を自動判定してポストをスケジュールする', {
        text: z.string().min(1).max(280).describe('投稿するテキスト'),
        account_id: z.string().optional().describe('使用する X アカウント ID'),
        media_ids: z.array(z.string()).optional().describe('添付する X メディア ID の配列'),
    }, async ({ text, account_id, media_ids }) => {
        // Step 1: fetch best times
        const params = {};
        if (account_id)
            params.account_id = account_id;
        const bestTimes = await client.get('/api/best-times', params);
        // Step 2: pick the next best slot
        const slots = (bestTimes.slots ?? bestTimes.best_times ?? []);
        const nextSlot = Array.isArray(slots) && slots.length > 0 ? slots[0] : null;
        const scheduledAt = (nextSlot?.time ?? nextSlot?.scheduled_at ?? new Date(Date.now() + 3600_000).toISOString());
        // Step 3: schedule
        const body = { text, scheduledAt };
        if (account_id)
            body.xAccountId = account_id;
        if (media_ids)
            body.mediaIds = media_ids;
        const res = await client.post('/api/posts/schedule', body);
        return {
            content: [{
                    type: 'text',
                    text: JSON.stringify({ scheduled_at: scheduledAt, result: res }, null, 2),
                }],
        };
    });
}
//# sourceMappingURL=delta.js.map