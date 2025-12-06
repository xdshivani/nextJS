import React, { useEffect, useState } from "react";
import './List.css';

function List() {
  const [data, setData] = useState([]);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const response = await fetch("https://fakestoreapi.com/products");
        const products = await response.json();
        console.log(products);
        setData(products);
      } catch (error) {
        console.error("Error fetching:", error);
      }
    }

    fetchProducts();
  }, []);

  return (
    <>
      <h2>List</h2>
      <div className="products-container">
      {data.map((item) => (
        <div key={item.id} className="product-card">
          <div className="image">
          <img src={item.image} width={120} alt={item.title} />
          </div>
          <div className="title">
          <h3 className="product-title">{item.title}</h3>
          </div>
        </div>
      ))}
      </div>
    </>
  );
}

export default List;
