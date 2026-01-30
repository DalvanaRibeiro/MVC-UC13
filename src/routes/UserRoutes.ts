// Importa o Router do Express
import { Router } from "express";

// Importa o Controller
import { UserController } from "../controllers/UserController";

// Cria o objeto de rotas
const router = Router();

// Instancia o controller
const controller = new UserController()

// Rota para listar usuários
router.get('/users', controller.listAllUsers);

// Rota para criar usuário
router.post('/users', controller.createUser)

// Rota para atualizar usuário pelo id
router.put('/users/:id', controller.updateUser)

// Rota para deletar usuário pelo id
router.delete('/users/:id', controller.deleteUser);

// Exporta as rotas
export default router
