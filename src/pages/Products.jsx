import React, { useEffect, useState } from 'react'
import { getData } from '../context/DataContext';
import Loading from '../assets/Loading4.webm'
import FilterSection from '../components/FilterSection';
import ProductCard from '../components/ProductCard';
import Pagination from '../components/Pagination'
import notfound from '../assets/notfound.json'
import Lottie from 'lottie-react';
import MobileFilter from '../components/MobileFilter';

const Products = () => {
  const { data, fatchAllProduct } = getData();
  const [search, setSearch] = useState(" ");
  const [category, setCategory] = useState("All");
  const [brands, setBrands] = useState("All");
  const [priceRange, setPriceRange] = useState([0, 5000]);
  const [page, setPage] = useState(1);
  const [openFilter, setOpenFilter] = useState(false) ;

  useEffect(() => {
    fatchAllProduct()
    window.scrollTo(0,0)
  }, [])


  const handleCategoryChange = (e) => {
    setCategory(e.target.value)
    setPage(1)
    setOpenFilter(false)
  }

  const handleBrandChange = (e) => {
    setBrands(e.target.value)
    setPage(1)
    setOpenFilter(false)
  }

  const pageHandler = (selectedPage) => {
    setPage(selectedPage);
    window.scroll(0,0)
  }


  const filterData = data?.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase()) &&
    (category === 'All' || item.category === category) &&
    (brands === 'All' || item.brand == brands) &&
    item.price >= priceRange[0] && item.price <= priceRange[1]
  )

  const dynamicPage = Math.ceil(filterData?.length / 8) //for get last page

  return (
    <div>
      <div className='max-w-6xl mx-auto mb-10 px-4'>
        <MobileFilter openFilter={openFilter} setOpenFilter={setOpenFilter} search={search} setSearch={setSearch} brands={brands} setBrands={setBrands} category={category} setCategory={setCategory} priceRange={priceRange} setPriceRange={setPriceRange} handleCategoryChange={handleCategoryChange} handleBrandChange={handleBrandChange}/>
        {
          data?.length > 0 ?
            (
              <>
                <div className='flex gap-8'>
                  <FilterSection search={search} setSearch={setSearch} brands={brands} setBrands={setBrands} category={category} setCategory={setCategory} priceRange={priceRange} setPriceRange={setPriceRange} handleCategoryChange={handleCategoryChange} handleBrandChange={handleBrandChange} />
                  {
                    filterData?.length > 0 ? (<div className='flex flex-col justify-center items-center'>
                      <div className='grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-7 mt-10'>
                        {
                          filterData?.slice(page * 8 - 8, page * 8).map((product, i) => {
                            return <ProductCard key={i} product={product} />
                          })
                        }
                      </div>
                      <Pagination pageHandler={pageHandler} page={page} dynamicPage={dynamicPage} />
                      
                    </div>)
                      :
                      (<div className='flex justify-center items-center md:h-[600px] md:w-[900px] mt-10'>
                        <Lottie animationData={notfound} classId='w-[500px]' />
                         </div>)
                  }


                </div>
                
              </>

            )
            :
            (<div className='flex justify-center items-center h-[500px]'>
              <video muted autoPlay loop>
                <source src={Loading} type='video/webm' />
              </video>
            </div>)
        }

      </div>
    </div>
  )
}

export default Products
