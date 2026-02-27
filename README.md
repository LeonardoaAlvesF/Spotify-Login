# 🎵 Spotify API (Projeto Acadêmico)

Projeto acadêmico desenvolvido em **ASP.NET Core Web API**, utilizando **Entity Framework Core** e **SQLite**, com o objetivo de simular funcionalidades básicas de um sistema inspirado no Spotify. O projeto inclui um front-end responsivo em HTML, CSS e JavaScript para login e cadastro de usuários.

O projeto foi desenvolvido com foco em **aprendizado**, **organização de código**, **boas práticas**, **responsividade** e **integração entre back-end e front-end**.

---

## 🚀 Tecnologias Utilizadas

### Back-end
- .NET 8 (SDK 8.0)
- ASP.NET Core Web API
- Entity Framework Core
- SQLite
- Swagger (OpenAPI)
- Git / GitHub

### Front-end
- HTML5
- CSS3 (com SCSS-like syntax para responsividade)
- JavaScript (ES6+)
- Fontes: Open Sans (Google Fonts)
- Responsividade para telas de alta resolução (ex.: 1600x900 e 1920x1080)

---

## 📂 Estrutura do Projeto

```
Spotify
├── backend/
│   ├── Controllers
│   │   ├── AuthController.cs
│   │   ├── UsuariosController.cs
│   │   ├── PlaylistsController.cs
│   │   └── MusicasController.cs
│   ├── Data
│   │   └── SpotifyDbContext.cs
│   ├── DTOs
│   │   └── LoginDto.cs
│   ├── Models
│   │   ├── Usuario.cs
│   │   ├── Playlist.cs
│   │   └── Musica.cs
│   ├── Migrations
│   │   ├── 20251223174819_InitialMigration.cs
│   │   └── SpotifyDbContextModelSnapshot.cs
│   ├── Program.cs
│   ├── appsettings.json
│   ├── Spotify.csproj
│   └── Spotify.sln
├── frontend/
│   ├── Index.html (Página principal com login e modal de cadastro)
│   ├── style.css (Estilos responsivos e tema escuro inspirado no Spotify)
│   ├── app.js (Lógica de JavaScript para login, cadastro e navegação)
│   ├── home.html (Página de destino após login/cadastro)
│   ├── BancoDeCores.md (Documentação de cores do projeto)
│   └── img/ (Imagens, como ícone do Spotify)
├── README.md
└── RUN.md (Instruções adicionais para execução)
```

---

## 🛠️ Como Executar

Para instruções detalhadas de como executar o projeto (back-end e front-end), consulte o arquivo [RUN.md](RUN.md).

---

## 🧠 Funcionalidades Implementadas

### 👤 Usuários (Back-end)
- Criar usuário
- Listar usuários
- Buscar usuário por ID
- Atualizar usuário
- Remover usuário

### 📂 Playlists (Back-end)
- Criar playlist
- Listar playlists
- Buscar playlist por ID
- Atualizar playlist
- Remover playlist

### 🎵 Músicas (Back-end)
- Criar música
- Listar músicas
- Buscar música por ID
- Atualizar música
- Remover música

### 🔐 Autenticação e Cadastro (Front-end)
- Interface de login com validação de email e senha
- Modal de cadastro com campos para nome, email e senha
- Navegação para página inicial após login/cadastro bem-sucedido
- Responsividade automática para telas grandes (ex.: 1600x900 e 1920x1080), com ajustes em layout, tamanhos de fonte e elementos visuais
- Tema escuro inspirado no Spotify (#121212, #1DB954 para destaques)
- Validação básica no front-end (campos obrigatórios)

---

## 🔗 Relacionamentos (Back-end)

- Um **Usuário** pode ter várias **Playlists**
- Um **Usuário** pode adicionar várias **Músicas**
- Uma **Playlist** pode conter várias **Músicas**

Os relacionamentos são gerenciados pelo **Entity Framework Core**.

---

## 🛠️ Status do Projeto

🚧 Em desenvolvimento

### Funcionalidades Concluídas:
- Configuração inicial do back-end (API REST, EF Core, SQLite, migrations, Swagger)
- Implementação inicial do front-end (login, cadastro, responsividade)

### Próximos passos:
- Integração completa do front-end com a API (autenticação real via AuthController)
- Desenvolvimento de páginas adicionais (home, playlists, músicas)
- Melhorias na validação de dados e segurança (ex.: hashing de senhas)
- Adição de funcionalidades avançadas (reprodução de músicas, busca)
- Testes automatizados (unitários e de integração)
- Implementação da pagina principal/biblioteca e de suas funções.

---

## 📌 Observações

Este projeto tem fins **educacionais**, sendo utilizado para aprendizado de:
- APIs REST e integração back-end/front-end
- Entity Framework Core e bancos de dados relacionais
- Desenvolvimento responsivo com CSS e JavaScript
- Organização de projetos em camadas (MVC-like no back-end)
- Boas práticas de UI/UX inspiradas em plataformas como Spotify

Contribuições e sugestões são bem-vindas! Sinta-se à vontade para abrir issues ou pull requests.

---
