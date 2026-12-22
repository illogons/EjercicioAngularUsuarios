package com.example.usuarios.controller;

import com.example.usuarios.dto.PaginaUsuarios;
import com.example.usuarios.model.Usuario;
import com.example.usuarios.repository.UsuarioRepository;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/users")
public class UsuarioController {

    private final UsuarioRepository repositorio;

    public UsuarioController(UsuarioRepository repositorio) {
        this.repositorio = repositorio;
    }

    @GetMapping
    public PaginaUsuarios listar(@RequestParam(defaultValue = "1") int page,
                                 @RequestParam(name = "per_page", defaultValue = "8") int perPage) {
        int pagina = Math.max(page, 1);
        int porPagina = Math.min(Math.max(perPage, 1), 100);

        Page<Usuario> resultado = repositorio.findAll(PageRequest.of(pagina - 1, porPagina, Sort.by(Sort.Direction.DESC, "id")));

        return new PaginaUsuarios(pagina, porPagina, resultado.getTotalElements(),
                resultado.getTotalPages(), resultado.getContent());
    }

    @GetMapping("/{id}")
    public Usuario obtener(@PathVariable Long id) {
        return buscar(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Usuario crear(@Valid @RequestBody Usuario datos) {
        return repositorio.save(datos);
    }

    @PutMapping("/{id}")
    public Usuario actualizar(@PathVariable Long id, @Valid @RequestBody Usuario datos) {
        Usuario usuario = buscar(id);
        usuario.setFirstName(datos.getFirstName());
        usuario.setLastName(datos.getLastName());
        usuario.setEmail(datos.getEmail());
        usuario.setImage(datos.getImage());
        usuario.setUsername(datos.getUsername()); // si llega vacío, se regenera con el nombre nuevo
        return repositorio.save(usuario);
    }

    @DeleteMapping("/{id}")
    public Usuario borrar(@PathVariable Long id) {
        Usuario usuario = buscar(id);
        repositorio.delete(usuario);
        return usuario;
    }

    private Usuario buscar(Long id) {
        return repositorio.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "No existe el usuario " + id));
    }
}
