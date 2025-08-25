import  { useEffect } from 'react'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import {useNavigate} from 'react-router-dom'
import { getData } from '../context/DataContext';
import Slider from 'react-slick/lib/slider';
import { AiOutlineArrowLeft, AiOutlineArrowRight } from 'react-icons/ai';


const Carousel = () => {
  // const { data, fatchAllProduct } = useContext(DataContext); starting m ye tha baad m custom hooks banaya
  const { data, fatchAllProduct, allExcludeCategories } = getData()
  const navigate = useNavigate()

  useEffect(() => {
    fatchAllProduct()
  }, [])

  const SamplePrevArrow = (props) => {
    const { className, style, onClick } = props;
    return (
      <div onClick={onClick} className={`arrow ${className}`}>
        <AiOutlineArrowLeft className='arrow' style={{ ...style, display: 'block', borderRadius: '50px', backgroundColor: '#f53347', color: 'white', position: 'absolute', left: '50px', padding: '2px' }} />
      </div>
    )
  }


  const SampleNextArrow = (props) => {
    const { className, style, onClick } = props;
    return (
      <div onClick={onClick} className={`arrow ${className}`} >
        <AiOutlineArrowRight className='arrow' style={{ ...style, display: 'block', borderRadius: '50px', backgroundColor: '#f53347', color: 'white', position: 'absolute', right: '50px', padding: '2px' }} />
      </div>
    )
  }


  var settings = {
    dots: false,
    autoplay: true,
    autoplayspeed: 2000,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    pauseOnHover: false,
    nextArrow: <SampleNextArrow to='next' />,
    prevArrow: <SamplePrevArrow to='prev' />
  };


  return (
    <div >
      <Slider {...settings}>
        {
          data?.slice(0, 7)?.map((item, index) => {
            return <div key={index} className='bg-gradient-to-r from-[#0f0c29] via-[#302b63] to-[#24243e] -z-10'>
              <div className='flex flex-col md:flex-row gap-10 h-[600px] justify-center items-center px-4 my-20 md:my-0'>
                <div className='md:space-y-6 space-y-3'>
                  <h3 className='text-red-500 font-semibold text-sm font-serif'>powering your world with the best in electronics</h3>
                  <h1 className='md:text-4xl text-xl font-bold uppercase md:line-clamp-3 line-clamp-2 text-white md:w-[500px]'>{item.title}</h1>
                  <p className='line-clamp-3 text-gray-400 pr-7 md:w-[500px]'>{item.description}</p>
                  <button className='bg-gradient-to-r from-red-500  to-purple-500 text-white px-3 py-2 rounded-md cursor-pointer mt-2'>Shop Now</button>
                </div>
                <div>
                  <img src={item.image} alt={item.title} className='rounded-full w-[550px] hover:scale-105 transition-all shadow-xl shadow-red-400' />
                </div>
              </div>
            </div>
          })
        }

      </Slider>
      <div className='bg-[#101829] '>
        <div className='mx-w-7xl mx-auto gap-4  flex flex-wrap justify-center  md:justify-around items-center py-7 px-4 '>
          {
            allExcludeCategories?.map((item, i) => {
              return <div key={i} >
                <button onClick={()=>navigate(`/category/${item}`)} className='uppercase bg-gradient-to-r from-red-500 to-purple-500 text-white px-3 py-1 rounded-md cursor-pointer' >{item}</button>
              </div>
            })
          }
        </div>
      </div>
    </div>
  )
}

export default Carousel
