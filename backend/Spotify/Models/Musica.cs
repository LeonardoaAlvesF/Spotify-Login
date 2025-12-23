using Spotify.Models;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text.Json.Serialization;
namespace Spotify.Models;

public class Musica
{
    [Key]
    public int IdMusica { get; set; }

    public string MusicaNome { get; set; }
    public string Artista { get; set; }
    public string Album { get; set; }
    public string CapaUrl { get; set; }
    [JsonIgnore]
    public int? IdPlaylist { get; set; }
    [JsonIgnore]
    public Playlist? Playlist { get; set; }
    [JsonIgnore]
    public int? IdUsuario { get; set; }
    [JsonIgnore]
    public Usuario? Usuario { get; set; }
}
