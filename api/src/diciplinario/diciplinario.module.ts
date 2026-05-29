import { Module } from '@nestjs/common';
import { DisciplinarioController } from './disciplinario.controller';
import { DisciplinarioService } from './disciplinario.service';

@Module({
  controllers: [DisciplinarioController],
  providers: [DisciplinarioService],
})
export class DisciplinarioModule {}
