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
exports.McpServersService = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const prisma_service_1 = require("../prisma/prisma.service");
const organizations_service_1 = require("../organizations/organizations.service");
let McpServersService = class McpServersService {
    prisma;
    orgs;
    constructor(prisma, orgs) {
        this.prisma = prisma;
        this.orgs = orgs;
    }
    async create(userId, orgId, data) {
        const tier = data.tier ?? client_1.ServerTier.TRUSTED;
        if (tier === client_1.ServerTier.TRUSTED) {
            await this.orgs.requireRole(orgId, userId, [client_1.MemberRole.OWNER, client_1.MemberRole.ADMIN]);
        }
        return this.prisma.mcpServer.create({
            data: {
                ...data,
                tier,
                organizationId: orgId,
                ownerId: tier === client_1.ServerTier.BYO ? userId : null,
            },
        });
    }
    async findAllInOrg(userId, orgId) {
        await this.orgs.requireRole(orgId, userId, [
            client_1.MemberRole.OWNER,
            client_1.MemberRole.ADMIN,
            client_1.MemberRole.MEMBER,
            client_1.MemberRole.VIEWER,
        ]);
        return this.prisma.mcpServer.findMany({ where: { organizationId: orgId } });
    }
    async findOne(id, userId) {
        const server = await this.prisma.mcpServer.findUnique({
            where: { id },
            include: { organization: { include: { members: { where: { userId } } } } },
        });
        if (!server || server.organization.members.length === 0)
            throw new common_1.NotFoundException();
        return server;
    }
    async remove(id, userId) {
        const server = await this.findOne(id, userId);
        const member = server.organization.members[0];
        const canDelete = member.role === client_1.MemberRole.OWNER ||
            member.role === client_1.MemberRole.ADMIN ||
            server.ownerId === userId;
        if (!canDelete)
            throw new common_1.ForbiddenException();
        await this.prisma.mcpServer.delete({ where: { id } });
    }
};
exports.McpServersService = McpServersService;
exports.McpServersService = McpServersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        organizations_service_1.OrganizationsService])
], McpServersService);
//# sourceMappingURL=mcp-servers.service.js.map