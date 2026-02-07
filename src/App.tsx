import React, { useState, useEffect } from 'react';
import {
  Search,
  ShoppingCart,
  User,
  Menu,
  Phone,
  MapPin,
  ChevronRight,
  ChevronLeft,
  Star,
  Clock,
  Truck,
  Gift,
  ShieldCheck,
  Heart,
  ArrowUp,
  X,
  FileText,
  Tag,
  Flame,
} from 'lucide-react';

// --- DATA SẢN PHẨM ƯU TIÊN (Dữ liệu thật từ link bạn cung cấp) ---

const PRIORITY_PRODUCTS = [
  // Tăng chiều cao & Mẹ bé
  {
    id: 17617,
    name: 'Tăng chiều cao cho trẻ Ohzino Nhật Bản 120 viên',
    price: '890.000',
    cat: 'height',
  },
  // Collagen & Trắng da
  {
    id: 5798,
    name: 'Nước uống nhau thai Kaza Placenta 50000mg (10 chai)',
    price: '2.500.000',
    cat: 'collagen',
  },
  {
    id: 23064,
    name: 'Nước uống Collagen Yusachi Premium',
    price: '1.250.000',
    cat: 'collagen',
  },
  {
    id: 23356,
    name: 'Bột uống trắng da Kinohimitsu ProWhite 8g',
    price: '1.100.000',
    cat: 'collagen',
  },
  {
    id: 19019,
    name: 'Nước uống Collagen Shinnippai Top Premium 10000mg',
    price: '1.800.000',
    cat: 'collagen',
  },
  {
    id: 19020,
    name: 'Nước uống Collagen Shinnippai Top 5000mg',
    price: '950.000',
    cat: 'collagen',
  },
  {
    id: 3508,
    name: 'Nước uống đẹp da Collagen 20000 mg Plus',
    price: '2.150.000',
    cat: 'collagen',
  },
  {
    id: 868,
    name: 'Viên uống chống lão hóa Fine Pure Collagen Q',
    price: '3.200.000',
    cat: 'nmn',
  },
  // Tiểu đường & Sức khỏe
  {
    id: 2773,
    name: 'Viên uống hỗ trợ tiểu đường Ala Bio ZN',
    price: '980.000',
    cat: 'health',
  },
  {
    id: 12454,
    name: 'Viên uống hỗ trợ điều trị tiểu đường Fujina Insuna',
    price: '1.050.000',
    cat: 'health',
  },
  {
    id: 23481,
    name: 'Viên uống hỗ trợ tim mạch AFC Rich Coenzyme Q10',
    price: '850.000',
    cat: 'health',
  },
  // Giấc ngủ & Thần kinh
  {
    id: 15161,
    name: 'Viên uống hỗ trợ giấc ngủ Fujina Sleepy Nhật Bản',
    price: '680.000',
    cat: 'health',
  },
  {
    id: 869,
    name: 'Viên uống bổ não Fine Ginkgo Plus',
    price: '990.000',
    cat: 'brain',
  },
  {
    id: 11320,
    name: 'Viên uống bổ não Ribeto Shouji Ichoha Ekisu Plus',
    price: '1.450.000',
    cat: 'brain',
  },
  // Gan & Tiêu hóa
  {
    id: 8191,
    name: 'Viên uống giải độc gan Nichiei Bussan Liver Extract',
    price: '1.890.000',
    cat: 'liver',
  },
  {
    id: 23429,
    name: 'Bột uống hỗ trợ dạ dày Nano Ukon Premium',
    price: '1.200.000',
    cat: 'digest',
  },
  {
    id: 16731,
    name: 'Men vi sinh Megumi Nhật Bản (15 gói)',
    price: '450.000',
    cat: 'digest',
  },
  {
    id: 23465,
    name: 'Viên uống hỗ trợ tiêu hóa Ventuno Kaicho Herb',
    price: '1.150.000',
    cat: 'digest',
  },
  {
    id: 23252,
    name: 'Bột men vi sinh Kaichou 1500mg',
    price: '1.250.000',
    cat: 'digest',
  },
  {
    id: 21735,
    name: 'Viên uống hỗ trợ điều trị xơ gan Nitasora',
    price: '2.800.000',
    cat: 'liver',
  },
  // Ung thư & Đột quỵ
  {
    id: 16834,
    name: 'Viên uống Nano Fucoidan Premium Yo Group',
    price: '6.500.000',
    cat: 'special',
  },
  {
    id: 23329,
    name: 'Viên uống phòng ngừa đột quỵ Biken Kinase Gold',
    price: '1.950.000',
    cat: 'special',
  },
  // NMN & Trẻ hóa
  {
    id: 23312,
    name: 'Viên uống hỗ trợ trẻ hóa da NMN Hokoen',
    price: '3.500.000',
    cat: 'nmn',
  },
  {
    id: 21294,
    name: 'Viên uống chống lão hóa Yang NMN 60 viên',
    price: '4.200.000',
    cat: 'nmn',
  },
  // Sâm & Bổ dưỡng
  {
    id: 20123,
    name: 'Chiết xuất linh chi và hồng sâm Ginseng House',
    price: '1.500.000',
    cat: 'ginseng',
  },
  {
    id: 20082,
    name: 'Đông trùng hạ thảo và hồng sâm Ginseng House',
    price: '1.800.000',
    cat: 'ginseng',
  },
  // Khác (Xương khớp, Giảm cân, Giải rượu)
  {
    id: 16148,
    name: 'Viên bổ xương khớp Nano Premium Shark Cartilage',
    price: '1.650.000',
    cat: 'bone',
  },
  {
    id: 23480,
    name: 'Viên uống giảm mỡ AFC Ellagic Acid',
    price: '790.000',
    cat: 'diet',
  },
  {
    id: 11322,
    name: 'Viên uống giải rượu Ribeto Shouji Shuen',
    price: '450.000',
    cat: 'liver',
  },
  {
    id: 23325,
    name: 'Viên uống dầu nhuyễn thể Superba Boost Biken Krill',
    price: '1.100.000',
    cat: 'health',
  },
];

// Phân nhóm sản phẩm để hiển thị
const FLASH_SALE_ITEMS = PRIORITY_PRODUCTS.filter((p) =>
  ['height', 'diabetes', 'diet', 'special'].includes(p.cat)
).slice(0, 6);
const COLLAGEN_ITEMS = PRIORITY_PRODUCTS.filter((p) => p.cat === 'collagen');
const NMN_ITEMS = PRIORITY_PRODUCTS.filter((p) => p.cat === 'nmn');
const HEALTH_ITEMS = PRIORITY_PRODUCTS.filter((p) =>
  ['health', 'liver', 'brain', 'digest', 'special', 'bone'].includes(p.cat)
);
const GINSENG_ITEMS = PRIORITY_PRODUCTS.filter((p) => p.cat === 'ginseng');

// --- MOCK DATA CŨ (GIỮ LẠI CÁC PHẦN KHÔNG ẢNH HƯỞNG) ---

const TRENDING_KEYWORDS = [
  'Collagen',
  'Sinh lý',
  'Trị nám',
  'Mẹ và Bé',
  'Tăng chiều cao',
  'Bổ gan',
];

const MENU_ITEMS = [
  'Sức Khỏe',
  'Sức Khỏe & Sinh Lý Nam',
  'Tăng Chiều Cao',
  'Hỗ Trợ Não & Trí Nhớ',
  'Hỗ Trợ Xương Khớp',
  'Collagen nước Nhật',
];

const HERO_SLIDES = [
  {
    id: 1,
    title: 'Collagen Nhật - Bí quyết trẻ đẹp',
    color: 'bg-pink-100',
    img: 'https://placehold.co/800x400/ffe4e6/ff4488?text=Collagen+Japan',
  },
  {
    id: 2,
    title: 'NMN - Tế bào gốc Nhật Bản',
    color: 'bg-blue-100',
    img: 'https://placehold.co/800x400/dbeafe/2563eb?text=NMN+Premium',
  },
  {
    id: 3,
    title: 'Giảm cân - Đẹp và an toàn',
    color: 'bg-green-100',
    img: 'https://placehold.co/800x400/dcfce7/16a34a?text=Detox+Slim',
  },
  {
    id: 4,
    title: 'Sản phẩm tăng chiều cao Nhật',
    color: 'bg-yellow-100',
    img: 'https://placehold.co/800x400/fef9c3/ca8a04?text=Growth+Height',
  },
];

const CATEGORY_ICONS = [
  { name: 'Sản phẩm bán chạy', icon: '🔥' },
  { name: 'Collagen trẻ hóa', icon: '✨' },
  { name: 'Hỗ trợ Xương Khớp', icon: '🦴' },
  { name: 'Thực phẩm sức khỏe', icon: '💊' },
  { name: 'Mỹ phẩm làm đẹp', icon: '💄' },
  { name: 'Hỗ trợ chiều cao', icon: '📏' },
];

const FEATURED_BRANDS = [
  { name: 'Ohzino', slogan: 'Tăng chiều cao mở rộng tương lai' },
  { name: 'Kaza', slogan: 'Làn da tươi trẻ, khỏe đẹp dáng xinh' },
  { name: 'Fujina', slogan: 'Hạ mỡ máu, giảm tiểu đường. Bảo vệ sức khỏe' },
  { name: 'Kinohimitsu', slogan: 'Sắc đẹp căng tràn, bừng sáng khí chất' },
  { name: 'Fine Japan', slogan: 'Bí quyết sống khỏe của người Nhật' },
  { name: 'Ribeto Shoji', slogan: 'Khỏe bền vững, sống trọn vẹn' },
  { name: 'Ginseng House', slogan: 'Thân khỏe tâm an, vẹn toàn sinh lực' },
  { name: 'Nichiei Bussan', slogan: 'Cải thiện sức khỏe, sống khỏe mỗi ngày' },
  { name: 'Yo Group', slogan: 'Khỏe mạnh từ gốc, cuộc sống an nhiên' },
  { name: 'Waki Pharm', slogan: 'Đầu tư sức khỏe, sống khỏe mỗi ngày' },
  { name: 'Yangmiwa', slogan: 'Dáng xinh thon gọn, nét xuân vẹn toàn' },
  { name: 'Kendai', slogan: 'Năng lượng tràn đầy, sống khỏe dài lâu' },
];

const BRAND_LIST_SIMPLE = FEATURED_BRANDS.map((b) => b.name);

const NEWS_LIST = [
  {
    title: '5 Cách uống Collagen đúng cách để đạt hiệu quả cao nhất',
    date: '20/10/2023',
    img: 'https://placehold.co/300x200/eee/999?text=News+1',
  },
  {
    title: 'Top 10 thực phẩm chức năng Nhật Bản được tin dùng 2024',
    date: '18/10/2023',
    img: 'https://placehold.co/300x200/eee/999?text=News+2',
  },
  {
    title: 'Bí quyết sống thọ của người Nhật: Ăn uống và vận động',
    date: '15/10/2023',
    img: 'https://placehold.co/300x200/eee/999?text=News+3',
  },
  {
    title: 'Review máy làm đẹp da mặt đang hot nhất hiện nay',
    date: '10/10/2023',
    img: 'https://placehold.co/300x200/eee/999?text=News+4',
  },
];

const TRUST_BADGES = [
  { text: 'Hoàn tiền 200%', icon: <ShieldCheck size={20} /> },
  { text: '90 ngày đổi trả', icon: <Clock size={20} /> },
  { text: 'Freeship từ 500k', icon: <Truck size={20} /> },
  { text: 'Giao 2h TPHCM', icon: <Clock size={20} /> },
];

// --- COMPONENTS ---

// 1. Component Product Card (Updated)
const ProductCard = ({
  name,
  price,
  oldPrice,
  discount,
  imageColor,
  isFlashSale,
  soldQty,
  isHot,
}) => (
  <div
    className={`bg-white border ${
      isHot ? 'border-[#ff4488]' : 'border-gray-100'
    } rounded-lg hover:shadow-lg transition-all duration-300 p-3 group cursor-pointer h-full flex flex-col relative`}
  >
    {/* Hot Badge */}
    {isHot && (
      <div className="absolute top-0 right-0 z-10">
        <span className="bg-yellow-400 text-red-700 text-[10px] font-bold px-2 py-0.5 rounded-bl-lg flex items-center gap-1 shadow-sm">
          <Flame size={10} fill="currentColor" /> HOT
        </span>
      </div>
    )}

    <div
      className={`w-full h-40 ${
        imageColor || 'bg-gray-100'
      } rounded-md mb-3 relative overflow-hidden flex items-center justify-center`}
    >
      <img
        src={`https://placehold.co/200x200/f3f4f6/9ca3af?text=${name.substring(
          0,
          10
        )}...`}
        alt={name}
        className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity"
      />

      {discount && (
        <span className="absolute top-2 left-2 bg-[#ff4488] text-white text-[10px] font-bold px-2 py-1 rounded">
          -{discount}%
        </span>
      )}

      <div className="absolute bottom-0 w-full bg-[#ff4488] text-white text-center text-xs py-2 translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex items-center justify-center gap-1 font-medium">
        <ShoppingCart size={14} /> Thêm vào giỏ
      </div>
    </div>

    <h3
      className="text-sm font-medium text-gray-800 line-clamp-2 mb-2 flex-grow hover:text-[#ff4488] transition-colors"
      title={name}
    >
      {name}
    </h3>

    <div className="mt-auto">
      <div className="flex items-center space-x-2 flex-wrap">
        <span className="text-[#ff4488] font-bold text-base">{price}đ</span>
        {oldPrice && (
          <span className="text-gray-400 text-xs line-through">
            {oldPrice}đ
          </span>
        )}
      </div>

      {!isFlashSale && (
        <div className="flex text-yellow-400 text-xs mt-1 items-center">
          ★★★★★ <span className="text-gray-300 ml-1">(12)</span>
        </div>
      )}

      {isFlashSale && (
        <div className="mt-2 relative w-full h-4 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-[#ff4488] to-orange-500 rounded-full"
            style={{ width: `${Math.min((soldQty / 50) * 100, 100)}%` }}
          ></div>
          <span className="absolute inset-0 flex items-center justify-center text-[9px] text-white font-bold uppercase drop-shadow-md">
            Đã bán {soldQty}
          </span>
        </div>
      )}
    </div>
  </div>
);

// 2. Component News Card
const NewsCard = ({ title, date, img }) => (
  <div className="group cursor-pointer">
    <div className="rounded-lg overflow-hidden mb-2 relative h-40">
      <img
        src={img}
        alt={title}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
      />
      <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors"></div>
    </div>
    <div className="text-xs text-gray-500 mb-1 flex items-center gap-1">
      <Clock size={12} /> {date}
    </div>
    <h3 className="font-bold text-gray-800 text-sm line-clamp-2 group-hover:text-[#ff4488] transition-colors">
      {title}
    </h3>
  </div>
);

// 3. Component Section Header
const SectionHeader = ({ title, linkText = 'Xem tất cả' }) => (
  <div className="flex justify-between items-end mb-4 border-b border-gray-200 pb-2">
    <h2 className="text-lg md:text-xl font-bold text-gray-800 uppercase border-l-4 border-[#ff4488] pl-3">
      {title}
    </h2>
    <a
      href="#"
      className="text-sm text-[#ff4488] hover:underline flex items-center"
    >
      <span className="hidden sm:inline">{linkText}</span>{' '}
      <ChevronRight size={16} />
    </a>
  </div>
);

// 4. Countdown
const Countdown = () => {
  const [time, setTime] = useState({ h: 2, m: 59, s: 45 });
  useEffect(() => {
    const timer = setInterval(() => {
      setTime((prev) => {
        if (prev.s > 0) return { ...prev, s: prev.s - 1 };
        if (prev.m > 0) return { ...prev, m: prev.m - 1, s: 59 };
        if (prev.h > 0) return { ...prev, h: prev.h - 1, m: 59, s: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);
  const Box = ({ val }) => (
    <span className="bg-white text-[#ff4488] px-1.5 py-0.5 rounded font-bold text-xs md:text-sm min-w-[24px] text-center">
      {String(val).padStart(2, '0')}
    </span>
  );
  return (
    <div className="flex items-center space-x-1">
      <Box val={time.h} />
      <span className="text-white font-bold">:</span>
      <Box val={time.m} />
      <span className="text-white font-bold">:</span>
      <Box val={time.s} />
    </div>
  );
};

// --- MAIN APP ---

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) setShowBackToTop(true);
      else setShowBackToTop(false);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans relative">
      <button
        onClick={scrollToTop}
        className={`fixed bottom-20 right-4 z-40 bg-[#ff4488] text-white p-3 rounded-full shadow-lg transition-all duration-300 ${
          showBackToTop
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-10 pointer-events-none'
        }`}
      >
        <ArrowUp size={20} />
      </button>

      {/* Header, Menu, Hero giữ nguyên */}
      <div className="bg-gradient-to-r from-[#ff4488] to-pink-500 text-white text-[11px] md:text-xs py-1.5">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <span className="animate-pulse font-bold bg-white/20 px-2 py-0.5 rounded">
              TẢI APP NGAY
            </span>
            <span className="hidden sm:inline">Nhận ưu đãi độc quyền</span>
          </div>
          <div className="flex space-x-4">
            <span className="cursor-pointer hover:underline">
              Hướng dẫn tải App
            </span>
            <span className="cursor-pointer hover:underline hidden sm:inline">
              Chăm sóc khách hàng
            </span>
          </div>
        </div>
      </div>

      <header className="bg-white shadow-sm sticky top-0 z-40">
        <div className="container mx-auto px-4 py-3 md:py-4">
          <div className="flex items-center justify-between gap-4">
            <button
              className="md:hidden text-gray-700"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu size={24} />
            </button>
            <div className="text-2xl md:text-3xl font-extrabold text-[#ff4488] tracking-tighter flex-shrink-0 cursor-pointer text-center md:text-left">
              JAPANA
              <span className="text-[10px] md:text-sm font-light text-black block -mt-1 tracking-normal">
                Siêu thị Nhật Bản
              </span>
            </div>
            <div className="hidden md:block flex-grow max-w-2xl relative mx-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Tìm kiếm sản phẩm chăm sóc sức khỏe..."
                  className="w-full border-2 border-[#ff4488] rounded-full py-2 pl-5 pr-12 focus:outline-none text-sm"
                />
                <button className="absolute right-0 top-0 h-full bg-[#ff4488] text-white px-6 rounded-r-full hover:bg-[#e03070] transition-colors">
                  <Search size={20} />
                </button>
              </div>
              <div className="absolute top-full left-0 mt-1 text-[11px] text-gray-500 flex space-x-3 overflow-hidden whitespace-nowrap w-full">
                {TRENDING_KEYWORDS.slice(0, 5).map((kw, i) => (
                  <a
                    key={i}
                    href="#"
                    className="hover:text-[#ff4488] transition-colors"
                  >
                    {kw}
                  </a>
                ))}
              </div>
            </div>
            <div className="flex items-center space-x-4 md:space-x-6 flex-shrink-0 text-gray-700">
              <div className="flex flex-col items-center cursor-pointer hover:text-[#ff4488] group">
                <User size={24} />
                <span className="text-[10px] mt-1">Tài khoản</span>
              </div>
              <div className="flex flex-col items-center cursor-pointer hover:text-[#ff4488] group relative">
                <ShoppingCart size={24} />
                <span className="absolute -top-1 -right-2 bg-[#ff4488] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                  3
                </span>
                <span className="text-[10px] mt-1 hidden md:block">
                  Giỏ hàng
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="hidden md:block border-t border-gray-100 bg-white">
          <div className="container mx-auto px-4">
            <nav className="flex space-x-6 overflow-x-auto py-3 text-sm font-medium text-gray-700 scrollbar-hide">
              <div className="flex items-center space-x-2 text-[#ff4488] pr-4 border-r border-gray-200 cursor-pointer hover:bg-gray-50 px-2 rounded">
                <Menu size={18} />
                <span className="font-bold">DANH MỤC</span>
              </div>
              {MENU_ITEMS.map((item, i) => (
                <a
                  key={i}
                  href="#"
                  className="whitespace-nowrap hover:text-[#ff4488] transition-colors py-1"
                >
                  {item}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="container mx-auto px-4 py-4">
        <div className="grid grid-cols-12 gap-4 h-auto md:h-[350px]">
          <div className="col-span-12 lg:col-span-8 relative rounded-lg overflow-hidden group h-[200px] md:h-full shadow-sm">
            {HERO_SLIDES.map((slide, index) => (
              <div
                key={slide.id}
                className={`absolute inset-0 transition-opacity duration-700 flex items-center justify-center text-center ${
                  index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
                }`}
              >
                <img
                  src={slide.img}
                  alt={slide.title}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="relative z-10 bg-black/30 p-4 md:p-8 rounded-xl backdrop-blur-sm text-white max-w-[80%]">
                  <h2 className="text-xl md:text-3xl font-bold mb-2 md:mb-4">
                    {slide.title}
                  </h2>
                  <button className="bg-[#ff4488] text-white px-4 py-1.5 md:px-6 md:py-2 text-sm md:text-base rounded-full hover:bg-[#e03070] shadow-lg transform hover:scale-105 transition-transform">
                    Xem ngay
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="hidden lg:flex lg:col-span-4 flex-col gap-4 h-full">
            <div className="flex-1 bg-gradient-to-br from-blue-50 to-white rounded-lg flex items-center justify-center p-4 border border-blue-100 cursor-pointer hover:shadow-md transition-shadow group">
              <div className="text-center">
                <Truck className="text-blue-600 mx-auto" size={24} />
                <h3 className="font-bold text-gray-800 text-lg">
                  Giao nhanh 2H
                </h3>
                <p className="text-xs text-gray-500">Nội thành TP.HCM</p>
              </div>
            </div>
            <div className="flex-1 bg-gradient-to-br from-pink-50 to-white rounded-lg flex items-center justify-center p-4 border border-pink-100 cursor-pointer hover:shadow-md transition-shadow group">
              <div className="text-center">
                <Gift className="text-[#ff4488] mx-auto" size={24} />
                <h3 className="font-bold text-gray-800 text-lg">Bạn mới?</h3>
                <p className="text-xl text-[#ff4488] font-bold mt-1">
                  Giảm 50K
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Icons */}
      <div className="container mx-auto px-4 py-4 md:py-6">
        <div className="bg-white rounded-lg shadow-sm p-4 md:p-6">
          <div className="grid grid-cols-3 md:grid-cols-6 gap-y-6 gap-x-2">
            {CATEGORY_ICONS.map((cat, i) => (
              <div
                key={i}
                className="flex flex-col items-center text-center cursor-pointer group"
              >
                <div className="w-12 h-12 md:w-14 md:h-14 bg-gray-50 border border-gray-100 rounded-2xl flex items-center justify-center text-2xl mb-2 group-hover:bg-[#ff4488]/10 group-hover:border-[#ff4488]/30 transition-all shadow-sm group-hover:shadow">
                  {cat.icon}
                </div>
                <span className="text-[11px] md:text-sm font-medium text-gray-600 group-hover:text-[#ff4488] leading-tight px-1">
                  {cat.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* BLOCK: TOP SẢN PHẨM NỔI BẬT (MỚI - SỬ DỤNG SẢN PHẨM TỪ LINK) */}
      <div className="container mx-auto px-4 mb-8">
        <SectionHeader title="Sản phẩm bán chạy nhất" />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4">
          {/* Lấy 6 sản phẩm đầu tiên từ danh sách ưu tiên làm "Best Sellers" */}
          {PRIORITY_PRODUCTS.slice(0, 6).map((item, i) => (
            <ProductCard
              key={i}
              name={item.name}
              price={item.price}
              imageColor="bg-yellow-50"
              isHot={true} // Đánh dấu HOT
            />
          ))}
        </div>
      </div>

      {/* BLOCK: FLASH SALE (CẬP NHẬT DỮ LIỆU THẬT) */}
      <div className="container mx-auto px-4 mb-8">
        <div className="bg-white rounded-lg shadow-sm overflow-hidden border border-[#ff4488]/30">
          <div className="bg-[#ff4488] p-3 md:p-4 flex flex-col md:flex-row justify-between items-center text-white relative">
            <div className="absolute inset-0 bg-gradient-to-r from-[#ff4488] to-pink-500 opacity-90"></div>
            <div className="flex items-center space-x-4 mb-2 md:mb-0 relative z-10">
              <div className="flex items-center gap-2">
                <div className="bg-white text-[#ff4488] p-1 rounded-full">
                  <Clock size={20} className="animate-pulse" />
                </div>
                <span className="font-black text-xl md:text-2xl italic tracking-wider">
                  FLASH SALE
                </span>
              </div>
              <div className="hidden md:flex items-center space-x-2 bg-black/20 px-3 py-1 rounded-lg backdrop-blur-sm border border-white/10">
                <span className="text-xs font-medium uppercase">
                  Kết thúc trong:
                </span>
                <Countdown />
              </div>
            </div>
            <a
              href="#"
              className="relative z-10 text-xs md:text-sm font-medium hover:text-yellow-200 flex items-center bg-white/20 px-3 py-1 rounded-full transition-colors"
            >
              Xem tất cả <ChevronRight size={14} />
            </a>
          </div>

          <div className="p-4 overflow-x-auto scrollbar-hide">
            <div className="flex space-x-4 min-w-[800px] pb-2">
              {/* Sử dụng danh sách FLASH_SALE_ITEMS lọc từ danh sách gốc */}
              {FLASH_SALE_ITEMS.map((item, i) => (
                <div key={i} className="w-40 md:w-48 flex-shrink-0">
                  <ProductCard
                    name={item.name}
                    price={item.price}
                    oldPrice="1.000.000"
                    discount={Math.floor(Math.random() * 20) + 10}
                    isFlashSale={true}
                    soldQty={Math.floor(Math.random() * 50) + 10}
                    imageColor="bg-pink-50"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* BLOCK: COLLAGEN (CẬP NHẬT DỮ LIỆU THẬT) */}
      <div className="container mx-auto px-4 space-y-12 pb-8">
        <section>
          <div className="mb-4 rounded-lg overflow-hidden shadow-sm">
            <img
              src="https://placehold.co/1200x250/ffe4e6/ff4488?text=Collagen+Nhật+Bản+Chính+Hãng"
              alt="Banner"
              className="w-full object-cover h-32 md:h-52 transform hover:scale-105 transition-transform duration-700"
            />
          </div>
          <SectionHeader title="Collagen Nhật Bản" />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4">
            {/* Sử dụng COLLAGEN_ITEMS */}
            {COLLAGEN_ITEMS.slice(0, 6).map((item, i) => (
              <ProductCard
                key={i}
                name={item.name}
                price={item.price}
                imageColor="bg-pink-50"
              />
            ))}
            {/* Nếu thiếu sản phẩm thì bù dummy */}
            {COLLAGEN_ITEMS.length < 6 &&
              [1, 2].map((i) => (
                <ProductCard
                  key={`dummy-${i}`}
                  name="Collagen Nhật Bản (Đang cập nhật)"
                  price="900.000"
                  imageColor="bg-gray-50"
                />
              ))}
          </div>
        </section>

        {/* BLOCK: NMN (CẬP NHẬT DỮ LIỆU THẬT) */}
        <section>
          <div className="mb-4 rounded-lg overflow-hidden shadow-sm">
            <img
              src="https://placehold.co/1200x250/e0f2fe/2563eb?text=NMN+Tế+Bào+Gốc+Trẻ+Hóa"
              alt="Banner"
              className="w-full object-cover h-32 md:h-52 transform hover:scale-105 transition-transform duration-700"
            />
          </div>
          <SectionHeader title="NMN - Bí quyết trường thọ" />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4">
            {NMN_ITEMS.slice(0, 6).map((item, i) => (
              <ProductCard
                key={i}
                name={item.name}
                price={item.price}
                imageColor="bg-blue-50"
              />
            ))}
            {NMN_ITEMS.length < 6 &&
              [1, 2, 3].map((i) => (
                <ProductCard
                  key={`dummy-${i}`}
                  name="Viên uống NMN (Đang cập nhật)"
                  price="3.000.000"
                  imageColor="bg-gray-50"
                />
              ))}
          </div>
        </section>

        {/* Grid chia đôi: Sức khỏe & Sâm (CẬP NHẬT DỮ LIỆU THẬT) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Cột Trái: Sức khỏe (Tim mạch, Tiểu đường, Gan) */}
          <div className="flex flex-col h-full">
            <SectionHeader title="Chăm sóc sức khỏe" />
            <div className="space-y-4 flex-grow">
              <div className="bg-gradient-to-br from-pink-50 to-white p-4 rounded-lg border border-pink-100 shadow-sm h-full">
                <div className="flex justify-between items-center mb-3">
                  <h4 className="font-bold text-[#ff4488] flex items-center gap-2">
                    <ShieldCheck size={18} /> Chuyên sâu (Gan - Não - Tim mạch)
                  </h4>
                  <a
                    href="#"
                    className="text-xs text-[#ff4488] hover:underline"
                  >
                    Xem thêm
                  </a>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {HEALTH_ITEMS.slice(0, 6).map((item, i) => (
                    <ProductCard
                      key={i}
                      name={item.name}
                      price={item.price}
                      imageColor="bg-white"
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Cột Phải: Sâm & Khác */}
          <div className="flex flex-col h-full">
            <SectionHeader title="Sâm & Bổ dưỡng" />
            <div className="space-y-4 flex-grow">
              <div className="bg-gradient-to-br from-purple-50 to-white p-4 rounded-lg border border-purple-100 shadow-sm h-full">
                <div className="flex justify-between items-center mb-3">
                  <h4 className="font-bold text-purple-700 flex items-center gap-2">
                    <Star size={18} /> Ginseng House & Khác
                  </h4>
                  <a
                    href="#"
                    className="text-xs text-purple-500 hover:underline"
                  >
                    Xem thêm
                  </a>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {/* Kết hợp Sâm và các sản phẩm còn lại */}
                  {[...GINSENG_ITEMS, ...HEALTH_ITEMS.slice(6, 9)]
                    .slice(0, 6)
                    .map((item, i) => (
                      <ProductCard
                        key={i}
                        name={item.name}
                        price={item.price}
                        imageColor="bg-white"
                      />
                    ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Block Lifestyle */}
        <section>
          <SectionHeader title="Phong cách sống Nhật Bản" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-gray-50 rounded-lg p-5 flex flex-col hover:shadow-md transition-shadow border border-gray-200">
              <h3 className="font-bold mb-3 text-lg text-gray-800">
                Thiết bị bếp
              </h3>
              <div className="flex-grow bg-white rounded-lg flex items-center justify-center h-40 mb-4 shadow-inner">
                <img
                  src="https://placehold.co/200x150/fff/ccc?text=Noi+Com+Tiger"
                  alt="Nồi cơm"
                  className="max-h-full"
                />
              </div>
              <button className="w-full border border-gray-400 py-2 rounded text-sm font-medium hover:bg-black hover:text-white transition-colors">
                Khám phá
              </button>
            </div>
            <div className="bg-gray-50 rounded-lg p-5 flex flex-col hover:shadow-md transition-shadow border border-gray-200">
              <h3 className="font-bold mb-3 text-lg text-gray-800">
                Hương đạo & Trầm
              </h3>
              <div className="flex-grow bg-white rounded-lg flex items-center justify-center h-40 mb-4 shadow-inner">
                <img
                  src="https://placehold.co/200x150/fff/ccc?text=Tram+Huong"
                  alt="Trầm hương"
                  className="max-h-full"
                />
              </div>
              <button className="w-full border border-gray-400 py-2 rounded text-sm font-medium hover:bg-black hover:text-white transition-colors">
                Khám phá
              </button>
            </div>
            <div className="bg-gray-50 rounded-lg p-5 flex flex-col hover:shadow-md transition-shadow border border-gray-200">
              <h3 className="font-bold mb-3 text-lg text-gray-800">
                Tinh hoa Sake
              </h3>
              <div className="flex-grow bg-white rounded-lg flex items-center justify-center h-40 mb-4 shadow-inner">
                <img
                  src="https://placehold.co/200x150/fff/ccc?text=Sake+Vay+Vang"
                  alt="Sake"
                  className="max-h-full"
                />
              </div>
              <button className="w-full border border-gray-400 py-2 rounded text-sm font-medium hover:bg-black hover:text-white transition-colors">
                Khám phá
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* BLOCK THƯƠNG HIỆU NỔI BẬT */}
      <div className="bg-white py-12 border-t border-gray-200">
        <div className="container mx-auto px-4">
          <div className="mb-8 rounded-xl overflow-hidden shadow-sm relative group">
            <img
              src="https://placehold.co/1200x300/fecaca/ff4488?text=Ưu+đãi+thương+hiệu+-+Chạm+deal+yêu+kiều"
              alt="Banner Thương Hiệu"
              className="w-full object-cover h-40 md:h-64"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end p-6">
              <h2 className="text-white font-bold text-2xl md:text-3xl uppercase tracking-wider drop-shadow-md">
                Ưu đãi thương hiệu - Chạm deal yêu kiều
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {FEATURED_BRANDS.map((brand, i) => (
              <div
                key={i}
                className="flex flex-col bg-white border border-gray-100 rounded-lg p-4 hover:shadow-lg hover:border-[#ff4488]/50 transition-all duration-300 group"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center border border-gray-200 group-hover:bg-pink-50 group-hover:border-pink-100 transition-colors">
                    <Tag
                      size={20}
                      className="text-gray-400 group-hover:text-[#ff4488]"
                    />
                  </div>
                  <h3 className="font-bold text-gray-800 text-lg group-hover:text-[#ff4488] transition-colors">
                    {brand.name}
                  </h3>
                </div>
                <div className="mt-auto">
                  <p className="text-sm text-gray-500 italic line-clamp-2 border-l-2 border-[#ff4488]/30 pl-2">
                    "{brand.slogan}"
                  </p>
                </div>
                <div className="mt-3 pt-3 border-t border-gray-50 flex justify-between items-center text-xs text-gray-400 group-hover:text-[#ff4488]">
                  <span>Xem sản phẩm</span>
                  <ChevronRight size={14} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-gray-100 py-10">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl md:text-2xl font-bold text-gray-800 uppercase flex items-center gap-2">
              <FileText className="text-[#ff4488]" /> Cẩm nang sức khỏe
            </h2>
            <a
              href="#"
              className="text-sm text-gray-600 hover:text-[#ff4488] underline"
            >
              Xem tất cả bài viết
            </a>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {NEWS_LIST.map((news, i) => (
              <NewsCard key={i} {...news} />
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white py-8 border-t border-gray-200">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-4 md:grid-cols-8 gap-4 opacity-60">
            {BRAND_LIST_SIMPLE.map((brand, i) => (
              <div
                key={i}
                className="flex items-center justify-center p-2 border border-gray-100 rounded bg-gray-50 text-xs text-center font-bold text-gray-500"
              >
                {brand}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white border-t border-gray-100 py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {TRUST_BADGES.map((item, i) => (
              <div key={i} className="flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-pink-50 text-[#ff4488] rounded-full flex items-center justify-center mb-3">
                  {item.icon}
                </div>
                <span className="text-sm font-semibold text-gray-700">
                  {item.text}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <footer className="bg-gray-900 text-gray-300 pt-12 pb-6 text-sm">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="text-2xl font-extrabold text-white mb-4 tracking-tighter">
                JAPANA<span className="text-[#ff4488]">.VN</span>
              </div>
              <p className="mb-4 text-xs leading-relaxed text-gray-400">
                Siêu thị Nhật Bản Japana - Nơi hội tụ các sản phẩm chăm sóc sức
                khỏe và sắc đẹp chính hãng từ Nhật Bản. Cam kết hoàn tiền 200%
                nếu phát hiện hàng giả.
              </p>
              <div className="flex items-start space-x-2 mb-2 text-xs">
                <MapPin
                  size={16}
                  className="mt-1 flex-shrink-0 text-[#ff4488]"
                />
                <span>
                  Tầng 1, Tòa nhà Indochina Park Tower, Số 04 Nguyễn Đình Chiểu,
                  P. Đa Kao, Q.1, TP.HCM
                </span>
              </div>
            </div>
            <div>
              <h3 className="text-white font-bold text-base mb-4 uppercase border-b border-gray-800 pb-2 inline-block">
                Hỗ trợ khách hàng
              </h3>
              <ul className="space-y-2 text-xs md:text-sm">
                <li>
                  <a
                    href="#"
                    className="hover:text-[#ff4488] transition-colors"
                  >
                    Hướng dẫn mua hàng
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-[#ff4488] transition-colors"
                  >
                    Phương thức thanh toán
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-[#ff4488] transition-colors"
                  >
                    Chính sách vận chuyển
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-[#ff4488] transition-colors"
                  >
                    Chính sách đổi trả
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-[#ff4488] transition-colors"
                  >
                    Bảo mật thông tin
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-bold text-base mb-4 uppercase border-b border-gray-800 pb-2 inline-block">
                Liên hệ
              </h3>
              <div className="flex items-center space-x-2 mb-3">
                <Phone size={20} className="text-[#ff4488]" />
                <div>
                  <span className="font-bold text-white text-lg block">
                    1900 123 456
                  </span>
                  <span className="text-[10px] text-gray-500">
                    8:00 - 21:00 (T2 - CN)
                  </span>
                </div>
              </div>
              <p className="mb-4 text-sm">Email: cskh@japana.vn</p>
              <h4 className="text-white font-bold mb-3 uppercase text-xs">
                Kết nối với chúng tôi
              </h4>
              <div className="flex space-x-3">
                <div className="w-8 h-8 bg-[#1877f2] rounded flex items-center justify-center text-white cursor-pointer hover:opacity-80">
                  F
                </div>
                <div className="w-8 h-8 bg-[#ff0000] rounded flex items-center justify-center text-white cursor-pointer hover:opacity-80">
                  Y
                </div>
                <div className="w-8 h-8 bg-gradient-to-tr from-yellow-400 to-purple-600 rounded flex items-center justify-center text-white cursor-pointer hover:opacity-80">
                  I
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-white font-bold text-base mb-4 uppercase border-b border-gray-800 pb-2 inline-block">
                Tải ứng dụng
              </h3>
              <div className="flex flex-row md:flex-col gap-2">
                <div className="bg-gray-800 p-2 rounded text-center cursor-pointer border border-gray-700 hover:border-gray-500 flex items-center justify-center gap-2">
                  <span className="text-xs">App Store</span>
                </div>
                <div className="bg-gray-800 p-2 rounded text-center cursor-pointer border border-gray-700 hover:border-gray-500 flex items-center justify-center gap-2">
                  <span className="text-xs">Google Play</span>
                </div>
              </div>
              <div className="mt-6">
                <p className="text-xs text-gray-500 mb-2">
                  Chấp nhận thanh toán:
                </p>
                <div className="flex space-x-2 opacity-70">
                  <div className="w-10 h-6 bg-white rounded"></div>
                  <div className="w-10 h-6 bg-white rounded"></div>
                  <div className="w-10 h-6 bg-white rounded"></div>
                </div>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-6 text-center text-xs text-gray-600">
            <p className="mb-1">Công ty Cổ phần Japana Việt Nam</p>
            <p>© 2024 Japana. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
