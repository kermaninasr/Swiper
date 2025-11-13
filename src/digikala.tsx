import { Swiper, SwiperSlide } from 'swiper/react';
// وارد کردن ماژول‌های لازم
import { Navigation, Pagination, Keyboard, Mousewheel } from 'swiper/modules'; 

// استایل‌های هسته Swiper
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { bestSellingBooks } from './booksData';

// فرض می‌کنیم bestSellingBooks را از data.js وارد کرده‌اید

const DigikalaStyleSlider = () => {

  // یک تابع کمکی برای نمایش قیمت به صورت فارسی (مثلاً ۳۰۰,۰۰۰)
  const formatPrice = (price) => {
    return price.toLocaleString('fa-IR');
  };

  return (
    <div dir="rtl" className="p-4 md:p-8 bg-white border-t border-gray-200">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl md:text-2xl font-extrabold text-gray-800">
          🔥 پرفروش‌ترین‌ها 
        </h2>
        <a href="#" className="text-blue-500 hover:text-blue-600 transition text-sm">
          مشاهده همه
        </a>
      </div>
      
      <Swiper
        // ماژول‌ها
        modules={[Navigation, Pagination, Keyboard, Mousewheel]}
        // تنظیمات ریسپانسیو مشابه دیجی‌کالا (مثلاً نمایش ۵ آیتم در دسکتاپ)
        breakpoints={{
          // موبایل
          320: { slidesPerView: 2, spaceBetween: 10 },
          // تبلت
          768: { slidesPerView: 3, spaceBetween: 15 },
          // لپ‌تاپ
          1024: { slidesPerView: 4, spaceBetween: 20 },
          // دسکتاپ بزرگ
          1280: { slidesPerView: 5, spaceBetween: 20 },
        }}
        
        // تنظیمات ناوبری (دکمه‌های کناری) و صفحه‌بندی (نقطه چین)
        navigation
        pagination={{ clickable: true }}
        loop={true}
        keyboard={{ enabled: true, onlyInViewport: true }}
        mousewheel={{ forceToAxis: true }}

        // پدینگ برای نشان دادن Pagination Dots در پایین
        className="pb-10 mySwiper" 
      >
        {bestSellingBooks.map((book) => (
          <SwiperSlide key={book.id}>
            
            {/* کارت محصول با استایل دیجی‌کالا */}
            <div className="
                bg-white 
                rounded-lg 
                shadow-sm 
                hover:shadow-lg 
                border border-gray-100 
                p-3 
                h-full 
                flex flex-col 
                transition-shadow duration-300 ease-in-out
            ">
                
              {/* بخش تصویر */}
              <div className="flex-shrink-0 flex justify-center items-center h-48 mb-3">
                  <img 
                    src={book.image} 
                    alt={book.name} 
                    className="w-full h-full object-contain rounded" 
                  />
              </div>

              {/* بخش محتوا */}
              <div className="flex flex-col flex-grow text-right">
                
                {/* نام کتاب: محدود به ۲ خط */}
                <h3 className="
                    text-base 
                    font-medium 
                    text-gray-800 
                    line-clamp-2 
                    mb-2
                ">
                  {book.name}
                </h3>
                
                {/* نویسنده */}
                <p className="text-xs text-gray-400 mb-1">{book.author}</p>
                
                {/* امتیاز */}
                <div className="flex items-center text-sm mb-3">
                    <span className="text-yellow-500 ml-1">★</span>
                    <span className="text-gray-600">{book.rating.toLocaleString('fa-IR')}</span>
                </div>

                {/* فضای خالی برای تراز کردن قیمت به پایین */}
                <div className="flex-grow"></div> 

                {/* بخش قیمت */}
                <div className="flex justify-between items-center mt-2">
                    {/* Placeholder برای تخفیف (اگر نیاز بود) */}
                    <span className="text-xs text-red-500 font-bold hidden">
                        ٪۲۰ تخفیف
                    </span>
                    <div className="text-lg font-bold text-gray-800 mr-auto flex items-center">
                        <span className="ml-1">{formatPrice(book.price)}</span>
                        <span className="text-xs font-normal text-gray-600">تومان</span>
                    </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default DigikalaStyleSlider;