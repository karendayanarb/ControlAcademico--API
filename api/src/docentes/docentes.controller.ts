import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { DocentesService } from './docentes.service';

@Controller('docentes')
export class DocentesController {
  constructor(private readonly docentesService: DocentesService) {}

  @Get()
  findAll() {
    return this.docentesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.docentesService.findOne(id);
  }

  @Post()
  create(@Body() docente: any) {
    return this.docentesService.create(docente);
  }

  @Put(':id')
  update(@Param('id') id: number, @Body() data: any) {
    return this.docentesService.update(id, data);
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.docentesService.remove(id);
  }
}
