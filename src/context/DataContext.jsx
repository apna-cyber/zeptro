import axios from "axios";
import { createContext, useContext, useState } from "react";


const DataContext = createContext(null);
export default DataContext

export const DataProvider = ({ children }) => {
  const [data, setData] = useState()
  const [categories, setCategories] = useState()
  const [allExcludeCategories ,setAllExcludeCategories] =useState() // home pr all option show nhi category m isliye alag se banaya
  const [brand , setBrand] =useState()
  
  // fatching all products from api 
  const fatchAllProduct = async () => {
    try {
      const res = await axios.get('https://fakestoreapi.in/api/products?limit=150');
      //console.log(res);
      //to get all product
      const productData = res.data.products
      console.log(productData)
      setData(productData)

//to get all category
      const uniqueCategories = ["All", ...new Set(res.data.products.map(item => item.category))];
      console.log(uniqueCategories)
      setCategories(uniqueCategories);

      //to get all category but did not want all category
      const uniqueCategoriesWithoutAll =[...new Set(res.data.products.map(item => item.category))];
      //console.log(uniqueCategoriesWithoutAll)
      setAllExcludeCategories(uniqueCategoriesWithoutAll);


//to get all brand  
const brandData =["All", ...new Set(res.data.products.map(item=>item.brand))] 
console.log(brandData)
setBrand(brandData) ;

    } catch (error) {
      console.log(error)
    }
  }
  return (
    <DataContext.Provider value={{ data, setData, categories, setCategories, fatchAllProduct, brand, allExcludeCategories }}>
      {children}
    </DataContext.Provider>
  )
}


// making of custom hooks 
//custom hook banane se useContext() nahi banana padega for child components

export const getData = () => useContext(DataContext);

