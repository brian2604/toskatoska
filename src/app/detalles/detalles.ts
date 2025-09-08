import { Component } from '@angular/core';
import { Nav } from '../shared/components/nav/nav';
import { Footer } from '../shared/components/footer/footer';
import { Buscador } from '../shared/components/buscador/buscador';

@Component({
  selector: 'app-detalles',
  imports: [Nav, Buscador, Footer],
  templateUrl: './detalles.html',
  styleUrl: './detalles.css'
})
export class Detalles {

}
