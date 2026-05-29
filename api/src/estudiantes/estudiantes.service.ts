import { Injectable } from '@nestjs/common';

@Injectable()
export class EstudiantesService {
  private estudiantes = [];

  findAll() {
    return this.estudiantes;
  }

  findOne(id: number) {
    return this.estudiantes.find(est => est.id === id);
  }

  create(estudiante: any) {
    this.estudiantes.push(estudiante);
    return estudiante;
  }

  update(id: number, data: any) {
    const index = this.estudiantes.findIndex(est => est.id === id);
    if (index > -1) {
      this.estudiantes[index] = { ...this.estudiantes[index], ...data };
      return this.estudiantes[index];
    }
    return null;
  }

  remove(id: number) {
    this.estudiantes = this.estudiantes.filter(est => est.id !== id);
    return { deleted: true };
  }
}
