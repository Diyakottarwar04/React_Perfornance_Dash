const products = Array.from({ length: 10000 }, (_, index) => ({
  id: index + 1,
  name: `Product ${index + 1}`,
}));

export default products;
