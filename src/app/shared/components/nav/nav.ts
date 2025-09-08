import { Component, signal } from '@angular/core';
import { RouterModule } from '@angular/router';
@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [RouterModule], 
  templateUrl: './nav.html',
  styleUrl: './nav.css'
})
export class Nav {
  protected readonly juegos = signal("Inicio");
  protected readonly explorar = signal("Explorar");
  protected readonly comunidad = signal("Comunidad");
  protected readonly soporte = signal("Soporte");
}
