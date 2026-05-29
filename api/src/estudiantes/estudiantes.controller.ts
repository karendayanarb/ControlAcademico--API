import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { EstudiantesService } from './estudiantes.service';

@Controller('estudiantes')
export class EstudiantesController {
  constructor(private readonly estudiantesService: EstudiantesService) {}

  @Get()
  findAll() {
    return this.estudiantesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.estudiantesService.findOne(id);
  }

  @Post()
  create(@Body() estudiante: any) {
    return this.estudiantesService.create(estudiante);
  }

  @Put(':id')
  update(@Param('id') id: number, @Body() data: any) {
    return this.estudiantesService.update(id, data);
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.estudiantesService.remove(id);
  }
}
