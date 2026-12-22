import { User } from './../user/user';
import { Component, computed, effect, inject, input, Service } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { UsuarioI } from '../../interfaces/usuario-i.interfaces';
import { ServicioUsuario } from '../../services/servicio-usuario';
import { rxResource } from '@angular/core/rxjs-interop';
import { first } from 'rxjs';
import Swal from 'sweetalert2';

@Component({
imports: [ReactiveFormsModule],
selector: 'app-user-form',
styleUrl: './user-form.css',
templateUrl: './user-form.html',
})
export class UserForm {

    UserForm : FormGroup

    usuarioService = inject(ServicioUsuario)
    activatedRoute = inject(ActivatedRoute);
    router = inject(Router)

    isNew = computed(() => !this._id())
    _id= input<string>()

    user = rxResource({
        params: () => this._id(),
        stream: ({ params: _id}) => this.usuarioService.getUserById(_id)
    })

    constructor() {
        this.UserForm = new FormGroup({
            _id: new FormControl(null, []),           
            first_name: new FormControl(null, [Validators.required,]),
            last_name: new FormControl(null, [Validators.required]),
            email: new FormControl(null, [Validators.required, Validators.email]),
            image: new FormControl(null, [Validators.required, Validators.pattern(/^https?:\/\/[^\s/$.?#].[^\s]*$/i)]),
        }, []);

        effect(() => {
            const s = this.user.value()
            if(s) {
                this.UserForm.patchValue(s)
            }
        })
    }
    
    getDataForm() {
    let user = this.UserForm.value as UsuarioI
    if (this.isNew()) {
        user.id = -1

        this.usuarioService.insertUser(user).subscribe({
            next: (response) => {
                console.log('Usuario insertado correctamente: ' + response._id)
                Swal.fire({ title: 'Usuario creado', icon: 'success' })
                this.router.navigate(['/home'])
            },
            error: (err) => {
                console.log(err.message)
                Swal.fire({ title: 'Error', text: 'No se ha podido crear', icon: 'error' })
            }
        })
    } else {
        this.usuarioService.updateUser(user).subscribe({
            next: (response) => {
                console.log('Usuario actualizado correctamente: ' + response._id)
                Swal.fire({ title: 'Usuario actualizado', icon: 'success' })
                this.router.navigate(['/home'])
            },
            error: (err) => {
                console.log(err.message)
                Swal.fire({ title: 'Error', text: 'No se ha podido actualizar', icon: 'error' })
            }
        })
    }
    }


    controlValidaciones(formControlname: string, validators: string): boolean| undefined{
        return this.UserForm.get(formControlname)?.hasError(validators) && this.UserForm.get(formControlname)?.touched;
    }

    

    
}
