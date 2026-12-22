import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { User } from './pages/user/user';
import { Page404 } from './pages/page404/page404';
import { UserForm } from './pages/user-form/user-form';

export const routes: Routes = [

    { path: '', redirectTo: 'home', pathMatch: 'full' },
    { path: 'home', component: Home },
    { path: 'usuario/:_id', component: User },
    { path: 'user-form', component: UserForm },
    {path:'updateuser/:_id', component: UserForm},
    { path: '**', component: Page404 }

    

];
    