import { Component, signal } from '@angular/core';
import { Nav } from '../shared/components/nav/nav';
import { Footer } from '../shared/components/footer/footer';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-soporte',
  imports: [Nav, Footer, RouterModule],
  templateUrl: './soporte.html',
  styleUrl:  './soporte.css'
})

export class Soporte {
  protected readonly enviar = signal("Enviar");
}



