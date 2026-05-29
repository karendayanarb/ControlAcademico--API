import { Injectable } from '@nestjs/common';

@Injectable()
export class NotificacionesService {
  private notificaciones = [];

  findAll() {
    return this.notificaciones;
  }

  findOne(id: number) {
    return this.notificaciones.find(notif => notif.id === id);
  }

  create(notificacion: any) {
    this.notificaciones.push(notificacion);
    return notificacion;
  }

  update(id: number, data: any) {
    const index = this.notificaciones.findIndex(notif => notif.id === id);
    if (index > -1) {
      this.notificaciones[index] = { ...this.notificaciones[index], ...data };
      return this.notificaciones[index];
    }
    return null;
  }

  remove(id: number) {
    this.notificaciones = this.notificaciones.filter(notif => notif.id !== id);
    return { deleted: true };
  }
}
