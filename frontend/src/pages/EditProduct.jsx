import { useParams } from "react-router-dom";

const EditProduct = () => {
  const { id } = useParams();

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold">Edit Product</h1>
      <p>Product ID: {id}</p>
    </div>
  );
};

export default EditProduct;