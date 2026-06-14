import { z } from 'zod';
export function registerEngagementTools(server, client) {
    server.tool('like_post', '指定したポストにいいねする', {
        id: z.string().describe('いいねするポスト ID'),
        account_id: z.string().optional().describe('使用する X アカウント ID'),
    }, async ({ id, account_id }) => {
        const body = account_id ? { xAccountId: account_id } : {};
        const res = await client.post(`/api/posts/${id}/like`, body);
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    });
    server.tool('unlike_post', '指定したポストのいいねを取り消す', {
        id: z.string().describe('いいねを取り消すポスト ID'),
        account_id: z.string().optional().describe('使用する X アカウント ID'),
    }, async ({ id, account_id }) => {
        const body = account_id ? { xAccountId: account_id } : {};
        const res = await client.post(`/api/posts/${id}/unlike`, body);
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    });
    server.tool('retweet', '指定したポストをリツイートする', {
        id: z.string().describe('リツイートするポスト ID'),
        account_id: z.string().optional().describe('使用する X アカウント ID'),
    }, async ({ id, account_id }) => {
        const body = account_id ? { xAccountId: account_id } : {};
        const res = await client.post(`/api/posts/${id}/retweet`, body);
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    });
    server.tool('unretweet', '指定したポストのリツイートを取り消す', {
        id: z.string().describe('リツイートを取り消すポスト ID'),
        account_id: z.string().optional().describe('使用する X アカウント ID'),
    }, async ({ id, account_id }) => {
        const body = account_id ? { xAccountId: account_id } : {};
        const res = await client.post(`/api/posts/${id}/unretweet`, body);
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    });
    server.tool('follow_user', '指定したユーザーをフォローする', {
        id: z.string().describe('フォローするユーザー ID'),
        account_id: z.string().optional().describe('使用する X アカウント ID'),
    }, async ({ id, account_id }) => {
        const body = account_id ? { xAccountId: account_id } : {};
        const res = await client.post(`/api/users/${id}/follow`, body);
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    });
    server.tool('unfollow_user', '指定したユーザーのフォローを解除する', {
        id: z.string().describe('フォローを解除するユーザー ID'),
        account_id: z.string().optional().describe('使用する X アカウント ID'),
    }, async ({ id, account_id }) => {
        const body = account_id ? { xAccountId: account_id } : {};
        const res = await client.post(`/api/users/${id}/unfollow`, body);
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    });
}
//# sourceMappingURL=engagement.js.map