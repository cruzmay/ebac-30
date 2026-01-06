import { Link } from "react-router";
import styled from "styled-components";

const StyledLink = styled(Link)`
  text-decoration: none;
  color: inherit;
`;

const StyledArticle = styled.article`
  display: flex;
  flex-direction: column;
  max-width: 12.5rem;
  align-items: flex-start;
  justify-content: flex-start;
  cursor: pointer;
`;

const StyledImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 0.375rem;
`;

const AlbumTitle = styled.p`
  font-size: 0.875rem;
  font-weight: bold;
  margin-top: 0.5rem;
  margin-bottom: 0;
  color: white;
`;

const AlbumInfo = styled.p`
  font-size: 0.875rem;
  color: #9ca3af;
  margin: 0;
`;

export { StyledLink, StyledArticle, StyledImage, AlbumTitle, AlbumInfo };