import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-buscador',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './buscador.html',
  styleUrls: ['./buscador.css']
})
export class Buscador { // <- Solo Buscador
  texto: string = '';

  @Output() alBuscar = new EventEmitter<string>();

  onInput() {
    this.alBuscar.emit(this.texto);
  }
}
