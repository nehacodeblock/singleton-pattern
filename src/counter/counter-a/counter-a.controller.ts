import { Controller, Get } from '@nestjs/common';
import { CounterService } from '../counter.service';

@Controller('counter-a')
export class CounterAController {
  constructor(private readonly counterService: CounterService) {}
  @Get('increment')
  increment() {
    return { count: this.counterService.incrementCounter() };
  }

  @Get()
  getCounter() {
    return { count: this.counterService.getCount() };
  }
}
