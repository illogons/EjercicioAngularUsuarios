package com.example.usuarios.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.text.Normalizer;

@Entity
@Table(name = "usuarios")
@Getter
@Setter
@NoArgsConstructor
@JsonIgnoreProperties(ignoreUnknown = true)
public class Usuario {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @JsonProperty(value = "id", access = JsonProperty.Access.READ_ONLY) // el cliente no puede fijar el id
    private Long id;

    @NotBlank(message = "El nombre es obligatorio")
    @JsonProperty("first_name")
    @Column(name = "first_name", nullable = false)
    private String firstName;

    @NotBlank(message = "El apellido es obligatorio")
    @JsonProperty("last_name")
    @Column(name = "last_name", nullable = false)
    private String lastName;

    @NotBlank(message = "El email es obligatorio")
    @Email(message = "El email no tiene un formato válido")
    @Column(nullable = false)
    private String email;

    @NotBlank(message = "La imagen es obligatoria")
    @Pattern(regexp = "^https?://.+", message = "La imagen debe ser una URL (http/https)")
    @Size(max = 2000, message = "La URL de la imagen es demasiado larga")
    @Column(nullable = false, length = 2000)
    private String image;

    private String username;

    @PrePersist
    @PreUpdate
    private void completarUsername() {
        if (username == null || username.isBlank()) {
            username = limpiar(firstName) + "." + limpiar(lastName.split(" ")[0]);
        }
    }

    private static String limpiar(String texto) {
        return Normalizer.normalize(texto, Normalizer.Form.NFD)
                .replaceAll("\\p{M}", "")
                .toLowerCase();
    }

    public Usuario(String firstName, String lastName, String email, String image) {
        this.firstName = firstName;
        this.lastName = lastName;
        this.email = email;
        this.image = image;
    }

    @JsonProperty("_id")
    public String getIdTexto() {
        return id == null ? null : String.valueOf(id);
    }


}
