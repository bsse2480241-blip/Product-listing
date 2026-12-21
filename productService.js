const API_URL = "https://dummyjson.com/products";

// The API gives prices in US dollars.
// This simple rate is used to show an approximate amount in Pakistani rupees.
const DOLLAR_TO_PKR = 280;

export async function getProducts() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Could not get products");
  }

  const data = await response.json();

  // Convert each product price from dollars to Pakistani rupees.
  const productsInRupees = data.products.map((product) => ({
    ...product,
    price: Math.round(product.price * DOLLAR_TO_PKR)
  }));

  return productsInRupees;
}
