import { z } from 'zod';
export function registerDmTools(server, client) {
    server.tool('send_dm', '指定したユーザーにダイレクトメッセージを送信する', {
        recipient_id: z.string().describe('送信先ユーザー ID'),
        text: z.string().min(1).describe('メッセージ本文'),
        account_id: z.string().optional().describe('使用する X アカウント ID'),
    }, async ({ recipient_id, text, account_id }) => {
        const body = { participantId: recipient_id, text };
        if (account_id)
            body.xAccountId = account_id;
        const res = await client.post('/api/dm/send', body);
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    });
    server.tool('get_dm_conversations', 'DM 会話一覧を取得する', {
        account_id: z.string().optional().describe('X アカウント ID'),
    }, async ({ account_id }) => {
        const params = {};
        if (account_id)
            params.xAccountId = account_id;
        const res = await client.get('/api/dm/conversations', params);
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    });
    server.tool('get_dm_messages', '指定した DM 会話のメッセージ一覧を取得する', {
        conversation_id: z.string().describe('会話 ID'),
        account_id: z.string().optional().describe('X アカウント ID'),
    }, async ({ conversation_id, account_id }) => {
        const params = {};
        if (account_id)
            params.xAccountId = account_id;
        const res = await client.get(`/api/dm/conversations/${conversation_id}/messages`, params);
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    });
    server.tool('get_dm_events', 'DM イベント（受信通知など）を取得する', {
        account_id: z.string().optional().describe('X アカウント ID'),
    }, async ({ account_id }) => {
        const params = {};
        if (account_id)
            params.xAccountId = account_id;
        const res = await client.get('/api/dm/events', params);
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    });
}
//# sourceMappingURL=dm.js.map