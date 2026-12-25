package com.example.inventario;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;

@Entity
public class Producto {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "El codigo es obligatorio")
    @Column(nullable = false, unique = true)
    private String codigo;

    @NotBlank(message = "El nombre es obligatorio")
    @Column(nullable = false)
    private String nombre;

    @Min(value = 0, message = "El stock no puede ser negativo")
    private int stock;

    public Long getId() {return id;}
    public String getCodigo() {return codigo;}
    public String getNombre() {return nombre;}
    public int getStock() {return stock;}

    public void setId(Long id) {this.id = id;}
    public void setCodigo(String codigo) {this.codigo = codigo;}
    public void setNombre(String nombre) {this.nombre = nombre;}
    public void setStock(int stock) {this.stock = stock;}
}