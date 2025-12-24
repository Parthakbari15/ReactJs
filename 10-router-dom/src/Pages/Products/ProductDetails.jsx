import React from "react";
import { useParams } from "react-router-dom";

const ProductDetails = () => {
  const param = useParams();

  return (
    <div>
      <h1>ProductDetails = {param.id}</h1>
    </div>
  );
};

export default ProductDetails;
