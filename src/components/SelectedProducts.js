export const SelectedProducts=({ products, onRemoveFromCart })=>{
    return(<div>
        <h2>Selected Products</h2>
        <ul>
            {products.map((product) => (
                <li key={product.id}>
                    <tr>
                        <td>{product.name}</td>
                        <td>${product.price.toFixed(2)}</td>
                        <td>
                            <button key="plus" onClick={(e) => onRemoveFromCart(e,product)}>+</button>
                            {product.count}
                            <button key="minus" onClick={(e) => onRemoveFromCart(e,product)}>-</button>
                        </td>
                        <td><button key="remove" onClick={(e) => onRemoveFromCart(e,product)}>Remove</button></td>
                    </tr>
                </li>
            ))}
        </ul>
        <div>
            <strong>Total Price: </strong>${products.reduce((total,product)=>total+product.price*product.count,0).toFixed(2)}
        </div>
    </div>);
}