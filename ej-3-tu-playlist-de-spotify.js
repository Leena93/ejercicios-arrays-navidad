const playlist = [
  { title: 'Perreo en el cercanías', artist: 'Rodofasio', durationSeconds: 185, isExplicit: true },
  { title: 'Lunes otra vez', artist: 'La Ruperta', durationSeconds: 210, isExplicit: false },
  { title: 'Paella a las 3', artist: 'Rodofasio', durationSeconds: 162, isExplicit: false },
  { title: 'Modo avión', artist: 'Xindasvinto', durationSeconds: 243, isExplicit: true },
];

//1 map = mapea una acción a todos los elementos de la lista, 
// devuelve una lista con los resultados de ejecutar funcion a cada uno de los elementos de la lista original
function getTracklist(playlist) {
    const titleArtistPlaylist = playlist.map (function(song) {
        return song.title +" . "+ song.artist;
    });
    return titleArtistPlaylist;
}
console.log(getTracklist(playlist));

//2
