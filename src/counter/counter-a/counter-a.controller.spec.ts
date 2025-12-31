import { Test, TestingModule } from '@nestjs/testing';
import { CounterAController } from './counter-a.controller';

describe('CounterAController', () => {
  let controller: CounterAController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CounterAController],
    }).compile();

    controller = module.get<CounterAController>(CounterAController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
