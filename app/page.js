import Productlist from "./components/productlist"; 
import Carousel from "./components/Carousel";

export const dynamic = "force-dynamic";

async function getProducts() {
  const res = await fetch("https://fakestoreapi.com/products", {
    cache: "no-store"
  });
  return res.json();
}

export const metadata = {
  title: "STYLE HUB",
  description: "This is the description of the page",
};

export default async function Home() {
  const products = await getProducts();

  return (
    <div>
      <Carousel/>
      <Productlist products={products} limit={4} />
    </div>
  );
}
