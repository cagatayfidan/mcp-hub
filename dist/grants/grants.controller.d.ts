import { GrantTargetType, Prisma } from '@prisma/client';
import { GrantsService } from './grants.service';
export declare class GrantsController {
    private readonly grants;
    constructor(grants: GrantsService);
    create(projectId: string, req: {
        user: {
            userId: string;
        };
    }, body: {
        userId: string;
        serverId: string;
        targetType: GrantTargetType;
        targetRef?: string;
        constraints?: Prisma.InputJsonObject;
        expiresAt?: string;
        roleId?: string;
    }): Promise<{
        id: string;
        createdAt: Date;
        userId: string;
        projectId: string;
        serverId: string;
        targetType: import("@prisma/client").$Enums.GrantTargetType;
        targetRef: string | null;
        constraints: Prisma.JsonValue | null;
        expiresAt: Date | null;
        roleId: string | null;
    }>;
    myPermissions(projectId: string, req: {
        user: {
            userId: string;
        };
    }): Promise<{
        server: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            name: string;
            organizationId: string;
            description: string | null;
            url: string;
            tier: import("@prisma/client").$Enums.ServerTier;
            status: import("@prisma/client").$Enums.ServerStatus;
            metadata: Prisma.JsonValue | null;
            ownerId: string | null;
        };
        allowedTools: string[];
    }[]>;
    resolve(projectId: string, userId: string, req: {
        user: {
            userId: string;
        };
    }): Promise<{
        server: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            name: string;
            organizationId: string;
            description: string | null;
            url: string;
            tier: import("@prisma/client").$Enums.ServerTier;
            status: import("@prisma/client").$Enums.ServerStatus;
            metadata: Prisma.JsonValue | null;
            ownerId: string | null;
        };
        allowedTools: string[];
    }[]>;
    revoke(projectId: string, grantId: string, req: {
        user: {
            userId: string;
        };
    }): Promise<void>;
}
