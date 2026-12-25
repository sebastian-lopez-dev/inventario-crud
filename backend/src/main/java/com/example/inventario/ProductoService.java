package com.example.inventario;

import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

@Service
public class ProductoService {

    private final ProductoRepository repo;

    public ProductoService(ProductoRepository repo) {
        this.repo = repo;
    }

    public List<Producto> listar() {
        return repo.findAll();
    }

    public Producto crear(Producto producto) {
        if (repo.existsByCodigo(producto.getCodigo())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "El código ya existe");
        }
        producto.setId(null);
        return repo.save(producto);
    }

    public Producto actualizar (Long id, Producto datos){
        Producto producto = buscar(id);
        if (repo.existsByCodigoAndIdNot(datos.getCodigo(), id)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "El código ya existe");
        }
        producto.setCodigo(datos.getCodigo());
        producto.setNombre(datos.getNombre());
        producto.setStock(datos.getStock());
        return repo.save(producto); 
    }   

    public void eliminar(Long id) {
        repo.delete(buscar(id));
    }

    private Producto buscar(Long id) {
        return repo.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Producto no encontrado"));
    }
}