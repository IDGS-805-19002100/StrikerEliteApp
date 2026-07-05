import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cabecera',
  standalone: true,
  imports: [RouterLink], // Importante agregar esto
  templateUrl: './cabecera.html',
  styleUrl: './cabecera.css',

})
export class Cabecera {

  irAContacto(event: Event) {
    event.preventDefault(); // Evita que la página recargue o cambie de ruta
    const footer = document.getElementById('contacto');
    if (footer) {
      footer.scrollIntoView({ behavior: 'smooth' }); // Desplazamiento suave
    }
  }
}
