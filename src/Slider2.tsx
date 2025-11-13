import { bestSellingBooks } from './booksData';

import { FaArrowLeft } from "react-icons/fa";

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Keyboard} from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/keyboard';


export default function Slider2(){
    return(
      <div className="mx-10 sm:mx-20 rounded-xl bg-red-600 h-[250px] px-5 flex items-center">

        <Swiper
          className='mySwiper'
          modules={[Navigation, Keyboard]}
          navigation
          keyboard={{
          enabled: true, // فعال کردن کنترل با کیبورد
          onlyInViewport: true, // فقط وقتی اسلایدر در دید (Viewport) است فعال باشد
        }}

        breakpoints={{
          // موبایل
          0: { slidesPerView: 1, spaceBetween: 10 },
          400: { slidesPerView: 2, spaceBetween: 10 },
          // تبلت
          768: { slidesPerView: 3, spaceBetween: 15 },
          850: { slidesPerView: 4, spaceBetween: 15 },
          // لپ‌تاپ
          1024: { slidesPerView: 5, spaceBetween: 20 },
          1200: { slidesPerView: 6, spaceBetween: 20 },
          1400: { slidesPerView: 8, spaceBetween: 20 },

        }}


          onSlideChange={() => console.log('slide change')}
          onSwiper={(swiper) => console.log(swiper)}
        >

        {bestSellingBooks.map((book)=>{
           return( <SwiperSlide >
              <div className='flex justify-center items-center'>
                <div className='font-bold flex flex-col gap-1 hover:cursor-pointer transition duraiton-300 w-[150px] p-2 text-center shadow-lg rounded-md bg-white'>
              <img className='w-[110px] mx-auto' src={book.image} alt={book.name} />
              <p className='truncate'>{book.name}</p>
              <div className='flex gap-1 justify-center'>
                <span>{book.price}</span><span>تومان</span>
              </div>  
            </div>
              </div>
           </SwiperSlide>)           
        })}

        <SwiperSlide>

          <div className='flex justify-center items-center'>
            <div className='h-[218px] font-bold flex flex-col gap-1 transition duraiton-300 w-[150px] p-2 text-center shadow-lg rounded-md bg-white'>
              <div className='h-full flex items-center justify-center'>
               <div className='hover:cursor-pointer flex flex-col gap-5 items-center justify-center'>
                <FaArrowLeft className='text-blue-500 font-bold text-3xl'/>
                <p className='text-lg'>مشاهده همه</p>
               </div>
              </div>
            </div>
          </div>
            
        </SwiperSlide>

        </Swiper>


      </div>
    )
}