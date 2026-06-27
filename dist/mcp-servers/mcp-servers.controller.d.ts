import { ServerTier } from '@prisma/client';
import { McpServersService } from './mcp-servers.service';
export declare class McpServersController {
    private readonly servers;
    constructor(servers: McpServersService);
    create(orgId: string, req: {
        user: {
            userId: string;
        };
    }, body: {
        name: string;
        url: string;
        description?: string;
        tier?: ServerTier;
    }): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        organizationId: string;
        description: string | null;
        url: string;
        tier: import("@prisma/client").$Enums.ServerTier;
        status: import("@prisma/client").$Enums.ServerStatus;
        metadata: import("@prisma/client/runtime/library").JsonValue | null;
        ownerId: string | null;
    }>;
    findAll(orgId: string, req: {
        user: {
            userId: string;
        };
    }): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        organizationId: string;
        description: string | null;
        url: string;
        tier: import("@prisma/client").$Enums.ServerTier;
        status: import("@prisma/client").$Enums.ServerStatus;
        metadata: import("@prisma/client/runtime/library").JsonValue | null;
        ownerId: string | null;
    }[]>;
    findOne(id: string, req: {
        user: {
            userId: string;
        };
    }): Promise<{
        organization: {
            members: {
                role: import("@prisma/client").$Enums.MemberRole;
                id: string;
                createdAt: Date;
                userId: string;
                organizationId: string;
            }[];
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            name: string;
            slug: string;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        organizationId: string;
        description: string | null;
        url: string;
        tier: import("@prisma/client").$Enums.ServerTier;
        status: import("@prisma/client").$Enums.ServerStatus;
        metadata: import("@prisma/client/runtime/library").JsonValue | null;
        ownerId: string | null;
    }>;
    remove(id: string, req: {
        user: {
            userId: string;
        };
    }): Promise<void>;
}
