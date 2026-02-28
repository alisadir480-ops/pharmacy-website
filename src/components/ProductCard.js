function ProductCard({ name, description }) {
  return (
    <div className="card">
      <h3>{name}</h3>
      <p>{description}</p>
      <button className="btn">Buy</button>
    </div>
  );
}

export default ProductCard;