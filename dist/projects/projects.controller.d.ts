import { ProjectsService } from './projects.service';
export declare class ProjectsController {
    private readonly projects;
    constructor(projects: ProjectsService);
    create(orgId: string, req: {
        user: {
            userId: string;
        };
    }, body: {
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
    findAll(orgId: string, req: {
        user: {
            userId: string;
        };
    }): Promise<({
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
    findOne(projectId: string, req: {
        user: {
            userId: string;
        };
    }): Promise<{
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
    addServer(projectId: string, serverId: string, req: {
        user: {
            userId: string;
        };
    }): Promise<{
        id: string;
        createdAt: Date;
        projectId: string;
        serverId: string;
    }>;
    removeServer(projectId: string, serverId: string, req: {
        user: {
            userId: string;
        };
    }): Promise<void>;
}
