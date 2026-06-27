import { GrantTargetType, Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { ProjectsService } from '../projects/projects.service';
export declare class GrantsService {
    private readonly prisma;
    private readonly projects;
    constructor(prisma: PrismaService, projects: ProjectsService);
    create(actorId: string, projectId: string, data: {
        userId: string;
        serverId: string;
        targetType: GrantTargetType;
        targetRef?: string;
        constraints?: Prisma.InputJsonObject;
        expiresAt?: Date;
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
    findForPrincipalInProject(principalId: string, projectId: string): Promise<({
        role: {
            id: string;
            createdAt: Date;
            name: string;
            organizationId: string;
            description: string | null;
        } | null;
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
    } & {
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
    })[]>;
    resolveEffectivePermissions(principalId: string, projectId: string): Promise<{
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
    revoke(grantId: string, actorId: string, projectId: string): Promise<void>;
}
