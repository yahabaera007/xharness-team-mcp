import { z } from 'zod';
export function registerStaffTools(server, client) {
    server.tool('list_staff', 'スタッフメンバー一覧を取得する', {}, async () => {
        const res = await client.get('/api/staff');
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    });
    server.tool('create_staff', '新しいスタッフメンバーを作成する', {
        name: z.string().min(1).describe('スタッフ名'),
        role: z.enum(['owner', 'admin', 'writer', 'viewer']).describe('スタッフロール'),
    }, async (params) => {
        const res = await client.post('/api/staff', params);
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    });
    server.tool('update_staff', '指定したスタッフメンバーの情報を更新する', {
        id: z.string().describe('スタッフ ID'),
        name: z.string().min(1).optional().describe('新しいスタッフ名'),
        role: z.enum(['owner', 'admin', 'writer', 'viewer']).optional().describe('新しいロール'),
    }, async ({ id, ...body }) => {
        const res = await client.put(`/api/staff/${id}`, body);
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    });
    server.tool('delete_staff', '指定したスタッフメンバーを削除する', {
        id: z.string().describe('削除するスタッフ ID'),
    }, async ({ id }) => {
        const res = await client.delete(`/api/staff/${id}`);
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    });
    server.tool('list_x_accounts', '登録済み X アカウント一覧を取得する', {}, async () => {
        const res = await client.get('/api/x-accounts');
        return { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] };
    });
}
//# sourceMappingURL=staff.js.map