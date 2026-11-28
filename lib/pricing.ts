export const productPrices = [
  { name: 'Moringa', price: 749 },
  { name: 'Ginger', price: 749 },
  { name: 'Turmeric', price: 499 },
  { name: 'Tomato', price: 499 },
  { name: 'Green Chilli', price: 399 },
  { name: 'Banana', price: 499 },
  { name: 'Onion', price: 699 },
];

export function getProductPrice(name: string) {
  return productPrices.find(product => product.name === name)?.price;
}

export function formatPrice(price: number) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(price);
}
