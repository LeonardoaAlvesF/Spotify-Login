using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Spotify.Data;
using Spotify.DTOs;

namespace Spotify.Controllers
{
    [ApiController]
    [Route("api/auth")]
    public class AuthController : ControllerBase
    {
        private readonly SpotifyDbContext _context;

        public AuthController(SpotifyDbContext context)
        {
            _context = context;
        }

        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] LoginDto login)
        {
            // Procura o usuário pelo email
            var usuario = await _context.Usuarios
                .FirstOrDefaultAsync(u => u.Email == login.Email);

            // Verifica se existe e se a senha bate
            if (usuario == null || usuario.Senha != login.Senha)
            {
                return Unauthorized("Email ou senha inválidos");
            }

            // Retorna dados básicos do usuário
            return Ok(new
            {
                usuario.IdUsuario,
                usuario.Nome,
                usuario.Email
            });
        }
    }
}
