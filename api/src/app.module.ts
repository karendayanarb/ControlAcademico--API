import { Module } from '@nestjs/common';
import { EstudiantesModule } from './estudiantes/estudiantes.module';
import { DocentesModule } from './docentes/docentes.module';
import { AsistenciasModule } from './asistencias/asistencias.module';
import { NotasModule } from './notas/notas.module';
import { DisciplinarioModule } from './disciplinario/disciplinario.module';
import { NotificacionesModule } from './notificaciones/notificaciones.module';

@Module({
  imports: [
    EstudiantesModule,
    DocentesModule,
    AsistenciasModule,
    NotasModule,
    DisciplinarioModule,
    NotificacionesModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
