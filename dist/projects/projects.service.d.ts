import { MemberRole } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { OrganizationsService } from '../organizations/organizations.service';
export declare class ProjectsService {
    private readonly prisma;
    private readonly orgs;
    constructor(prisma: PrismaService, orgs: OrganizationsService);
    create(userId: string, orgId: string, data: {
        name: string;
        slug: string;
        description?: string;
    }): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        slug: string;
        organizationId: string;
        description: string | null;
    }>;
    findAllInOrg(userId: string, orgId: string): Promise<({
        _count: {
            members: number;
            serverEntries: number;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        slug: string;
        organizationId: string;
        description: string | null;
    })[]>;
    findOne(projectId: string, userId: string): Promise<{
        members: ({
            user: {
                id: string;
                email: string;
                displayName: string;
            };
        } & {
            role: import("@prisma/client").$Enums.MemberRole;
            id: string;
            createdAt: Date;
            userId: string;
            projectId: string;
        })[];
        serverEntries: ({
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
                metadata: import("@prisma/client/runtime/library").JsonValue | null;
                ownerId: string | null;
            };
        } & {
            id: string;
            createdAt: Date;
            projectId: string;
            serverId: string;
        })[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        slug: string;
        organizationId: string;
        description: string | null;
    }>;
    requireMembership(projectId: string, userId: string, roles?: MemberRole[]): Promise<{
        role: import("@prisma/client").$Enums.MemberRole;
        id: string;
        createdAt: Date;
        userId: string;
        projectId: string;
    }>;
    addServer(projectId: string, serverId: string, userId: string): Promise<{
        id: string;
        createdAt: Date;
        projectId: string;
        serverId: string;
    }>;
    removeServer(projectId: string, serverId: string, userId: string): Promise<void>;
}
