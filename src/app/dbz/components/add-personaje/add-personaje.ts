import { Component, EventEmitter, Output } from '@angular/core';
import { Personaje } from '../../interfaces/personaje.interface';

@Component({
  selector: 'app-add-personaje',
  standalone: false,
  templateUrl: './add-personaje.html'
})
export class AddPersonaje {

  public nombre: string = '';
  public fuerza: number = 0;

  // Evento para enviar el nuevo personaje a Main Page
  @Output() public personajeAgregado: EventEmitter<Personaje> =
    new EventEmitter<Personaje>();

  agregarPersonaje(): void {

    // Comprobamos que el nombre no esté vacío
    if (this.nombre.trim().length === 0) {
      return;
    }

    // Creamos el nuevo personaje
    const nuevoPersonaje: Personaje = {
      nombre: this.nombre,
      fuerza: this.fuerza
    };

    // Emitimos el nuevo personaje
    this.personajeAgregado.emit(nuevoPersonaje);

    // Limpiamos los campos del formulario
    this.nombre = '';
    this.fuerza = 0;
  }
}
