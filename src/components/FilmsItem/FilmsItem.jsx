import PropTypes from "prop-types";
import styles from  "./FilmsItem.module.css";
export const FilmsItem = ({ film }) => (
  <>
    <li className={styles.item} style={{
      boxShadow: "2px 3px 3px 2px black",
padding: 20,
display: "flex",
flexDirection: " column",
gap: "10px",
borderRadius: "5%",
    }}>
      {film.title.length > 0 && <h2 className="item__title">{film.title}</h2>}
      <p>{film.year}</p>
      {film.description.length > 0 ? (
        <p>{film.description}</p>
      ) : (
        <p>No information available</p>
      )}
      <p>{film.rating}</p>
      <img src={film.poster} alt={film.title} className={styles.item__poster} />
      <p>{film.genre}</p>
    </li>
  </>
);

FilmsItem.PropTypes = {
  film: PropTypes.shape({
    title: PropTypes.string.isRequired,
    year: PropTypes.number,
    description: PropTypes.string,
    rating: PropTypes.number,
    poster: PropTypes.string,
    genre: PropTypes.array,
  }),
};
