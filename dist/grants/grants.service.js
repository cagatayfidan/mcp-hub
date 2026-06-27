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
exports.GrantsService = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const prisma_service_1 = require("../prisma/prisma.service");
const projects_service_1 = require("../projects/projects.service");
let GrantsService = class GrantsService {
    prisma;
    projects;
    constructor(prisma, projects) {
        this.prisma = prisma;
        this.projects = projects;
    }
    async create(actorId, projectId, data) {
        await this.projects.requireMembership(projectId, actorId, [client_1.MemberRole.OWNER, client_1.MemberRole.ADMIN]);
        return this.prisma.grant.create({ data: { ...data, projectId } });
    }
    async findForPrincipalInProject(principalId, projectId) {
        const grants = await this.prisma.grant.findMany({
            where: {
                userId: principalId,
                projectId,
                OR: [{ expiresAt: null }, { expiresAt: { gt: new Date() } }],
            },
            include: { server: true, role: true },
        });
        return grants;
    }
    async resolveEffectivePermissions(principalId, projectId) {
        const grants = await this.findForPrincipalInProject(principalId, projectId);
        const byServer = new Map();
        for (const grant of grants) {
            if (!byServer.has(grant.serverId)) {
                byServer.set(grant.serverId, { server: grant.server, tools: new Set() });
            }
            const entry = byServer.get(grant.serverId);
            if (grant.targetType === client_1.GrantTargetType.SERVER) {
                entry.tools.add('*');
            }
            else if (grant.targetRef) {
                entry.tools.add(grant.targetRef);
            }
        }
        return Array.from(byServer.values()).map(({ server, tools }) => ({
            server,
            allowedTools: tools.has('*') ? ['*'] : Array.from(tools),
        }));
    }
    async revoke(grantId, actorId, projectId) {
        await this.projects.requireMembership(projectId, actorId, [client_1.MemberRole.OWNER, client_1.MemberRole.ADMIN]);
        const grant = await this.prisma.grant.findUnique({ where: { id: grantId } });
        if (!grant || grant.projectId !== projectId)
            throw new common_1.NotFoundException();
        await this.prisma.grant.delete({ where: { id: grantId } });
    }
};
exports.GrantsService = GrantsService;
exports.GrantsService = GrantsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        projects_service_1.ProjectsService])
], GrantsService);
//# sourceMappingURL=grants.service.js.map