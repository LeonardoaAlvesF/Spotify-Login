# ▶️ Como Rodar o Projeto Localmente

## ✅ Pré-requisitos

- .NET SDK 8 instalado
- Git instalado
- Editor de código (Visual Studio ou VS Code)

---

## 📥 Clonando o repositório

``
git clone https://github.com/seu-usuario/spotify.git
cd spotify/Spotify
🔍 Verificar versão do .NET

dotnet --version
Deve retornar algo como:
8.0.x
📦 Restaurar dependências

dotnet restore
🗄️ Criar banco de dados (se necessário)

dotnet ef database update
O banco SQLite será criado automaticamente (spotify.db).

▶️ Rodar a aplicação

dotnet run
🌐 Acessar a API
Swagger:

https://localhost:xxxx/swagger
A porta exata será exibida no terminal ao rodar o projeto.