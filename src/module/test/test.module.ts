import { Module } from '@nestjs/common';

import { TestService } from './services/test.service';
import { TestController } from './controller/test.controller';

@Module({
  imports: [],
  controllers: [TestController],
  providers: [TestService],
})
export class TestModule {}
