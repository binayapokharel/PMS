// import React, { useState, useEffect } from "react";
// import "./Home.css";
// import Navbar from "../../Components/Navbar/Navbar.jsx";
// import axios from "axios";

// const Home = () => {
//   const [products, setProducts] = useState([]);

//   // fetch products from API
//   const fetchProducts = async () => {
//     try {
//        const response = await axios.get(
//       "https://68a29399c5a31eb7bb1d35d4.mockapi.io/Products"
//     );
//     console.log("Fetched products:", response.data); // 👈 check here
//     setProducts(response.data);
//   } catch (error) {
//     console.error("Error fetching products:", error);
//   }
//   };

//   useEffect(() => {
//     fetchProducts();
//   }, []);


//   return (
//     <>
//       <Navbar />
//       {
//         products.map((product)=>{
//           return(
//             <div className="card" key={product.id}>
//               <img src={product.productimage} alt={product.name} className="card-image" />
//               <h2 className="card-title">{product.Productname}</h2>
//               <p className="card-description">{product.productdescription}</p>
//             </div>
//           )
//         })
//       }
//     </>
//   );
// };

// export default Home;




// gpt
import React, { useState, useEffect } from "react";
import "./Home.css";
import Navbar from "../../Components/Navbar/Navbar.jsx";
import axios from "axios";

const Home = () => {
  const [products, setProducts] = useState([]);

  // fetch products from API
  const fetchProducts = async () => {
    try {
      const response = await axios.get(
        "https://68a29399c5a31eb7bb1d35d4.mockapi.io/Products"
      );
      console.log("Fetched products:", response.data);
      setProducts(response.data);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // handle view details button
  const handleViewDetails = (product) => {
    alert(`Product: ${product.Productname}\nDescription: ${product.productdescription}`);
  };

  return (
    <>
      <Navbar />
      <div className="products-container">
        {products.map((product) => (
          <div className="card" key={product.id}>
            <div className="card-image-container">
              <img
                src={product.productimage}
                alt={product.Productname}
                className="card-image"
              />
            </div>
            <div className="card-content">
              <h2 className="card-title">{product.Productname}</h2>
              <p className="card-description">{product.productdescription}</p>
              <button
                className="btn-primary"
                onClick={() => handleViewDetails(product)}
              >
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default Home;
