using Spotify.Models;
using System.ComponentModel.DataAnnotations;
namespace Spotify.Models;
using System.Text.Json.Serialization;

public class Usuario
{
    [Key]
    public int IdUsuario { get; set; }

    public string Nome { get; set; }
    public string Email { get; set; }
    public string Senha { get; set; }
    [JsonIgnore]
    public ICollection<Playlist>? Playlists { get; set; }
    [JsonIgnore]
    public ICollection<Musica>? Musicas { get; set; }
}
