import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { NotasService } from './notas.service';

@Controller('notas')
export class NotasController {
  constructor(private readonly notasService: NotasService) {}

  @Get()
  findAll() {
    return this.notasService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.notasService.findOne(id);
  }

  @Post()
  create(@Body() nota: any) {
    return this.notasService.create(nota);
  }

  @Put(':id')
  update(@Param('id') id: number, @Body() data: any) {
    return this.notasService.update(id, data);
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.notasService.remove(id);
  }
}
