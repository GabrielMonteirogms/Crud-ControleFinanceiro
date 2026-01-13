import { verificarAutenticacao } from "./modules/auth.js";
import { logoutUi } from "./ui/auth.js";
import { carregarCategorias } from "./ui/categorias.js";    

document.addEventListener('DOMContentLoaded', () => {
    if (!verificarAutenticacao()) {return}
    carregarCategorias()
    logoutUi()
    
})