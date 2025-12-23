# 🎵 Spotify API (Projeto Acadêmico)

Projeto acadêmico desenvolvido em **ASP.NET Core Web API**, utilizando **Entity Framework Core** e **SQLite**, com o objetivo de simular funcionalidades básicas de um sistema inspirado no Spotify.

O projeto foi desenvolvido com foco em **aprendizado**, **organização de código**, **boas práticas** e **integração futura com um front-end**.

---

## 🚀 Tecnologias Utilizadas

- .NET 8 (SDK 8.0)
- ASP.NET Core Web API
- Entity Framework Core
- SQLite
- Swagger (OpenAPI)
- Git / GitHub

---

## 📂 Estrutura do Projeto

Spotify
├── Controllers
│ ├── UsuariosController.cs
│ ├── PlaylistsController.cs
│ └── MusicasController.cs
├── Data
│ └── SpotifyDbContext.cs
├── Models
│ ├── Usuario.cs
│ ├── Playlist.cs
│ └── Musica.cs
├── Migrations
├── Program.cs
├── spotify.db
└── README.md

---

## 🧠 Funcionalidades Implementadas

### 👤 Usuários
- Criar usuário
- Listar usuários
- Buscar usuário por ID
- Atualizar usuário
- Remover usuário

### 📂 Playlists
- Criar playlist
- Listar playlists
- Buscar playlist por ID
- Atualizar playlist
- Remover playlist

### 🎵 Músicas
- Criar música
- Listar músicas
- Buscar música por ID
- Atualizar música
- Remover música

---

## 🔗 Relacionamentos

- Um **Usuário** pode ter várias **Playlists**
- Um **Usuário** pode adicionar várias **Músicas**
- Uma **Playlist** pode conter várias **Músicas**

Os relacionamentos são gerenciados pelo **Entity Framework Core**.

---

## 🧪 Testes da API

A API pode ser testada através do **Swagger**, disponível ao rodar o projeto:

https://localhost:xxxx/swagger

---

## 🛠️ Status do Projeto

🚧 Em desenvolvimento

### Próximos passos:
- Desenvolvimento do front-end
- Integração do front-end com a API
- Autenticação de usuários
- Melhorias na validação de dados

---

## 📌 Observações

Este projeto tem fins **educacionais**, sendo utilizado para aprendizado de:
- APIs REST
- Entity Framework Core
- Organização de projetos em camadas
- Integração entre back-end e front-end

---
