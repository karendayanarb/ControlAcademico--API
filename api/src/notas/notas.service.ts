import { Injectable } from '@nestjs/common';

@Injectable()
export class NotasService {
  private notas = [];

  findAll() {
    return this.notas;
  }

  findOne(id: number) {
    return this.notas.find(nota => nota.id === id);
  }

  create(nota: any) {
    this.notas.push(nota);
    return nota;
  }

  update(id: number, data: any) {
    const index = this.notas.findIndex(nota => nota.id === id);
    if (index > -1) {
      this.notas[index] = { ...this.notas[index], ...data };
      return this.notas[index];
    }
    return null;
  }

  remove(id: number) {
    this.notas = this.notas.filter(nota => nota.id !== id);
    return { deleted: true };
  }
}
