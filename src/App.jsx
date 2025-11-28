import { useState } from 'react'
import UserCard from './components/UserCard'
import ProductCard from './components/ProductCard'

function App() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const users = [
    {
      id: 1,
      name: 'นัฐวัฒน์ ขุ้ยแขก',
      role: 'Owner',
      email: 'bossntw11@gmail.com',
      phone: '080-912-0848',
      image: 'https://scontent.fkdt1-1.fna.fbcdn.net/v/t39.30808-6/574582140_122144897690673665_9014497104202862103_n.jpg?_nc_cat=103&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeF9fffeWLaJ8MlP_2H6hfhBA5L8R_eZ7OEDkvxH95ns4Tv_Pny7g24AH7hkahidKPUvYj5XeXgrB7TfkFk1RnF1&_nc_ohc=5bJunYFszlUQ7kNvwF6tKhG&_nc_oc=AdlfTnx15yfD_orJAd5bYBn184fmDPIrX8l8sev1ti8jLxWwR8dKQjyG4haf5qHG26D7PFYOtcxf7QjDBmWCi4Ii&_nc_zt=23&_nc_ht=scontent.fkdt1-1.fna&_nc_gid=S1DZzp1KtWIfUtzypWrMXA&oh=00_AfieTY24rOcoEK5Qzz3N69cYu_f8VHdHPapK20kMc9tvQA&oe=692F0E00'
    }
  ];

  const products = [
    {
      id: 1,
      name: 'TURBOCHARGER R-SPEC',
      price: 59900,
      category: 'ENGINE',
      description: 'เพิ่มแรงม้าสูงสุดด้วยเทอร์โบคุณภาพสูง',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWtJQwqjn0GTYevZgadDq5XB47kr57YmtwAg&s'
    },
    {
      id: 2,
      name: 'TITANIUM EXHAUST SYSTEM',
      price: 49000,
      category: 'ENGINE',
      description: 'ท่อไอเสียไทเทเนียม เสียงทุ้มดุดัน',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQC6kgNgWypRCn4wIHYEtAZgEdhKCGZbZbKdg&s'
    },
    {
      id: 3,
      name: 'COLD AIR INTAKE Z10',
      price: 12500,
      category: 'ENGINE',
      description: 'ชุดท่อไอดีแบบเย็น เพิ่มการตอบสนองของเครื่องยนต์',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTa_Y5lZKBRo6T0Ie5khMDAoUZdn0O-nSj56Q&s'
    },
    {
      id: 4,
      name: 'CARBON SPOILER GT WING',
      price: 44900,
      category: 'BODY KIT',
      description: 'ปีกหลังคาร์บอนไฟเบอร์แท้ น้ำหนักเบา แรงกดสูง',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXSLaEeLHyepmjq3_mplbt-_kgR-AzzqBkVQ&s'
    },
    {
      id: 5,
      name: 'FRONT LIP SKIRT GT-R',
      price: 15900,
      category: 'BODY KIT',
      description: 'สเกิร์ตหน้าช่วยเพิ่ม Aerodynamics และความดุดัน',
      image: 'https://stillen.com/cdn/shop/products/stillen-front-lip-nissan-gtr-gtrkb12822-img001_2503ea69-a2d6-4dd0-978b-fd9bb9a88949_2160x.jpg?v=1753821300'
    },
    {
      id: 6,
      name: 'CARBON FIBER BONNET',
      price: 35000,
      category: 'BODY KIT',
      description: 'ฝากระโปรงคาร์บอน ลดน้ำหนักตัวรถ',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkJQ4ljKBWYQAA3v1-M_vnqJCzdGU26SiJJQ&s'
    },
    {
      id: 7,
      name: 'RACING BUCKET SEAT',
      price: 24900,
      category: 'INTERIOR',
      description: 'เบาะนั่งบัคเก็ตซีท โอบกระชับทุกโค้ง',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR26T90CiDDdqRfLMR2l1ok2wTarLmTmNh_QQ&s'
    },
    {
      id: 8,
      name: 'RACING STEERING WHEEL',
      price: 18500,
      category: 'INTERIOR',
      description: 'พวงมาลัยหนังกลับดีไซน์ Racing Grip กระชับมือ',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIvE4X3-26k7kESL1Jx-nF96Roh2RGM23ccQ&s'
    },
    {
      id: 9,
      name: 'DIGITAL GAUGE SET',
      price: 11000,
      category: 'INTERIOR',
      description: 'ชุดเกจวัดดิจิทัล แสดงผลความเร็วและอุณหภูมิต่างๆ',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5nUAsv0x9tahkTyPtbCWKfroUgMQa42rk8A&s'
    },
    {
      id: 10,
      name: 'SPORT BRAKE CALIPER',
      price: 32000,
      category: 'BRAKE/SUSPENSION',
      description: 'ชุดเบรกประสิทธิภาพสูง ระยะเบรกสั้นลง',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMmw5s_LrfwKZVszUT5NQgwPDQqaCs_yxIIw&s'
    },
    {
      id: 11,
      name: 'ADJUSTABLE COILOVER Z-R',
      price: 39500,
      category: 'BRAKE/SUSPENSION',
      description: 'ชุดโช้ค Coilover ปรับระดับความหนืดและความสูงได้',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnt1JdkdDJn3NwTIxMudcpLlItC3A3C08LWA&s'
    },
    {
      id: 12,
      name: 'FORGED WHEEL 18" Z400',
      price: 8990,
      category: 'WHEEL',
      description: 'ล้อ Forged แข็งแรงทนทาน น้ำหนักเบาพิเศษ',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR37a_rtmeyxLXCpxsG_yYuscMAPskok1VLYA&s'
    }
  ];

  const categories = ['All', ...new Set(products.map(p => p.category))];

  const filteredProducts = selectedCategory === 'All'
    ? products
    : products.filter(p => p.category === selectedCategory);

  return (
    <div className="container my-5">
      
      <div className="header-speed text-center-force mb-5">
        <h1 className="display-3">BOSS NITRO SHOP 🏁</h1>
        <p className="lead">The best performance parts for your ride.</p>
      </div>

      <section className="mb-5">
        <h2 className="mb-4 text-white">⚙️ OUR SPEED CREW</h2>
        <div className="row d-flex justify-content-center">
          {users.map((user) => (
            <UserCard {...user} />
          ))}
        </div>
      </section>

      <section>
        <div className="mb-4">
          <h2 className="mb-3 text-white">🔥 PERFORMANCE PARTS</h2>
          <div className="btn-group" role="group">
            {categories.map(category => (
              <button
                key={category}
                type="button"
                className={`btn ${
                  selectedCategory === category 
                    ? 'btn-danger' 
                    : 'btn-outline-danger'
                }`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="row">
          {filteredProducts.map(product => (
            <ProductCard {...product} />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="alert alert-info">
            ไม่มีสินค้าในหมวดหมู่นี้
          </div>
        )}
      </section>
      <footer className="text-center py-4 mt-5 border-top border-secondary">
        <p className="mb-1 small text-white">
          &copy; 2025 BOSS NITRO SHOP. All rights reserved.
        </p>
        <p className="mb-0 small text-white">
          Design inspired by speed and performance. Keep Racing! 💨
        </p>
      </footer>
    </div>
  )
}

export default App