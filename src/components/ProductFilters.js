import {categories, sortOptions} from '../data/products';
export default function ProductFilters(props) {
    const {onSearch, onCategoryChange, onSortChange}=props;
    // search products
    return(<div>
        <input type="text" placeholder="Search products..." onChange={onSearch}/>
        <select onChange={onCategoryChange}>
            <option value="">All Categories</option>
            {categories.map(category=>{
                return(<option value={category}>{category}</option>)
            })}
        </select>
        <select onChange={onSortChange}>
        {sortOptions.map(item=>(
            <option value={item}>{item}</option>
        ))}
        </select>
    </div>);
}