package com.example.inventario;

import jakarta.persistence.*;

@Entity
public class Producto {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String codigo;

    @Column(nullable = false)
    private String nombre;

    private int Stock;

    public Long getId() {return id;}
    public String getCodigo() {return codigo;}
    public String getNombre() {return nombre;}
    public int getStock() {return Stock;}

    public void setId(Long id) {this.id = id;}
    public void setCodigo(String codigo) {this.codigo = codigo;}
    public void setNombre(String nombre) {this.nombre = nombre;}
    public void setStock(int stock) {Stock = stock;}
}