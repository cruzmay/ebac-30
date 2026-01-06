
import type { ArtistAlbumItem } from "../../interfaces/Album";
import { AlbumInfo, AlbumTitle, StyledArticle, StyledImage, StyledLink } from "./styles";


export default function Album({ album }: { album: ArtistAlbumItem }): React.ReactNode {
    return (
        <StyledLink to={`/album/${album.idAlbum}`}>
                <StyledArticle key={album.idAlbum}>
                    <StyledImage src={album.strAlbumThumb || ""} alt={album.strAlbum || ""} />
                    <AlbumTitle>{album.strAlbum}</AlbumTitle>
                    <AlbumInfo>{[album.strGenre, album.intYearReleased].filter(item => item && item.length > 0).join(" - ")}</AlbumInfo>
                </StyledArticle>
        </StyledLink>
    )
}