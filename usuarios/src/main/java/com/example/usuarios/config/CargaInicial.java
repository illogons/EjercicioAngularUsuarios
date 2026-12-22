package com.example.usuarios.config;

import com.example.usuarios.model.Usuario;
import com.example.usuarios.repository.UsuarioRepository;
import java.text.Normalizer;
import java.util.ArrayList;
import java.util.List;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class CargaInicial {

    private static final String[][] PERSONAS = {
            {"Pepe", "Domingo Rodríguez"}, {"María", "Herrera Villanueva"}, {"Lucía", "Fernández Pérez"},
            {"Carlos", "Gómez Martín"}, {"Ana", "López Sánchez"}, {"Javier", "Ruiz Navarro"},
            {"Laura", "Díaz Romero"}, {"David", "Moreno Gil"}, {"Sara", "Alonso Castro"},
            {"Pablo", "Torres Ortega"}, {"Elena", "Ramos Vidal"}, {"Miguel", "Serrano Blanco"},
            {"Marta", "Molina Suárez"}, {"Sergio", "Delgado Prieto"}, {"Paula", "Iglesias Cano"},
            {"Álvaro", "Cortés Vega"}, {"Noelia", "Rey Lorenzo"}, {"Iván", "Pazos Louro"},
            {"Carmen", "Núñez Campos"}, {"Hugo", "Santos Crespo"}
    };

    @Bean
    CommandLineRunner cargarUsuarios(UsuarioRepository repositorio) {
        return args -> {
            if (repositorio.count() > 0) {
                return;
            }

            List<Usuario> usuarios = new ArrayList<>();
            for (String[] persona : PERSONAS) {
                String nombre = persona[0];
                String apellidos = persona[1];
                String email = limpiar(nombre) + "@example.com"; // sin tildes
                String imagen = "https://i.pravatar.cc/500?u=" + email;
                usuarios.add(new Usuario(nombre, apellidos, email, imagen));
            }
            repositorio.saveAll(usuarios);
        };
    }

    private static String limpiar(String texto) {
        return Normalizer.normalize(texto, Normalizer.Form.NFD)
                .replaceAll("\\p{M}", "")
                .toLowerCase();
    }
}
