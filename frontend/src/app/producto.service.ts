import {HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";

export interface Producto {
    id: number;
    codigo: string;
    nombre: string;
    stock: number;
}

@Injectable({
    providedIn: 'root'
})
export class ProductoService {
    private http = inject(HttpClient);
    private url = 'http://localhost:8080/api/productos';

    listar() {
        return this.http.get<Producto[]>(this.url);
    }

    crear(producto: Omit<Producto, 'id'>) {
        return this.http.post<Producto>(this.url, producto);
    }

    actualizar(id:number,producto: Omit<Producto, 'id'>) {
        return this.http.put<Producto>(`${this.url}/${id}`, producto);
    }

    eliminar(id:number) {
        return this.http.delete<void>(`${this.url}/${id}`);
    }
}
