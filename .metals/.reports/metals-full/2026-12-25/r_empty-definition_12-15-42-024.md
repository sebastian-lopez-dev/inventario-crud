error id: file:///C:/Users/USUARIO/Desktop/inventario_crud/backend/src/main/java/com/example/inventario/ProductoController.java:_empty_/RestController#
file:///C:/Users/USUARIO/Desktop/inventario_crud/backend/src/main/java/com/example/inventario/ProductoController.java
empty definition using pc, found symbol in pc: _empty_/RestController#
empty definition using semanticdb
empty definition using fallback
non-local guesses:

offset: 171
uri: file:///C:/Users/USUARIO/Desktop/inventario_crud/backend/src/main/java/com/example/inventario/ProductoController.java
text:
```scala
package com.example.inventario;

import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestControlle@@r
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
    public Producto crear(@RequestBody Producto producto) {
        return service.crear(producto);
    }
}

```


#### Short summary: 

empty definition using pc, found symbol in pc: _empty_/RestController#