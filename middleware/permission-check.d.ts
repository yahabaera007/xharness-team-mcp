export type MCPPermissionLevel = 'read-only' | 'draft' | 'write-approved' | 'admin';
export declare const TOOL_PERMISSIONS: Record<string, MCPPermissionLevel>;
export declare function checkPermission(toolName: string, currentLevel: MCPPermissionLevel): boolean;
//# sourceMappingURL=permission-check.d.ts.map