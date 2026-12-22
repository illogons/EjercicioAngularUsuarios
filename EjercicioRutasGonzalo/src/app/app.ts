import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UsuarioCard } from './components/usuario-card/usuario-card';
import { Navbar } from './components/navbar/navbar';
import { Footer } from './components/footer/footer';
import { ServicioUsuario } from './services/servicio-usuario';

@Component({
  imports: [RouterOutlet, UsuarioCard, Navbar, Footer],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('EjercicioRutasGonzalo');

  servicio = inject(ServicioUsuario)

}
