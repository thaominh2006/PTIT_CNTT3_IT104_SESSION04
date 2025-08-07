type Product = {
    id: string;

    name: string;

    price: number;

    category: {

        id: string;

        name: string;
    };
    discount?: number;
};
let listProduct: Product[] = [
    {
        id: "P001",
        name: "Ao so mi",
        price: 300000,
        category: {
            id: "C001",
            name: "Thoi trang nam"
        },
        discount: 20,
    }
];
function getFinalPrice(product: Product): number {
    if (product.discount) {
        return product.price - (product.price * product.discount / 100);
    }
    return product.price;
}
function printProductList(products: Product): void {
    console.log(`Ten: ${products.name}`);
    console.log(`Gia goc: ${products.price.toLocaleString()} VND`);
    if (products.discount) {
        const finalPrice = getFinalPrice(products);
        console.log(`Gia sau giam: ${finalPrice.toLocaleString()} VND`);
    }
    console.log(`Danh muc: ${products.category.name}`);
}
listProduct.forEach(printProductList);
