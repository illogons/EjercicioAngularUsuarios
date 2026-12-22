import { paginadoi } from './../../interfaces/paginado-i-interfaces';
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, inject, signal } from '@angular/core';
import { UsuarioI } from '../../interfaces/usuario-i.interfaces';
import { ServicioUsuario } from '../../services/servicio-usuario';
import { UsuarioCard } from '../../components/usuario-card/usuario-card';
import { rxResource } from '@angular/core/rxjs-interop';

@Component({
  imports: [UsuarioCard],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
  changeDetection: ChangeDetectionStrategy.Eager,

})
export class Home {

  servicio = inject(ServicioUsuario);

  pagina = signal<number>(1)

  usuarios = rxResource({

    params: () =>  this.pagina(),

    stream: ({ params:pagina }) =>  this.servicio.getAllUsers(pagina),

})

  

  onEliminado(_id: string) {
    console.log('Borrado el usuario', _id)
    this.usuarios.reload()
}


    


}
