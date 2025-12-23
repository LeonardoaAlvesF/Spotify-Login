using Microsoft.AspNetCore.Mvc.RazorPages;
using Spotify.Models;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text.Json.Serialization;

namespace Spotify.Models;

public class Playlist
{
    [Key]
    public int IdPlaylist { get; set; }

    public string PlaylistNome { get; set; }
    public DateTime DataCriacao { get; set; } = DateTime.Now;
    [JsonIgnore]
    public int? IdUsuario { get; set; }
    [JsonIgnore]
    public Usuario? Usuario { get; set; }
    [JsonIgnore]
    public ICollection<Musica>? Musicas { get; set; }
}
