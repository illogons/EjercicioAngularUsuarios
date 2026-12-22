import { Component, effect, inject, input, output } from '@angular/core';
import { ServicioUsuario } from '../../services/servicio-usuario';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { UsuarioI } from '../../interfaces/usuario-i.interfaces';
import { rxResource } from '@angular/core/rxjs-interop';
import Swal from 'sweetalert2';

@Component({
  imports: [],
  selector: 'app-user',
  styleUrl: './user.css',
  templateUrl: './user.html',
})
export class User {

  private servicio = inject(ServicioUsuario)
  private router = inject(Router);

  _id= input<string>()

    usuario = rxResource({
        params: () => this._id(),
        stream: ({ params: _id}) => this.servicio.getUserById(_id)
    })

    constructor() {
      effect(() => console.log('_id:', this._id(), 'estado:', this.usuario.status(), 'valor:', this.usuario.value()))
    }


  volverallistado(){
    this.router.navigate(['/home'])
  }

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
            this.router.navigate(['/home']);
          },
          error: () => {
            Swal.fire({ title: 'Error', text: 'No se ha podido borrar', icon: 'error' });
          }
        });
      }
    });
  }

  editarUsuario(miUsuario: UsuarioI) {

    this.router.navigate(['/updateuser', miUsuario._id])

  }
}
