import { verificarAutenticacao } from "./modules/auth.js";
import { logoutUi } from "./ui/auth.js";
import { popularCategorias, carregarLancamentos, datasLancamentos} from "./ui/lancamentosUi.js"

document.addEventListener("DOMContentLoaded", () => {
  if (!verificarAutenticacao()) return;
  logoutUi()
  popularCategorias();
  carregarLancamentos();
  datasLancamentos();
});