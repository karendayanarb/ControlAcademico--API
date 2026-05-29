import { Injectable } from '@nestjs/common';

@Injectable()
export class DocentesService {
  private docentes = [];

  findAll() {
    return this.docentes;
  }

  findOne(id: number) {
    return this.docentes.find(doc => doc.id === id);
  }

  create(docente: any) {
    this.docentes.push(docente);
    return docente;
  }

  update(id: number, data: any) {
    const index = this.docentes.findIndex(doc => doc.id === id);
    if (index > -1) {
      this.docentes[index] = { ...this.docentes[index], ...data };
      return this.docentes[index];
    }
    return null;
  }

  remove(id: number) {
    this.docentes = this.docentes.filter(doc => doc.id !== id);
    return { deleted: true };
  }
}
