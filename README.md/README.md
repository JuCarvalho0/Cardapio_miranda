 **Desenvolvedora: Julia Cravalho**juliacarvalhosilva2006@gmail.com
 
# Espetinho do Miranda - Cardápio Digital

Este é o sistema de cardápio digital completo para o **Espetinho do Miranda**. O projeto consiste em uma interface moderna para os clientes visualizarem os produtos e um painel administrativo para gerenciar o cardápio em tempo real.

## Tecnologias Utilizadas

**Frontend:**
* HTML5, CSS3 e JavaScript (Vanilla)
* Design Responsivo (Mobile-first)
* Font Awesome (Ícones)
* Google Fonts (Oswald e Playfair Display)

**Backend & Banco de Dados:**
* Node.js & Express
* MongoDB & Mongoose (Banco de dados na nuvem - MongoDB Atlas)
* JSON Web Token (JWT) para autenticação
* Bcryptjs (Criptografia de senhas)
* Cloudinary (Armazenamento de imagens dos produtos)

**Hospedagem:**
* Frontend: Vercel
* Backend: Render
* Banco de Dados: MongoDB Atlas

---

## ⚙️ Como rodar o projeto localmente

### 1. Pré-requisitos
Você vai precisar ter instalado na sua máquina:
* [Node.js](https://nodejs.org/) (versão 18 ou superior)
* [Git](https://git-scm.com/)
* Uma conta no [MongoDB Atlas](https://www.mongodb.com/atlas/database) (para o banco de dados)

### 2. Clonando o repositório
```bash
git clone https://github.com/seu-usuario/espetinho-miranda.git
# Conexão com o MongoDB Atlas
MONGO_URI=
replicaSet=

# Chave secreta para geração de Tokens de Login
JWT_SECRET=

# Credenciais do Cloudinary (para upload de imagens)
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

# Configurações do Administrador Inicial
ADMIN_EMAIL=
ADMIN_PASSWORD=

# URL do Frontend (para CORS)
FRONTEND_URL=*

# Porta do Servidor
PORT=4000


