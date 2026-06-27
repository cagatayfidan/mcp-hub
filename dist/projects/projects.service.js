"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProjectsService = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const prisma_service_1 = require("../prisma/prisma.service");
const organizations_service_1 = require("../organizations/organizations.service");
let ProjectsService = class ProjectsService {
    prisma;
    orgs;
    constructor(prisma, orgs) {
        this.prisma = prisma;
        this.orgs = orgs;
    }
    async create(userId, orgId, data) {
        await this.orgs.requireRole(orgId, userId, [client_1.MemberRole.OWNER, client_1.MemberRole.ADMIN]);
        return this.prisma.$transaction(async (tx) => {
            const project = await tx.project.create({
                data: { ...data, organizationId: orgId },
            });
            await tx.projectMember.create({
                data: { projectId: project.id, userId, role: client_1.MemberRole.OWNER },
            });
            return project;
        });
    }
    async findAllInOrg(userId, orgId) {
        await this.orgs.requireRole(orgId, userId, [
            client_1.MemberRole.OWNER,
            client_1.MemberRole.ADMIN,
            client_1.MemberRole.MEMBER,
            client_1.MemberRole.VIEWER,
        ]);
        return this.prisma.project.findMany({
            where: { organizationId: orgId },
            include: { _count: { select: { members: true, serverEntries: true } } },
        });
    }
    async findOne(projectId, userId) {
        const project = await this.prisma.project.findFirst({
            where: { id: projectId, members: { some: { userId } } },
            include: {
                serverEntries: { include: { server: true } },
                members: { include: { user: { select: { id: true, email: true, displayName: true } } } },
            },
        });
        if (!project)
            throw new common_1.NotFoundException();
        return project;
    }
    async requireMembership(projectId, userId, roles) {
        const member = await this.prisma.projectMember.findUnique({
            where: { projectId_userId: { projectId, userId } },
        });
        if (!member)
            throw new common_1.ForbiddenException();
        if (roles && !roles.includes(member.role))
            throw new common_1.ForbiddenException();
        return member;
    }
    async addServer(projectId, serverId, userId) {
        await this.requireMembership(projectId, userId, [client_1.MemberRole.OWNER, client_1.MemberRole.ADMIN]);
        return this.prisma.projectServer.create({ data: { projectId, serverId } });
    }
    async removeServer(projectId, serverId, userId) {
        await this.requireMembership(projectId, userId, [client_1.MemberRole.OWNER, client_1.MemberRole.ADMIN]);
        await this.prisma.projectServer.deleteMany({ where: { projectId, serverId } });
    }
};
exports.ProjectsService = ProjectsService;
exports.ProjectsService = ProjectsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        organizations_service_1.OrganizationsService])
], ProjectsService);
//# sourceMappingURL=projects.service.js.map