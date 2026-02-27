# ▶️ Como Executar o Projeto

## ✅ Pré-requisitos

- .NET 8 SDK instalado
- Navegador web moderno (para o front-end)
- Git instalado (opcional, para clonagem)
- Editor de código (Visual Studio ou VS Code, recomendado)

---

## 📥 Clonando o Repositório (Opcional)

Se ainda não clonou o repositório:

```
git clone https://github.com/LeonardoaAlvesF/Spotify-Login.git
cd Spotify
```

---

## 🔍 Verificar Versão do .NET

Abra um terminal e execute:

```
dotnet --version
```

Deve retornar algo como: `8.0.x`. Se não, instale o .NET 8 SDK.

---

## 📦 Restaurar Dependências (Back-end)

Navegue até a pasta do back-end:

```
cd backend/Spotify
```

Restaure as dependências:

```
dotnet restore
```

---

## 🗄️ Criar Banco de Dados (Back-end)

Execute as migrações para criar o banco SQLite:

```
dotnet ef database update
```

O arquivo `spotify.db` será criado automaticamente na pasta do projeto.

---

## ▶️ Rodar o Back-end

Ainda na pasta `backend/Spotify`, execute:

```
dotnet run
```

A aplicação iniciará e exibirá a URL no terminal (geralmente `https://localhost:5001` ou similar).

---

## 🌐 Acessar a API (Back-end)

- **Swagger**: Abra no navegador: `https://localhost:xxxx/swagger` (substitua `xxxx` pela porta exibida no terminal).
- Use o Swagger para testar os endpoints da API.

---

## 🖥️ Executar o Front-end

1. Navegue até a pasta do front-end:
   ```
   cd ../../frontend
   ```
2. Abra o arquivo `Index.html` diretamente em um navegador web (clique duplo ou arraste para o navegador).
3. Para desenvolvimento local e evitar problemas de CORS ao integrar com a API, use uma extensão ou servidor simples:
   - No VS Code: Instale a extensão "Live Server" e clique com o botão direito em `Index.html` > "Open with Live Server".
   - Alternativa: Use um servidor HTTP simples via Python (se instalado): `python -m http.server 8000` e acesse `http://localhost:8000/Index.html`.

**Nota**: O front-end ainda não está totalmente integrado com a API. O login/cadastro é simulado no front-end por enquanto.

---

## 🧪 Testes

- **Back-end**: Use o Swagger para testar endpoints.
- **Front-end**: Teste a responsividade redimensionando a janela do navegador ou usando ferramentas de desenvolvedor (F12 > Device Toolbar).

Se encontrar erros, verifique os logs no terminal ou no console do navegador.