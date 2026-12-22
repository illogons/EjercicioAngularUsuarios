package com.example.usuarios.dto;

import com.example.usuarios.model.Usuario;
import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.List;

public record PaginaUsuarios(
        int page,
        @JsonProperty("per_page") int perPage,
        long total,
        @JsonProperty("total_pages") int totalPages,
        List<Usuario> results) {
}
