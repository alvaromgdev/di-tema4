import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Personaje } from '../../interfaces/personaje.interface';

@Component({
  standalone: false,
  selector: 'app-lista',
  styleUrl: './lista.css',
  templateUrl: './lista.html',
})
export class Lista {

  // Recibe el listado de personajes desde Main Page
  @Input() public personajes: Personaje[] = [];

  // Evento que comunica a Main Page qué personaje se quiere eliminar
  @Output() public personajeEliminado: EventEmitter<string> =
    new EventEmitter<string>();

  /**
   * Emite el ID del personaje que se quiere eliminar
   */
  eliminarPersonaje(id: string): void {
    this.personajeEliminado.emit(id);
  }
}
