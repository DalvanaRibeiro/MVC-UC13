// Importa os tipos Request e Response do Express
import { Request, Response } from "express"

// Importa o Model User e o "banco de dados" (array)
import { User, usuarios } from "../models/User"

// Controller responsável pelas regras de negócio
export class UserController {

    // Método para criar um usuário
    createUser(req: Request, res: Response): Response {

        // Desestrutura os dados vindos no corpo da requisição
        const { id, nome, email } = req.body;

        // Validação simples dos dados
        if (!id || !nome || !email) {
            return res.status(400).json({
                mensagem: "Id, nome, email precisam ser informados!"
            });
        }

        // Cria um novo usuário usando o Model
        const usuario = new User(id, nome, email);

        // Adiciona o usuário no array (simula INSERT no banco)
        usuarios.push(usuario);

        // Retorna resposta de sucesso
        return res.status(201).json({
            mensagem: "Usuário criado com sucesso!",
            usuario: usuario
        });
    }

    // Método para listar todos os usuários
    listAllUsers(req: Request, res: Response): Response {

        // Retorna o array de usuários
        return res.status(200).json({
            users: usuarios
        });
    }

    // Método para atualizar um usuário
    updateUser(req: Request, res: Response): Response {

        // Obtém o id da URL e converte para number
        const id: number = Number(req.params.id);

        // Dados que serão atualizados
        const { nome, email } = req.body;

        // Validação dos campos obrigatórios
        if (!nome || !email) {
            return res.status(400).json({
                mensagem: "Nome e e-mail são obrigatórios!"
            });
        }

        // Procura o usuário pelo id
        let usuario = usuarios.find(user => user.id === id);

        // Se não encontrar, retorna erro
        if (!usuario) {
            return res.status(404).json({
                mensagem: "Usuário não encontrado!"
            });
        }

        // Atualiza os dados
        usuario.nome = nome;
        usuario.email = email;

        // Retorna usuário atualizado
        return res.status(200).json({
            mensagem: "Usuário atualizado com sucesso!",
            usuario_atualizado: usuario
        });
    }

    // Método para deletar um usuário
    deleteUser(req: Request, res: Response): Response {

        // Obtém o id da URL
        const id: number = Number(req.params.id);

        // Procura o índice do usuário no array
        let index = usuarios.findIndex(user => user.id === id);

        // Se não encontrar o índice
        if (index === -1) {
            return res.status(404).json({
                mensagem: "Usuário não encontrado"
            });
        }

        // Remove o usuário do array
        usuarios.splice(index, 1);

        // Retorna sucesso sem conteúdo
        return res.status(204).send();
    }
}
