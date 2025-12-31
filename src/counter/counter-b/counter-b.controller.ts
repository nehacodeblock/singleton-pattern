import { Controller, Get } from '@nestjs/common';
import { CounterService } from '../counter.service';

@Controller('counter-b')
export class CounterBController {
  constructor(private readonly counterService: CounterService) {}
  @Get('increment')
  increment() {
    const res = this.counterService.incrementCounter();
    return {
      count: res,
    };
  }

  @Get()
  getCounter() {
    return { count: this.counterService.getCount() };
  }
}
