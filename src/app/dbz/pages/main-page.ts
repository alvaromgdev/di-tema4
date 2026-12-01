import { Component } from '@angular/core';
import { Personaje } from '../interfaces/personaje.interface';

@Component({
  selector: 'app-dbz-main-page',
  standalone: false,
  templateUrl: './main-page.html'
})
export class MainPageComponent {

  public personajes: Personaje[] = [
    { nombre: 'Goku', fuerza: 10000 },
    { nombre: 'Vegeta', fuerza: 9500 },
    { nombre: 'Yamsha', fuerza: 500 }
  ];

  /**
   * Elimina un personaje del listado
   * Recibe el índice del personaje que se quiere eliminar
   */
  eliminarPersonaje(indice: number): void {

    // Comprobamos que el índice sea válido
    if (indice < 0 || indice >= this.personajes.length) {
      return;
    }

    // Guardamos el personaje antes de eliminarlo
    const personajeEliminado: Personaje = this.personajes[indice];

    // Eliminamos el personaje del array
    this.personajes.splice(indice, 1);

    // Mostramos por consola el personaje eliminado
    console.log('Personaje eliminado:', personajeEliminado);

    // Creamos una nueva referencia del array para actualizar la vista
    this.personajes = [...this.personajes];
  }

  /**
   * Añade un nuevo personaje al listado
   */
  agregarPersonaje(personaje: Personaje): void {
    this.personajes = [...this.personajes, personaje];
  }
}
