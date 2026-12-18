import ProductFilters from './ProductFilters';
import ProductsTable from './ProductsTable';
import { useState } from 'react';
import { tableHeaders, products, categories} from '../data/products';
import { SelectedProducts } from './SelectedProducts';
export const ProductDashboard = ()=>{
    const [visibleProducts, setVisibleProducts]= useState(products);
    const [selectedProducts, setSelectedProducts]= useState([]);
    const onSearch = (e) => {
        const searchTerm = e.target.value.toLowerCase().trim();
        if(!searchTerm) {
            setVisibleProducts(products);
            return;
        }
        if(categories.includes(e.target.value)) {
            const filtedProducts = products.filter(item => item.category.toLowerCase() === searchTerm);
            setVisibleProducts(filtedProducts);
            return;
        }
        const filteredProducts= products.filter(item=> item.name.toLowerCase().includes(searchTerm));
        setVisibleProducts(filteredProducts);
    }
    const onCategoryChange = (e) => {
        const selectedCategory = e.target.value;
        if(selectedCategory === "All Categories" || selectedCategory === "") {
            setVisibleProducts(products);
            return;
        }
        const filteredproducts= selectedCategory ? products.filter(item=> item.category===selectedCategory) : visibleProducts;
        setVisibleProducts(filteredproducts);
    }
    const onsortChange=(e)=>{
        const selectedSortOption = e.target.value;
        let sortedProducts = [...products];
        switch(selectedSortOption){
            case 'Price: Low to High':
                sortedProducts.sort((a,b)=>a.price-b.price);
                break;
            case 'Price: High to Low':
                sortedProducts.sort((a,b)=>b.price-a.price);
                break;
            case 'Stock: Low to High':
                sortedProducts.sort((a,b)=>a.stock-b.stock);
                break;
            case 'Stock: High to Low':
                sortedProducts.sort((a,b)=>b.stock-a.stock);
                break;
            default:
                break;
        }
        setVisibleProducts(sortedProducts);
    }
    const onAddToCart=(product)=>{
        if(!selectedProducts.some(item=>item.id===product.id)){
            const obj={};
            obj.price=product.price;
            obj.name=product.name;
            obj.id=product.id;  
            obj.count=1;
            setSelectedProducts([...selectedProducts, obj]);
        } else{
            const updatedSelectedProducts = selectedProducts.map(item=>{
                if(item.id===product.id){
                    return {...item, count: item.count+1};
                }
                return item;
            });
            setSelectedProducts(updatedSelectedProducts);
        }
        const updatedproducts= visibleProducts.map(item=>{
                if(item.id===product.id){
                    return {...item, stock:item.stock-1};
                }
                return item;
            });
        setVisibleProducts(updatedproducts);
    }
    const onRemoveFromCart=(e,product)=>{
        let updatedSelectedProducts=[];
        let updatedproducts=[];
        console.log(e.target);
        switch(e.target.innerText){
            case 'Remove':{
                updatedSelectedProducts = selectedProducts.filter(item=>item.id!==product.id);
                updatedproducts= visibleProducts.map(item=>{
                    if(item.id===product.id){
                        return {...item, stock:item.stock+product.count};
                    }
                    return item;
                });
                break;
            }
            case '+':{
                const currentProductStock= visibleProducts.find(item=>item.id===product.id)?.stock;
                if(currentProductStock===0){
                    // setDisablePlusBtn(true);
                    updatedSelectedProducts= [...selectedProducts];
                } else{
                    // setDisablePlusBtn(false);
                    updatedSelectedProducts= selectedProducts.map(item=>{
                    if(item.id===product.id){
                        return {...item, count:item.count+1};
                    }
                    return item;
                })
                }
                updatedproducts= visibleProducts.map(item=>{
                    if(item.stock===0){
                        return item;
                    }
                    if(item.id===product.id){
                        return {...item, stock:item.stock-1};
                    }
                    return item;
                });
                break;
            }
            case '-':{
                if(product.count===1){
                    // remove
                    // setDisableMinusBtn(true);
                    updatedSelectedProducts= selectedProducts.filter(item=>item.id!==product.id);
                } else {
                    // setDisableMinusBtn(false);
                    updatedSelectedProducts= selectedProducts.map(item=>{
                    if(item.id===product.id){
                        return {...item, count:item.count-1};
                    }
                    return item;
                })
                }
                updatedproducts= visibleProducts.map(item=>{
                    if(item.id===product.id){
                        return {...item, stock:item.stock+1};
                    }
                    return item;
                });
                break;
            }
            default:
                break;
        }
        setSelectedProducts(updatedSelectedProducts);
        setVisibleProducts(updatedproducts);
    }
    return(<div>
        <h1>Product Dashboard</h1>
        <ProductFilters onSearch={onSearch} onCategoryChange={onCategoryChange} onSortChange={onsortChange}/>
        <ProductsTable products={visibleProducts} tableHeaders={tableHeaders} onAddToCart={onAddToCart}/>
        {selectedProducts.length > 0 && <SelectedProducts products={selectedProducts} onRemoveFromCart={onRemoveFromCart}
        />}
    </div>);
};