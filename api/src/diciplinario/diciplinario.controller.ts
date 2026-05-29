import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { DisciplinarioService } from './disciplinario.service';

@Controller('disciplinario')
export class DisciplinarioController {
  constructor(private readonly disciplinarioService: DisciplinarioService) {}

  @Get()
  findAll() {
    return this.disciplinarioService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.disciplinarioService.findOne(id);
  }

  @Post()
  create(@Body() reporte: any) {
    return this.disciplinarioService.create(reporte);
  }

  @Put(':id')
  update(@Param('id') id: number, @Body() data: any) {
    return this.disciplinarioService.update(id, data);
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.disciplinarioService.remove(id);
  }
}
