"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.McpServersModule = void 0;
const common_1 = require("@nestjs/common");
const mcp_servers_service_1 = require("./mcp-servers.service");
const mcp_servers_controller_1 = require("./mcp-servers.controller");
const organizations_module_1 = require("../organizations/organizations.module");
let McpServersModule = class McpServersModule {
};
exports.McpServersModule = McpServersModule;
exports.McpServersModule = McpServersModule = __decorate([
    (0, common_1.Module)({
        imports: [organizations_module_1.OrganizationsModule],
        providers: [mcp_servers_service_1.McpServersService],
        controllers: [mcp_servers_controller_1.McpServersController],
        exports: [mcp_servers_service_1.McpServersService],
    })
], McpServersModule);
//# sourceMappingURL=mcp-servers.module.js.map