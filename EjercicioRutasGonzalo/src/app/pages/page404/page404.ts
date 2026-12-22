import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-page404',
  styleUrl: './page404.css',
  templateUrl: './page404.html',
})
export class Page404 {

  router = inject(Router); 

  Volverallistado(){

    this.router.navigate(["/home"])

  }

}
