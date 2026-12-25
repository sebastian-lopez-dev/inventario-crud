error id: file:///C:/Users/USUARIO/Desktop/inventario_crud/backend/src/main/java/com/example/inventario/ProductoRepository.java:_empty_/JpaRepository#
file:///C:/Users/USUARIO/Desktop/inventario_crud/backend/src/main/java/com/example/inventario/ProductoRepository.java
empty definition using pc, found symbol in pc: _empty_/JpaRepository#
empty definition using semanticdb
empty definition using fallback
non-local guesses:

offset: 144
uri: file:///C:/Users/USUARIO/Desktop/inventario_crud/backend/src/main/java/com/example/inventario/ProductoRepository.java
text:
```scala
package com.example.inventario;

import org.springframework.data.jpa.repository.JpaRepository;

public interface ProductoRepository extends @@JpaRepository<Producto, Long> {
    boolean existsByCodigo(String codigo);
    boolean existsByCodigoAndIdNot(String codigo, Long id);
}
```


#### Short summary: 

empty definition using pc, found symbol in pc: _empty_/JpaRepository#