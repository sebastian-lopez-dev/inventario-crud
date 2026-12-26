import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Producto, ProductoService } from './producto.service';

@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private servicio = inject(ProductoService);
  productos = signal<Producto[]>([]);
  error = signal('');

  editandoId = signal<number | null>(null);

  form = new FormGroup({
    codigo: new FormControl('', { nonNullable: true, validators: Validators.required }),
    nombre: new FormControl('', { nonNullable: true, validators: Validators.required }),
    stock: new FormControl(0, { nonNullable: true, validators: [Validators.required, Validators.min(0)] }),
  });

  constructor() {
    this.cargar();
  }

  cargar() {
    this.servicio.listar().subscribe((lista) => this.productos.set(lista));
  }

  guardar() {
    const datos = this.form.getRawValue();
    const id = this.editandoId();
    const pedido = id === null
      ? this.servicio.crear(datos)
      : this.servicio.actualizar(id, datos);

    pedido.subscribe({
      next: () => {
        this.limpiar();
        this.cargar();
      },
      error: (e) => {
        this.error.set(e.status === 409 ? 'Ese código ya existe' : 'No se pudo guardar');
      },
    });
  }

  editar(p: Producto) {
    this.editandoId.set(p.id);
    this.form.setValue({ codigo: p.codigo, nombre: p.nombre, stock: p.stock });
    this.error.set('');
  }

  eliminar(p: Producto) {
    if (!confirm(`¿Eliminar ${p.nombre}?`)) return;
    this.servicio.eliminar(p.id).subscribe({
      next: () => {
        this.limpiar();
        this.cargar();
      },
      error: () => this.error.set('No se pudo eliminar'),
    });
  }

  limpiar() {
    this.editandoId.set(null);
    this.form.reset();
    this.error.set('');
  }
}