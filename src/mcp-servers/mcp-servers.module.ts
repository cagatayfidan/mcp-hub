import { Module } from '@nestjs/common';
import { McpServersService } from './mcp-servers.service';
import { McpServersController } from './mcp-servers.controller';
import { OrganizationsModule } from '../organizations/organizations.module';

@Module({
  imports: [OrganizationsModule],
  providers: [McpServersService],
  controllers: [McpServersController],
  exports: [McpServersService],
})
export class McpServersModule {}
