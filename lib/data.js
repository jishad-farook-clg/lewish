import fs from 'fs';
import path from 'path';

const dataDirectory = path.join(process.cwd(), 'data');
const productsFilePath = path.join(dataDirectory, 'products.json');

export function getProducts() {
  const fileContents = fs.readFileSync(productsFilePath, 'utf8');
  const products = JSON.parse(fileContents);
  return products;
}

export function getProductById(id) {
  const products = getProducts();
  return products.find(product => product.id.toString() === id.toString());
}

export function saveProduct(product) {
    const products = getProducts();
    // Simulate auto-increment ID
    const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
    const newProduct = { 
        ...product, 
        id: newId,
        images: product.images || [product.image] || [], // Ensure images array exists
        isNew: product.isNew || false
    };
    products.push(newProduct);
    fs.writeFileSync(productsFilePath, JSON.stringify(products, null, 2));
    return newProduct;
}
