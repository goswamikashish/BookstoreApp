function Cards({ item }) {
  return (
    <div className="max-container"> 
      <div className="book-card">
        <img src={item.image} alt={item.name} />
        <div className="card-body">
          <h3>
            {item.name} <span className="pink-badge">{item.category}</span>
          </h3>
          <p>{item.title}</p>
          <div className="card-footer">
            <span className="price">${item.price}</span>
            <button className="buy-btn">Buy now</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cards;