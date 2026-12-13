import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { BarraNavComponent } from '../../compartido/barra-nav/barra-nav.component';
import { PiePaginaComponent } from '../../compartido/pie-pagina/pie-pagina.component';
import { ChatbotWhatsappComponent } from '../../compartido/chatbot-whatsapp/chatbot-whatsapp.component';

interface Servicio {
  icono: string;
  claveTitulo: string;
  claveDescripcion: string;
}

@Component({
  selector: 'anturi-inicio',
  standalone: true,
  imports: [
    CommonModule,
    TranslateModule,
    BarraNavComponent,
    PiePaginaComponent,
    ChatbotWhatsappComponent,
  ],
  templateUrl: './inicio.component.html',
  styleUrls: ['./inicio.component.css'],
})
export class InicioComponent {
  // Horario del día de hoy en la ficha de la oficina: domingo cerrado,
  // sábado solo en la mañana, entre semana jornada partida.
  readonly claveHorarioHoy = ((dia: number) =>
    dia === 0 ? 'domingo' : dia === 6 ? 'sabado' : 'semana')(new Date().getDay());

  readonly servicios: Servicio[] = [
    {
      icono: 'salud',
      claveTitulo: 'servicios.eps.titulo',
      claveDescripcion: 'servicios.eps.descripcion',
    },
    {
      icono: 'pension',
      claveTitulo: 'servicios.pension.titulo',
      claveDescripcion: 'servicios.pension.descripcion',
    },
    {
      icono: 'arl',
      claveTitulo: 'servicios.arl.titulo',
      claveDescripcion: 'servicios.arl.descripcion',
    },
    {
      icono: 'caja',
      claveTitulo: 'servicios.cajaCompensacion.titulo',
      claveDescripcion: 'servicios.cajaCompensacion.descripcion',
    },
    {
      icono: 'asesoria',
      claveTitulo: 'servicios.asesorias.titulo',
      claveDescripcion: 'servicios.asesorias.descripcion',
    },
    {
      icono: 'tramites',
      claveTitulo: 'servicios.tramites.titulo',
      claveDescripcion: 'servicios.tramites.descripcion',
    },
  ];

  irASeccion(id: string): void {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }

  // Enlace real (<a href>), no window.open: en el navegador de la app de
  // Google un window.open se puede bloquear y el botón "no hace nada".
  readonly enlaceWhatsApp = `https://wa.me/573162852138?text=${encodeURIComponent(
    'Hola, quisiera más información sobre sus servicios de seguridad social.'
  )}`;

  // Cada servicio abre WhatsApp con la pregunta ya escrita.
  enlaceServicio(nombreServicio: string): string {
    return `https://wa.me/573162852138?text=${encodeURIComponent(
      `Hola, quisiera información sobre: ${nombreServicio}.`
    )}`;
  }
}
