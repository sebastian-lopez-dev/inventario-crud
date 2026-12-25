import { Component, inject, signal } from '@angular/core';
import { Producto, ProductoService } from './producto.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private servicio = inject(ProductoService);
  productos = signal<Producto[]>([]);

  constructor() {
    this.cargar();
  }

  cargar() {
    this.servicio.listar().subscribe((lista) => this.productos.set(lista));
  }
}