import { Module } from '@nestjs/common';
import { CounterService } from './counter.service';
import { CounterAController } from './counter-a/counter-a.controller';
import { CounterBController } from './counter-b/counter-b.controller';

@Module({
  providers: [CounterService],
  controllers: [CounterAController, CounterBController]
})
export class CounterModule {}
