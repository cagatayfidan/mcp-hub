import { Controller, Get, Post, Delete, Param, Body, UseGuards, Request } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ServerTier } from '@prisma/client';
import { McpServersService } from './mcp-servers.service';

@UseGuards(AuthGuard('jwt'))
@Controller('organizations/:orgId/servers')
export class McpServersController {
  constructor(private readonly servers: McpServersService) {}

  @Post()
  create(
    @Param('orgId') orgId: string,
    @Request() req: { user: { userId: string } },
    @Body() body: { name: string; url: string; description?: string; tier?: ServerTier },
  ) {
    return this.servers.create(req.user.userId, orgId, body);
  }

  @Get()
  findAll(
    @Param('orgId') orgId: string,
    @Request() req: { user: { userId: string } },
  ) {
    return this.servers.findAllInOrg(req.user.userId, orgId);
  }

  @Get(':id')
  findOne(
    @Param('id') id: string,
    @Request() req: { user: { userId: string } },
  ) {
    return this.servers.findOne(id, req.user.userId);
  }

  @Delete(':id')
  remove(
    @Param('id') id: string,
    @Request() req: { user: { userId: string } },
  ) {
    return this.servers.remove(id, req.user.userId);
  }
}
