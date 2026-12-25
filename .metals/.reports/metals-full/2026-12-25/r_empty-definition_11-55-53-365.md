error id: file:///C:/Users/USUARIO/Desktop/inventario_crud/backend/src/main/java/com/example/inventario/Producto.java:_empty_/GeneratedValue#strategy#
file:///C:/Users/USUARIO/Desktop/inventario_crud/backend/src/main/java/com/example/inventario/Producto.java
empty definition using pc, found symbol in pc: _empty_/GeneratedValue#strategy#
empty definition using semanticdb
empty definition using fallback
non-local guesses:

offset: 165
uri: file:///C:/Users/USUARIO/Desktop/inventario_crud/backend/src/main/java/com/example/inventario/Producto.java
text:
```scala
package com.example.inventario;

import jakarta.persistence.*;

@Entity
@Table(name = "productos")
public class Producto {

    @Id
    @GeneratedValue(stra@@tegy = GenerationType.IDENTITY)
    private Long id;

    private String nombre;
    private String descripcion;
    private Double precio;
    private Integer stock;

    // Constructores
    public Producto() {}

    public Producto(String nombre, String descripcion, Double precio, Integer stock) {
        this.nombre = nombre;
        this.descripcion = descripcion;
        this.precio = precio;
        this.stock = stock;
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getNombre() {
        return nombre;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    public String getDescripcion() {
        return descripcion;
    }

    public void setDescripcion(String descripcion) {
        this.descripcion = descripcion;
    }

    public Double getPrecio() {
        return precio;
    }

    public void setPrecio(Double precio) {
        this.precio = precio;
    }

    public Integer getStock() {
        return stock;
=======

```


#### Short summary: 

empty definition using pc, found symbol in pc: _empty_/GeneratedValue#strategy#