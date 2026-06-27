import { ServerTier } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { OrganizationsService } from '../organizations/organizations.service';
export declare class McpServersService {
    private readonly prisma;
    private readonly orgs;
    constructor(prisma: PrismaService, orgs: OrganizationsService);
    create(userId: string, orgId: string, data: {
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
    findAllInOrg(userId: string, orgId: string): Promise<{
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
    findOne(id: string, userId: string): Promise<{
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
    remove(id: string, userId: string): Promise<void>;
}
