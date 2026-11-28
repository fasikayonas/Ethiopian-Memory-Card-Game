
function Card(props) {
  return (
    <div className="card" onClick={props.onClick}>
      <img src={props.image} alt={props.name} />
      <h3>{props.name}</h3>
    </div>
  );
}

export default Card;
