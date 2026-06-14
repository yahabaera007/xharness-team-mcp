import { z } from 'zod';
export function registerUserTools(server, client) {
    server.tool('get_user', 'ユーザー名で X ユーザー情報を取得する', {
        username: z.string().min(1).describe('X ユーザー名（@ なし）'),
    }, async ({ username }) => {
        const res = await client.get('/api/users/lookup', { username });
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    });
    server.tool('search_users', 'X ユーザーをキーワード検索する', {
        q: z.string().min(1).describe('検索クエリ'),
    }, async ({ q }) => {
        const res = await client.get('/api/users/search', { q });
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    });
    server.tool('get_followers', 'アカウントのフォロワー一覧を取得する', {
        account_id: z.string().optional().describe('X アカウント ID'),
        limit: z.string().optional().describe('取得件数上限'),
        cursor: z.string().optional().describe('ページネーションカーソル'),
    }, async ({ account_id, limit, cursor }) => {
        const params = {};
        if (account_id)
            params.account_id = account_id;
        if (limit)
            params.limit = limit;
        if (cursor)
            params.cursor = cursor;
        const res = await client.get('/api/followers', params);
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    });
}
//# sourceMappingURL=users.js.map