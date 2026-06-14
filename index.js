#!/usr/bin/env node
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { XHarnessClient } from './client.js';
import { checkPermission, TOOL_PERMISSIONS } from './middleware/permission-check.js';
import { registerPostTools } from './tools/posts.js';
import { registerEngagementTools } from './tools/engagement.js';
import { registerUserTools } from './tools/users.js';
import { registerDmTools } from './tools/dm.js';
import { registerGateTools } from './tools/gates.js';
import { registerStepTools } from './tools/steps.js';
import { registerAnalyticsTools } from './tools/analytics.js';
import { registerStaffTools } from './tools/staff.js';
import { registerAdminTools } from './tools/admin.js';
import { registerDeltaTools } from './tools/delta.js';
const apiUrl = process.env.XHARNESS_TEAM_API_URL || 'http://localhost:8787';
const apiKey = process.env.XHARNESS_TEAM_API_KEY || '';
const permissionLevel = (process.env.XHARNESS_TEAM_MCP_PERMISSION_LEVEL || 'draft');
const client = new XHarnessClient(apiUrl, apiKey);
const server = new McpServer({
    name: 'xharness-team-mcp',
    version: '0.1.0',
});
// Wrap server.tool to enforce permission checks before execution
const originalToolFn = server.tool.bind(server);
server.tool = function (...args) {
    const toolName = args[0];
    const lastIdx = args.length - 1;
    const originalHandler = args[lastIdx];
    if (typeof originalHandler === 'function') {
        args[lastIdx] = async (...handlerArgs) => {
            if (!checkPermission(toolName, permissionLevel)) {
                const required = TOOL_PERMISSIONS[toolName] || 'admin';
                return {
                    content: [{ type: 'text', text: `Permission denied: tool '${toolName}' requires '${required}' level (current: '${permissionLevel}')` }],
                };
            }
            return originalHandler(...handlerArgs);
        };
    }
    return originalToolFn(...args);
};
// Register all tool categories
registerPostTools(server, client);
registerEngagementTools(server, client);
registerUserTools(server, client);
registerDmTools(server, client);
registerGateTools(server, client);
registerStepTools(server, client);
registerAnalyticsTools(server, client);
registerStaffTools(server, client);
registerAdminTools(server, client);
registerDeltaTools(server, client);
async function main() {
    const transport = new StdioServerTransport();
    await server.connect(transport);
    // stderr so it doesn't interfere with MCP stdio protocol
    process.stderr.write('X Harness Team MCP server running (stdio)\n');
}
main().catch((err) => {
    console.error(err);
    process.exit(1);
});
//# sourceMappingURL=index.js.map