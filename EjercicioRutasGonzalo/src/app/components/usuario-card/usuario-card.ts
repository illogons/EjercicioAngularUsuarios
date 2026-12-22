import { Component, inject, Input, output } from '@angular/core';
import { UsuarioI } from '../../interfaces/usuario-i.interfaces';
import { ServicioUsuario } from '../../services/servicio-usuario';
import { Router, RouterLink } from '@angular/router';
import Swal from 'sweetalert2'


@Component({
  imports: [],
  selector: 'app-usuario-card',
  styleUrl: './usuario-card.css',
  templateUrl: './usuario-card.html',
  
})
export class UsuarioCard {


  @Input() miUsuario !: UsuarioI
  private servicio = inject(ServicioUsuario)
  private router = inject(Router)

  eliminado = output<string>()


    eliminarUsuario(miUsuario: UsuarioI) {
      
      Swal.fire({
        title: `¿Borrar a ${miUsuario.first_name}?`,
        text: 'No podrás revertirlo',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Sí, borrar',
        cancelButtonText: 'Cancelar',
        reverseButtons: true

      }).then((result) => {

        if (result.isConfirmed) {
          this.servicio.deleteUser(miUsuario).subscribe({
            next: () => {
              Swal.fire({ title: 'Borrado', icon: 'success' });
              this.eliminado.emit(miUsuario._id);

            },
            error: () => {
              Swal.fire({ title: 'Error', text: 'No se ha podido borrar', icon: 'error' });
            }
          });
        }
      });

    }


    actualizarUsuario(miUsuario: UsuarioI) {

      this.router.navigate(['/updateuser', miUsuario._id])

    }
    
    verdetallesUsuario(miUsuario: UsuarioI) {

      this.router.navigate(['/usuario', miUsuario._id]);

    }

}
