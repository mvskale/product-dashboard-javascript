


export default function ProductsTable(props) {
    const { products, tableHeaders, onAddToCart } = props;

    return ( products.length > 0 ? (
            <table>
                <thead>
                    <tr>
                        {tableHeaders.map((header) => (
                            <th key={header}>{header}</th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {products.map((productItem) => (
                        <tr key={productItem.id}>
                            <td>{productItem.id}</td>
                            <td>{productItem.name}</td>
                            <td>{productItem.category}</td>
                            <td>${productItem.price.toFixed(2)}</td>
                            <td>{productItem.stock}</td>
                            <td>{productItem.stock === 0 ? "Out of Stock" : ""}</td>
                            <td><button disabled={productItem.stock === 0} onClick={() => onAddToCart(productItem)}>Add to Cart</button></td>
                        </tr>
                    ))}
                </tbody>
            </table>
        ) : (
            <p>No products found.</p>
        )
    );
}