import { z } from 'zod';
export function registerGateTools(server, client) {
    server.tool('create_engagement_gate', 'エンゲージメントゲート（いいね・RT でトリガーする自動アクション）を作成する', {
        post_id: z.string().describe('ゲートを設定するポスト ID'),
        trigger_type: z.enum(['like', 'repost', 'reply', 'follow', 'quote']).describe('トリガーとなるアクション種別'),
        action_type: z.enum(['mention_post', 'dm', 'verify_only']).describe('実行するアクション種別'),
        template: z.string().min(1).describe('送信するメッセージテンプレート'),
        account_id: z.string().optional().describe('使用する X アカウント ID'),
    }, async ({ post_id, trigger_type, action_type, template, account_id }) => {
        const body = { postId: post_id, triggerType: trigger_type, actionType: action_type, template };
        if (account_id)
            body.xAccountId = account_id;
        const res = await client.post('/api/engagement-gates', body);
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    });
    server.tool('list_engagement_gates', 'エンゲージメントゲート一覧を取得する', {
        account_id: z.string().optional().describe('X アカウント ID'),
    }, async ({ account_id }) => {
        const params = {};
        if (account_id)
            params.xAccountId = account_id;
        const res = await client.get('/api/engagement-gates', params);
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    });
    server.tool('get_gate_deliveries', '指定したゲートの配信履歴（DM / メンション送信済みユーザー）を取得する', {
        id: z.string().describe('ゲート ID'),
    }, async ({ id }) => {
        const res = await client.get(`/api/engagement-gates/${id}/deliveries`);
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    });
    server.tool('update_engagement_gate', '指定したエンゲージメントゲートを更新する', {
        id: z.string().describe('更新するゲート ID'),
        trigger_type: z.enum(['like', 'repost', 'reply', 'follow', 'quote']).optional().describe('トリガー種別'),
        action_type: z.enum(['mention_post', 'dm', 'verify_only']).optional().describe('アクション種別'),
        template: z.string().optional().describe('メッセージテンプレート'),
        account_id: z.string().optional().describe('X アカウント ID'),
    }, async ({ id, ...body }) => {
        const res = await client.put(`/api/engagement-gates/${id}`, body);
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    });
    server.tool('verify_gate', '指定ユーザーがゲートのトリガー条件を満たしているか確認する', {
        id: z.string().describe('ゲート ID'),
        username: z.string().describe('確認するユーザー名'),
    }, async ({ id, username }) => {
        const res = await client.get(`/api/engagement-gates/${id}/verify`, { username });
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    });
    server.tool('process_gates', '保留中のエンゲージメントゲートを手動で処理する', {
        account_id: z.string().optional().describe('X アカウント ID'),
    }, async (params) => {
        const res = await client.post('/api/engagement-gates/process', params);
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    });
}
//# sourceMappingURL=gates.js.map