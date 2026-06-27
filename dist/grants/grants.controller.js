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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GrantsController = void 0;
const common_1 = require("@nestjs/common");
const passport_1 = require("@nestjs/passport");
const grants_service_1 = require("./grants.service");
let GrantsController = class GrantsController {
    grants;
    constructor(grants) {
        this.grants = grants;
    }
    create(projectId, req, body) {
        return this.grants.create(req.user.userId, projectId, {
            ...body,
            expiresAt: body.expiresAt ? new Date(body.expiresAt) : undefined,
        });
    }
    myPermissions(projectId, req) {
        return this.grants.resolveEffectivePermissions(req.user.userId, projectId);
    }
    resolve(projectId, userId, req) {
        return this.grants.resolveEffectivePermissions(userId, projectId);
    }
    revoke(projectId, grantId, req) {
        return this.grants.revoke(grantId, req.user.userId, projectId);
    }
};
exports.GrantsController = GrantsController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Param)('projectId')),
    __param(1, (0, common_1.Request)()),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object]),
    __metadata("design:returntype", void 0)
], GrantsController.prototype, "create", null);
__decorate([
    (0, common_1.Get)('me'),
    __param(0, (0, common_1.Param)('projectId')),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], GrantsController.prototype, "myPermissions", null);
__decorate([
    (0, common_1.Get)(':userId/resolve'),
    __param(0, (0, common_1.Param)('projectId')),
    __param(1, (0, common_1.Param)('userId')),
    __param(2, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object]),
    __metadata("design:returntype", void 0)
], GrantsController.prototype, "resolve", null);
__decorate([
    (0, common_1.Delete)(':grantId'),
    __param(0, (0, common_1.Param)('projectId')),
    __param(1, (0, common_1.Param)('grantId')),
    __param(2, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object]),
    __metadata("design:returntype", void 0)
], GrantsController.prototype, "revoke", null);
exports.GrantsController = GrantsController = __decorate([
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt')),
    (0, common_1.Controller)('projects/:projectId/grants'),
    __metadata("design:paramtypes", [grants_service_1.GrantsService])
], GrantsController);
//# sourceMappingURL=grants.controller.js.map