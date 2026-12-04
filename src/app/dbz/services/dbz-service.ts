import { Injectable } from '@angular/core';
import { Personaje } from '../interfaces/personaje.interface';
import { v4 as uuid } from "uuid";

@Injectable({
  providedIn: 'root'
})

export class DbzService {
    public personajes: Personaje[] = [
    { id: uuid(), nombre: 'Goku', fuerza: 10000 },
    { id: uuid(), nombre: 'Vegeta', fuerza: 9500 },
    { id: uuid(), nombre: 'Yamsha', fuerza: 500 }
  ];

  /**
   * Elimina un personaje del listado
   * Recibe el ID del personaje que se quiere eliminar
   */
  onDeletePersonaje(id: string): void {

    // Buscamos el personaje por su identificador único
    const personajeEliminado: Personaje | undefined =
      this.personajes.find(personaje => personaje.id === id);

    // Comprobamos que el personaje existe antes de eliminarlo
    if (personajeEliminado === undefined) {
      return;
    }

    // Buscamos la posición del personaje en el array
    const indice: number =
      this.personajes.findIndex(personaje => personaje.id === id);

    // Eliminamos el personaje del listado
    this.personajes.splice(indice, 1);

    // Creamos una nueva referencia del array para actualizar la vista
    this.personajes = [...this.personajes];

    // Mostramos por consola el ID y el personaje eliminado
    console.log('ID eliminado:', id);
    console.log('Personaje eliminado:', personajeEliminado);

    // Mostramos los personajes que permanecen en el listado
    console.log('Personajes restantes:', this.personajes);
  }

  /**
   * Añade un nuevo personaje al listado
   */
  onNewPersonaje(personaje: Omit<Personaje, 'id'>): void {
    this.personajes = [...this.personajes, {...personaje , id: uuid()}];
  }
}
