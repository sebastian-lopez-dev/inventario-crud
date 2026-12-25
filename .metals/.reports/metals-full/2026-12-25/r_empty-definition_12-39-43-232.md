error id: file:///C:/Users/USUARIO/Desktop/inventario_crud/backend/src/main/java/com/example/inventario/ProductoController.java:_empty_/PathVariable#
file:///C:/Users/USUARIO/Desktop/inventario_crud/backend/src/main/java/com/example/inventario/ProductoController.java
empty definition using pc, found symbol in pc: _empty_/PathVariable#
empty definition using semanticdb
empty definition using fallback
non-local guesses:

offset: 770
uri: file:///C:/Users/USUARIO/Desktop/inventario_crud/backend/src/main/java/com/example/inventario/ProductoController.java
text:
```scala
package com.example.inventario;

import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/productos")
public class ProductoController {

    private final ProductoService service;

    public ProductoController(ProductoService service) {
        this.service = service;
    }

    @GetMapping
    public List<Producto> listar() {
        return service.listar();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Producto crear(@RequestBody @Valid Producto producto) {
        return service.crear(producto);
    }

    @PutMapping("/{id}")
    public Producto actualizar(@PathVariabl@@e Long id, @RequestBody @Valid Producto producto) {
        return service.actualizar(id, producto);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void eliminar(@PathVariable Long id) {
        service.eliminar(id);
    }
}

```


#### Short summary: 

empty definition using pc, found symbol in pc: _empty_/PathVariable#