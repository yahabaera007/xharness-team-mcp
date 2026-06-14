import { z } from 'zod';
export function registerStepTools(server, client) {
    server.tool('create_step_sequence', 'ステップシーケンス（自動 DM シーケンス）を作成する', {
        name: z.string().min(1).describe('シーケンス名'),
        account_id: z.string().optional().describe('使用する X アカウント ID'),
    }, async (params) => {
        const res = await client.post('/api/step-sequences', params);
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    });
    server.tool('list_step_sequences', 'ステップシーケンス一覧を取得する', {
        account_id: z.string().optional().describe('X アカウント ID'),
    }, async ({ account_id }) => {
        const params = {};
        if (account_id)
            params.account_id = account_id;
        const res = await client.get('/api/step-sequences', params);
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    });
    server.tool('get_step_sequence', '指定したステップシーケンスの詳細を取得する', {
        id: z.string().describe('シーケンス ID'),
    }, async ({ id }) => {
        const res = await client.get(`/api/step-sequences/${id}`);
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    });
    server.tool('add_step_message', 'ステップシーケンスにメッセージステップを追加する', {
        id: z.string().describe('シーケンス ID'),
        template: z.string().min(1).describe('送信するメッセージテンプレート'),
        delay_minutes: z.number().int().min(0).describe('前のステップからの遅延時間（分）'),
        action_type: z.enum(['dm', 'reply']).optional().describe('アクション種別（デフォルト: dm）'),
    }, async ({ id, ...body }) => {
        const res = await client.post(`/api/step-sequences/${id}/messages`, body);
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    });
    server.tool('enroll_user_in_sequence', 'ユーザーをステップシーケンスに登録する', {
        id: z.string().describe('シーケンス ID'),
        x_user_id: z.string().describe('登録する X ユーザー ID'),
    }, async ({ id, x_user_id }) => {
        const res = await client.post(`/api/step-sequences/${id}/enroll`, { x_user_id });
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    });
}
//# sourceMappingURL=steps.js.map