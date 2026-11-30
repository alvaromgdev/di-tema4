import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Personaje } from '../../interfaces/personaje.interface';

@Component({
  standalone: false,
  selector: 'app-lista',
  styleUrl: './lista.css',
  templateUrl: './lista.html',
})
export class Lista {

  // Recibe el listado de personajes desde Main Page.
  @Input() public personajes: Personaje[] = [];

  // Evento que comunica a Main Page qué personaje se quiere eliminar.
  @Output() public personajeEliminado: EventEmitter<number> =
    new EventEmitter<number>();

  /**
   * Emite el índice del personaje que se quiere eliminar.
   */
  eliminarPersonaje(indice: number): void {
    this.personajeEliminado.emit(indice);
  }

}
