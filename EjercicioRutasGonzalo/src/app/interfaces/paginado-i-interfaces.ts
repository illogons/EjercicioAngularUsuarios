import { UsuarioI } from "./usuario-i.interfaces"

export interface paginadoi{

    page: number
    per_page: number
    total: number
    total_pages: number
    results: UsuarioI[]
    
}