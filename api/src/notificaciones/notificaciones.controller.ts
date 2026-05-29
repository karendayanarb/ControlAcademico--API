import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { NotificacionesService } from './notificaciones.service';

@Controller('notificaciones')
export class NotificacionesController {
  constructor(private readonly notificacionesService: NotificacionesService) {}

  @Get()
  findAll() {
    return this.notificacionesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.notificacionesService.findOne(id);
  }

  @Post()
  create(@Body() notificacion: any) {
    return this.notificacionesService.create(notificacion);
  }

  @Put(':id')
  update(@Param('id') id: number, @Body() data: any) {
    return this.notificacionesService.update(id, data);
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.notificacionesService.remove(id);
  }
}
