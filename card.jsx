function Card({ imatge, titol, text, boto1, link1, boto2, link2 }) {
  return (
    <div className="card">
      <img src={imatge} alt="img" />

      <h2>{titol}</h2>

      <p>{text}</p>

      <div>
        <a href={link1}>
          <button>{boto1}</button>
        </a>

        <a href={link2}>
          <button>{boto2}</button>
        </a>
      </div>
    </div>
  );
}

export default Card;