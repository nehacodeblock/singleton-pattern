import { Test, TestingModule } from '@nestjs/testing';
import { CounterBController } from './counter-b.controller';

describe('CounterBController', () => {
  let controller: CounterBController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CounterBController],
    }).compile();

    controller = module.get<CounterBController>(CounterBController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
