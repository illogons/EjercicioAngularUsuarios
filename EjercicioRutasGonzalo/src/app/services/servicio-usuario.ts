import { HttpClient } from '@angular/common/http';
import { UsuarioI } from './../interfaces/usuario-i.interfaces';
import { inject, Service, signal } from '@angular/core';
import { map, Observable } from 'rxjs';
import { paginadoi } from '../interfaces/paginado-i-interfaces';

@Service()
export class ServicioUsuario {
    
    private url : string = "http://localhost:8080/api/users"
    private httpClient = inject(HttpClient)

    getAllUsers(page: number = 1): Observable<paginadoi>{
        return this.httpClient.get<paginadoi>(this.url , {params: {page}})
    }

    getUserById(_id : String): Observable<UsuarioI>{
        return this.httpClient.get<UsuarioI>(this.url +'/'+ _id)
    }

    insertUser(usuario: Omit<UsuarioI, '_id'>) {
        console.log("usuario creado", usuario)
        return this.httpClient.post<UsuarioI>(this.url, usuario)
    }

    updateUser(user: UsuarioI){
        console.log("usuario actualizado", user)
        return this.httpClient.put<UsuarioI>(this.url + '/' + user._id, user)
    }

    deleteUser(user: UsuarioI){
        console.log("usuario eliminardo con el _id", user._id)
        return this.httpClient.delete<UsuarioI>(this.url + '/' +user._id)
    }



}
