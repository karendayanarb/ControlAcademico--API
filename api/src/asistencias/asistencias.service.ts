import { Injectable } from '@nestjs/common';

@Injectable()
export class AsistenciasService {
  private asistencias = [];

  findAll() {
    return this.asistencias;
  }

  findOne(id: number) {
    return this.asistencias.find(as => as.id === id);
  }

  create(asistencia: any) {
    this.asistencias.push(asistencia);
    return asistencia;
  }

  update(id: number, data: any) {
    const index = this.asistencias.findIndex(as => as.id === id);
    if (index > -1) {
      this.asistencias[index] = { ...this.asistencias[index], ...data };
      return this.asistencias[index];
    }
    return null;
  }

  remove(id: number) {
    this.asistencias = this.asistencias.filter(as => as.id !== id);
    return { deleted: true };
  }
}
