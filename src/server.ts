// Importa o Express e o tipo Application
import express, { Application } from "express"

// Importa as rotas de usuário
import userRoutes from "./routes/UserRoutes";

// Cria a aplicação Express
const app: Application = express();

// Define a porta do servidor
const PORT: number = 3000;

// Middleware que permite trabalhar com JSON
app.use(express.json())

// Informa que a aplicação usará as rotas criadas
app.use(userRoutes);

// Inicializa o servidor
app.listen(PORT, () => {
    console.log(` Servidor rodando em http://localhost:${PORT}`)
});
