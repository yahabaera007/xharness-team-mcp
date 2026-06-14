import { z } from 'zod';
export function registerPostTools(server, client) {
    server.tool('post_tweet', 'X にツイートを投稿する', {
        text: z.string().min(1).max(280).describe('投稿するテキスト'),
        media_ids: z.array(z.string()).optional().describe('添付する X メディア ID の配列（/api/media/upload で取得）'),
        reply_to: z.string().optional().describe('返信先のポスト ID（指定時は返信として投稿）'),
        quote_tweet_id: z.string().optional().describe('引用するポスト ID'),
        account_id: z.string().optional().describe('使用する X アカウント ID'),
    }, async ({ text, media_ids, reply_to, quote_tweet_id, account_id }) => {
        // reply_to が指定された場合は /api/posts/:id/reply を使う
        if (reply_to) {
            const body = { text };
            if (account_id)
                body.xAccountId = account_id;
            const res = await client.post(`/api/posts/${reply_to}/reply`, body);
            return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
        }
        const body = { text };
        if (account_id)
            body.xAccountId = account_id;
        if (media_ids)
            body.mediaIds = media_ids;
        if (quote_tweet_id)
            body.quoteTweetId = quote_tweet_id;
        const res = await client.post('/api/posts', body);
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    });
    server.tool('create_thread', 'X にスレッドを投稿する', {
        texts: z.array(z.string().min(1).max(280)).min(2).describe('スレッドの各ツイートテキスト（2件以上）'),
        account_id: z.string().optional().describe('使用する X アカウント ID'),
    }, async ({ texts, account_id }) => {
        const body = { texts };
        if (account_id)
            body.xAccountId = account_id;
        const res = await client.post('/api/posts/thread', body);
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    });
    server.tool('delete_post', '指定したポストを削除する', {
        id: z.string().describe('削除するポスト ID'),
    }, async ({ id }) => {
        const res = await client.delete(`/api/posts/${id}`);
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    });
    server.tool('get_post', '指定したポストの詳細を取得する', {
        id: z.string().describe('取得するポスト ID'),
    }, async ({ id }) => {
        const res = await client.get(`/api/posts/${id}`);
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    });
    server.tool('get_post_history', 'ポスト投稿履歴を取得する', {
        account_id: z.string().optional().describe('X アカウント ID'),
        limit: z.string().optional().describe('取得件数上限（デフォルト 20）'),
    }, async ({ account_id, limit }) => {
        const params = {};
        if (account_id)
            params.xAccountId = account_id;
        if (limit)
            params.limit = limit;
        const res = await client.get('/api/posts/history', params);
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    });
    server.tool('get_mentions', 'メンション一覧を取得する', {
        account_id: z.string().optional().describe('X アカウント ID'),
    }, async ({ account_id }) => {
        const params = {};
        if (account_id)
            params.xAccountId = account_id;
        const res = await client.get('/api/posts/mentions', params);
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    });
    server.tool('reply_to_post', '指定したポストに返信する', {
        id: z.string().describe('返信先のポスト ID'),
        text: z.string().min(1).max(280).describe('返信テキスト'),
        account_id: z.string().optional().describe('使用する X アカウント ID'),
    }, async ({ id, text, account_id }) => {
        const body = { text };
        if (account_id)
            body.xAccountId = account_id;
        const res = await client.post(`/api/posts/${id}/reply`, body);
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    });
    server.tool('search_posts', 'ポストをキーワード検索する', {
        q: z.string().min(1).describe('検索クエリ'),
        account_id: z.string().optional().describe('X アカウント ID'),
    }, async ({ q, account_id }) => {
        const params = { q };
        if (account_id)
            params.xAccountId = account_id;
        const res = await client.get('/api/posts/search', params);
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    });
    server.tool('schedule_post', 'ポストをスケジュール投稿する', {
        text: z.string().min(1).max(280).describe('投稿するテキスト'),
        scheduled_at: z.string().describe('投稿予定日時（ISO 8601 形式）'),
        account_id: z.string().optional().describe('使用する X アカウント ID'),
        media_ids: z.array(z.string()).optional().describe('添付する X メディア ID の配列'),
    }, async ({ text, scheduled_at, account_id, media_ids }) => {
        const body = { text, scheduledAt: scheduled_at };
        if (account_id)
            body.xAccountId = account_id;
        if (media_ids)
            body.mediaIds = media_ids;
        const res = await client.post('/api/posts/schedule', body);
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    });
}
//# sourceMappingURL=posts.js.map