const products = [
    { id: 1, name: 'Product A', price: 100 },
    { id: 2, name: 'Product B', price: 150 },
    { id: 3, name: 'Product C', price: 200 },
];
const getProducts = (req, res) => {
    try {
        console.log('Get Request');
        res.send(products);

    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
}
export default getProducts;