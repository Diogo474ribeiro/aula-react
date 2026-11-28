import { useState } from "react";
import "./Home.css";
import { FilmeCard } from "../components/FilmeCard";

const GENERO_LABELS = {
  ACAO: "Ação",
  COMEDIA: "Comédia",
  DRAMA: "Drama",
  TERROR: "Terror",
  ROMANCE: "Romance",
  FICCAO_CIENTIFICA: "Ficção Científica",
  ANIMACAO: "Animação",
  DOCUMENTARIO: "Documentário",
  SUSPENSE: "Suspense",
  DORAMA: "Dorama",
  ESPORTE: "Esporte",
  CULT: "Cult",
  AVENTURA: "Aventura",
  MUSICAL: "Musical",
};

const filmes = [
  {
    id: 1,
    titulo: "Duna: Parte Dois",
    genero: "FICCAO_CIENTIFICA",
    duracaoMinutos: 166,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg",
    descricao: "Paul Atreides une-se aos Fremen em busca de vingança.",
  },
  {
    id: 2,
    titulo: "Divertida Mente 2",
    genero: "ANIMACAO",
    duracaoMinutos: 96,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/vpnVM9B6NMmQpWeZvzLvDESb2QY.jpg",
    descricao: "Riley entra na adolescência e novas emoções chegam.",
  },
  {
    id: 3,
    titulo: "Oppenheimer",
    genero: "DRAMA",
    duracaoMinutos: 180,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg",
    descricao: "A história do pai da bomba atômica.",
  },
  {
    id: 4,
    titulo: "Interestelar",
    genero: "FICCAO_CIENTIFICA",
    duracaoMinutos: 169,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    descricao:
      "Exploradores viajam através de um buraco de minhoca para salvar a humanidade.",
  },
  {
    id: 5,
    titulo: "Coringa",
    genero: "DRAMA",
    duracaoMinutos: 122,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
    descricao:
      "Isolado e intimidado pela sociedade, Arthur Fleck inicia uma lenta descida à loucura e se transforma no criminoso Coringa.",
  },
  {
    id: 6,
    titulo: "A Nova Onda do Imperador",
    genero: "ANIMACAO",
    duracaoMinutos: 78,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/iN4nsXWzASSjYUIHUkwSJQ6b2UW.jpg",
    descricao:
      "Transformado em lhama por sua ex-conselheira Yzma, o arrogante imperador Kuzco precisa da ajuda de um camponês bondoso para recuperar seu trono.",
  },
  {
    id: 7,
    titulo: "O Espetacular Homem-Aranha",
    genero: "ACAO",
    duracaoMinutos: 136,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/fSbqPbqXa7ePo8bcnZYN9AHv6zA.jpg",
    descricao:
      "Ao investigar o passado de seus pais, Peter Parker ganha habilidades extraordinárias e precisa enfrentar o perigoso Lagarto.",
  },
];

export const Home = () => {

  const [search, setSearch] = useState("");
  const [selectedGenre, setselectedGenre] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const featuredMovies = filmes.slice(0, 5);
  const featuredMovie = featuredMovies[activeIndex]

  const filteredFilmes = filmes.filter((filme) => {

    const matchesSearch = filme.titulo.toLowerCase().includes(search.toLowerCase()) || (filme.descricao && filme.descricao.toLowerCase().includes(search.toLocaleLowerCase()));

    const matchesGenre = selectedGenre === "" || filme.genero === selectedGenre;

    return matchesSearch && matchesGenre;
  });

  return (
    <div className="container">

      {featuredMovie && (
        <div className="featured-banner"
        key={featuredMovie.id}
        style={{backgroundImage: featuredMovie.urlPoster ? `url(${featuredMovie.urlPoster})`
      : 'none',}}
        >
          <div className="featured-content">
            <span className="badge badge-primary featured-badge">Em destaque</span>
            <h1 className="featured-title">{featuredMovie.titulo}</h1>
            <p className="featured-desc">
              {featuredMovie.descricao
              ? featuredMovie.descricao.substring(0, 180) + ".."
              : "Sem descrição disponivel."
              }
            </p>

            <div className="featureed-actions">
              <span className="featured-meta">
                <strong>Duração: </strong> {featuredMovie.duracaoMinutos} min
              </span>

              <span className="badge badge-success">
                {GENERO_LABELS[featuredMovie.genero] || featuredMovie.genero}
              </span>

              <a href={`/sessoes?filmeId=${featuredMovie.id}`} className="btn btn-primary featured-cta">Ver Sessões</a>
            </div>
            </div>

            {featuredMovies.length > 1 && (
              <div className="featured-dots">
                {featuredMovies.map((filme, index) => (
                  <button
                  key={filme.id}
                  type="button"
                  className={'featured-dot' + (index === activeIndex ? 'featured-dot--active' : '')}
                  aria-label={`Mostrar destaque ${filme.titulo}`}
                  onClick={() => setActiveIndex(index)}
                  >
                  </button>
                ))}
              </div>
            )}
        </div>
      )}



      <div className="page-header catalog-header">
        <h2 className="catalog-title">Nosso Catálogo</h2>

        <div className="catalog-filters">
          <div className="filter-search">
            <input type="text" 
            className="form-control"
            placeholder="Pesquisar filmes por titulo ou descrição..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="filter-genre">
            <select
             className="form-control"
             value={selectedGenre}
             onChange={(e) => setselectedGenre(e.target.value)}
            >
              <option value="">Todos os gêneros</option>
              {Object.entries(GENERO_LABELS).map(([value, label]) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>

            {(search !== "" || selectedGenre !== "") && (
              <button className="btn btn-secondary" onClick={() => {setSearch(""); setselectedGenre("");

              }}>
                Limpar
                </button>
            )}
          </div>

        </div>
      </div>

      {/* <div className="movie-grid">
        {filmes.map((filme) => (
          <FilmeCard
            key={filme.id}
            titulo={filme.titulo}
            genero={GENERO_LABELS[filme.genero] || filme.genero}
            duracaoMinutos={filme.duracaoMinutos}
            urlPoster={filme.urlPoster}
            descricao={filme.descricao}
          />
        ))}
      </div> */}

      <p>{filmes.length} {filmes.length === 1 ? "filme" : "filmes"} em cartaz</p>

      {filteredFilmes.length > 0 ? (
        <div className="movie-grid">
          {filteredFilmes.map((filme) => (
            <FilmeCard
              key={filme.id}
              titulo={filme.titulo}
              genero={GENERO_LABELS[filme.genero] || filme.genero}
              duracaoMinutos={filme.duracaoMinutos}
              urlPoster={filme.urlPoster}
              descricao={filme.descricao}
            />
          ))}
        </div>
      ) : (
        <div className="glass home-empty">
          <svg
            className="home-empty-icon"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z"
            />
          </svg>
          <h3 className="home-empty-title">Nenhum filme encontrado</h3>
          <p className="home-empty-text">
            Tente alterar os termos da busca ou selecionar outro gênero.
          </p>
        </div>
      )}
    </div>
  );
};
