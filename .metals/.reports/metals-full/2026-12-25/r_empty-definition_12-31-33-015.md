error id: file:///C:/Users/USUARIO/Desktop/inventario_crud/backend/src/main/java/com/example/inventario/Producto.java:com/example/inventario/Producto#getCodigo().
file:///C:/Users/USUARIO/Desktop/inventario_crud/backend/src/main/java/com/example/inventario/Producto.java
empty definition using pc, found symbol in pc: 
found definition using semanticdb; symbol com/example/inventario/Producto#getCodigo().
empty definition using fallback
non-local guesses:

offset: 504
uri: file:///C:/Users/USUARIO/Desktop/inventario_crud/backend/src/main/java/com/example/inventario/Producto.java
text:
```scala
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

    @Min(value = 0, message@@ = "El stock no puede ser negativo")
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
```


#### Short summary: 

empty definition using pc, found symbol in pc: 