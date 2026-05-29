import { Injectable } from '@nestjs/common';

@Injectable()
export class DisciplinarioService {
  private reportes = [];

  findAll() {
    return this.reportes;
  }

  findOne(id: number) {
    return this.reportes.find(rep => rep.id === id);
  }

  create(reporte: any) {
    this.reportes.push(reporte);
    return reporte;
  }

  update(id: number, data: any) {
    const index = this.reportes.findIndex(rep => rep.id === id);
    if (index > -1) {
      this.reportes[index] = { ...this.reportes[index], ...data };
      return this.reportes[index];
    }
    return null;
  }

  remove(id: number) {
    this.reportes = this.reportes.filter(rep => rep.id !== id);
    return { deleted: true };
  }
}
