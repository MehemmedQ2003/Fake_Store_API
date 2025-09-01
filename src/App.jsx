import { Route, Routes } from "react-router-dom"
import Products from "./pages/Products"
import ProductDetails from "./pages/ProductDetails"
import AddProduct from "./pages/AddProduct"

function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<Products />} />
        <Route path="/products/:id" element={<ProductDetails />} />
        <Route path="/products/new" element={<AddProduct />} />
      </Routes>
    </>
  )
}

export default App
