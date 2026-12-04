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
  // <Omit<Personaje, 'id'>> indica que el evento emitirá un objeto Personaje sin la propiedad 'id'
  @Output() public personajeAgregado: EventEmitter<Omit<Personaje, 'id'>> =
    new EventEmitter<Omit<Personaje, 'id'>>();

  onNewPersonaje(): void {

    // Comprobamos que el nombre no esté vacío
    if (this.nombre.trim().length === 0) {
      return;
    }

    // Creamos el nuevo personaje
    const nuevoPersonaje: Omit<Personaje, 'id'> = {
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
