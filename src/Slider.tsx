import { bestSellingBooks } from './booksData';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Keyboard, Mousewheel} from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/keyboard';
import 'swiper/css/mousewheel';

let book = bestSellingBooks[0];

export default function Slider(){
    return(
      <div className="bg-blue-200 h-[250px] px-5 flex items-center">

        <Swiper
          className='mySwiper'
          modules={[Navigation, Keyboard, Mousewheel]}
          navigation
          keyboard={{
          enabled: true, // فعال کردن کنترل با کیبورد
          onlyInViewport: true, // فقط وقتی اسلایدر در دید (Viewport) است فعال باشد
        }}
        mousewheel={{
          forceToAxis: true, // اطمینان از اینکه اسکرول فقط در راستای افقی (حرکت اسلاید) عمل کند نه اسکرول عمودی صفحه
          sensitivity: 0.5,    // حساسیت اسکرول
        }}
          spaceBetween={30}
          slidesPerView={8}
          onSlideChange={() => console.log('slide change')}
          onSwiper={(swiper) => console.log(swiper)}
        >

        {bestSellingBooks.map((book)=>{
           return( <SwiperSlide>
            <div className='hover:scale-105 hover:cursor-pointer transition duraiton-300 w-[150px] p-2 text-center shadow-lg rounded-md bg-red-200'>
              <img className='w-[90px] mx-auto' src={book.image} alt={book.name} />
              <p className='truncate'>{book.name}</p>
              <p>{book.price}</p>
              <button>Buy</button>
            </div>
           </SwiperSlide>)
        })}

        </Swiper>


      </div>
    )
}