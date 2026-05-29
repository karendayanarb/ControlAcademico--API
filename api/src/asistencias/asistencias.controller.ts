import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { AsistenciasService } from './asistencias.service';

@Controller('asistencias')
export class AsistenciasController {
  constructor(private readonly asistenciasService: AsistenciasService) {}

  @Get()
  findAll() {
    return this.asistenciasService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.asistenciasService.findOne(id);
  }

  @Post()
  create(@Body() asistencia: any) {
    return this.asistenciasService.create(asistencia);
  }

  @Put(':id')
  update(@Param('id') id: number, @Body() data: any) {
    return this.asistenciasService.update(id, data);
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.asistenciasService.remove(id);
  }
}
