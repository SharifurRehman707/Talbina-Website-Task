
import React, { useState } from 'react';

// --- Types ---
interface Product {
  id: number;
  title: string;
  price: number;
  originalPrice: number;
  rating: number;
  image: string;
}

interface Benefit {
  title: string;
  description: string;
  icon: string;
}

interface Testimonial {
  name: string;
  review: string;
  rating: number;
}

interface FAQItem {
  question: string;
  answer: string;
}

// --- Components ---

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 bg-cream/90 backdrop-blur-md border-b border-emerald-900/10 py-4 px-6 md:px-12 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="w-10 h-10 bg-emerald-900 rounded-full flex items-center justify-center">
          <span className="text-gold font-serif text-xl font-bold">N</span>
        </div>
        <span className="text-2xl font-serif font-bold text-emerald-900 tracking-tight hidden sm:block">NOURISH</span>
      </div>
      
      <div className="hidden md:flex items-center gap-8 text-emerald-900 font-medium text-sm tracking-wide">
        <a href="#home" className="hover:text-gold transition-colors">Home</a>
        <a href="#shop" className="hover:text-gold transition-colors">Shop</a>
        <a href="#benefits" className="hover:text-gold transition-colors">Benefits</a>
        <a href="#recipe" className="hover:text-gold transition-colors">Recipe</a>
        <a href="#faq" className="hover:text-gold transition-colors">FAQ</a>
      </div>

      <button className="bg-emerald-900 text-white px-6 py-2 rounded-full font-medium text-sm hover:bg-emerald-800 transition-all shadow-lg shadow-emerald-900/20 active:scale-95">
        Order Now
      </button>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="py-16 md:py-24 px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
      <div className="space-y-8 animate-fade-in">
        <div className="space-y-4">
          <span className="text-gold font-medium tracking-[0.2em] text-xs uppercase">Nature's Healing Secret</span>
          <h1 className="text-5xl md:text-7xl font-serif text-emerald-900 leading-tight">
            The Purest <br />
            <span className="italic">Talbina</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-lg leading-relaxed">
            Experience the prophetic superfood made from sun-ripened organic barley. A wholesome blend of nutrition and tradition for your modern lifestyle.
          </p>
          <p className="text-xl font-medium text-emerald-800 italic" dir="rtl">
            خالص تلبینہ - سکونِ قلب اور بہترین توانائی کا ذریعہ۔
          </p>
        </div>
        <div className="flex flex-wrap gap-4">
          <button className="bg-emerald-900 text-white px-8 py-4 rounded-md font-bold text-sm tracking-widest hover:bg-emerald-800 transition-all">SHOP NOW</button>
          <button className="border-2 border-emerald-900 text-emerald-900 px-8 py-4 rounded-md font-bold text-sm tracking-widest hover:bg-emerald-900 hover:text-white transition-all">OUR STORY</button>
        </div>
      </div>
      <div className="relative group">
        <div className="absolute inset-0 bg-gold/10 rounded-full blur-3xl group-hover:bg-gold/20 transition-all duration-700"></div>
        <img 
          src="https://picsum.photos/seed/talbina_hero/800/800" 
          alt="Premium Talbina Pack" 
          className="relative rounded-2xl shadow-2xl z-10 w-full object-cover transform hover:scale-[1.02] transition-transform duration-500"
        />
      </div>
    </section>
  );
};

const Categories = () => {
  const categories = [
    { name: 'Powder', icon: 'fa-bowl-rice' },
    { name: 'Packs', icon: 'fa-box-open' },
    { name: 'Offers', icon: 'fa-percent' },
    { name: 'Bundles', icon: 'fa-layer-group' },
    { name: 'Best Sellers', icon: 'fa-crown' }
  ];
  return (
    <section className="py-12 bg-white/50 border-y border-emerald-900/5">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-5 gap-8">
        {categories.map((cat, idx) => (
          <div key={idx} className="flex flex-col items-center gap-3 group cursor-pointer">
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-cream border border-gold/20 flex items-center justify-center text-emerald-900 text-xl group-hover:bg-emerald-900 group-hover:text-gold transition-all duration-300">
              <i className={`fa-solid ${cat.icon}`}></i>
            </div>
            <span className="font-medium text-sm text-emerald-900 tracking-wide uppercase">{cat.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

const ProductGrid = () => {
  const products: Product[] = [
    { id: 1, title: 'Original Barely Powder (500g)', price: 1250, originalPrice: 1500, rating: 5, image: 'https://picsum.photos/seed/p1/400/500' },
    { id: 2, title: 'Honey & Nut Infused Pack', price: 1800, originalPrice: 2200, rating: 4, image: 'https://picsum.photos/seed/p2/400/500' },
    { id: 3, title: 'Family Bundle (3kg)', price: 6500, originalPrice: 7500, rating: 5, image: 'https://picsum.photos/seed/p3/400/500' },
    { id: 4, title: 'Energy Booster Blend', price: 2100, originalPrice: 2500, rating: 5, image: 'https://picsum.photos/seed/p4/400/500' },
  ];

  return (
    <section id="shop" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="text-center mb-16 space-y-2">
        <h2 className="text-4xl font-serif text-emerald-900">Our Best Sellers</h2>
        <div className="w-20 h-1 bg-gold mx-auto rounded-full"></div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {products.map((p) => (
          <div key={p.id} className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100 flex flex-col">
            <div className="relative overflow-hidden aspect-[4/5]">
              <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute top-4 right-4 bg-white/90 px-2 py-1 rounded text-[10px] font-bold text-emerald-900 tracking-tighter">POPULAR</div>
            </div>
            <div className="p-6 flex flex-col flex-grow space-y-3">
              <div className="flex gap-1 text-gold text-xs">
                {[...Array(5)].map((_, i) => (
                  <i key={i} className={`fa-solid fa-star ${i < p.rating ? '' : 'opacity-30'}`}></i>
                ))}
              </div>
              <h3 className="font-serif text-lg text-emerald-900 leading-tight group-hover:text-gold transition-colors">{p.title}</h3>
              <div className="mt-auto flex items-center justify-between gap-4">
                <div className="flex flex-col">
                  <span className="text-gray-400 line-through text-xs font-medium">Rs. {p.originalPrice}</span>
                  <span className="text-xl font-bold text-emerald-900">Rs. {p.price}</span>
                </div>
                <button className="bg-emerald-900 text-white w-10 h-10 rounded-full flex items-center justify-center hover:bg-gold transition-colors shadow-lg shadow-emerald-900/10">
                  <i className="fa-solid fa-cart-shopping text-sm"></i>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const Benefits = () => {
  const items: Benefit[] = [
    { title: 'Sustained Energy', description: 'Complex carbs for long-lasting stamina.', icon: 'fa-bolt' },
    { title: 'Better Digestion', description: 'High fiber content for a healthy gut.', icon: 'fa-leaf' },
    { title: 'Sunnah Recommended', description: 'A prophetic remedy for heart and mind.', icon: 'fa-hands-praying' },
    { title: 'Mental Wellness', description: 'Calms anxiety and boosts your mood.', icon: 'fa-brain' },
    { title: '100% Organic', description: 'No preservatives, pure stone-ground barley.', icon: 'fa-wheat-awn' },
    { title: 'Immunity Boost', description: 'Rich in essential minerals and vitamins.', icon: 'fa-shield-halved' },
  ];

  return (
    <section id="benefits" className="bg-emerald-900 py-24 px-6 md:px-12 text-white">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <span className="text-gold tracking-widest uppercase text-xs">Why Choose Nourish</span>
          <h2 className="text-4xl font-serif mt-2">The Golden Seal of Health</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {items.map((benefit, idx) => (
            <div key={idx} className="flex gap-6 group">
              <div className="flex-shrink-0 w-14 h-14 rounded-lg bg-emerald-800 flex items-center justify-center text-gold border border-gold/20 group-hover:bg-gold group-hover:text-emerald-900 transition-all">
                <i className={`fa-solid ${benefit.icon} text-2xl`}></i>
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-serif">{benefit.title}</h3>
                <p className="text-emerald-100/70 text-sm leading-relaxed">{benefit.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const AboutSection = () => {
  return (
    <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
      <div className="relative">
        <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-gold"></div>
        <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-2 border-r-2 border-gold"></div>
        <img 
          src="https://picsum.photos/seed/dish/700/800" 
          alt="Prepared Talbina Dish" 
          className="rounded-lg shadow-2xl relative z-10"
        />
      </div>
      <div className="space-y-8">
        <h2 className="text-4xl font-serif text-emerald-900">What is Talbina?</h2>
        <p className="text-gray-600 leading-relaxed text-lg italic">
          "The Talbina gives rest to the heart of the patient and makes it active and relieves some of his sorrow and grief."
        </p>
        <p className="text-gray-600 leading-relaxed">
          Talbina is a soothing, nutritious porridge made from ground barley, milk, and honey. Used for centuries, it is celebrated for its healing properties, high fiber, and richness in selenium, magnesium, and phosphorus.
        </p>
        <div className="space-y-4 pt-4 border-t border-gray-100">
          <h4 className="font-bold text-emerald-900 text-sm tracking-widest uppercase">Pure Ingredients</h4>
          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {['Whole Barley', 'Raw Honey', 'Pure Milk'].map((ing, i) => (
              <li key={i} className="flex items-center gap-2 text-emerald-900 font-medium">
                <i className="fa-solid fa-check text-gold text-xs"></i>
                {ing}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

const Recipe = () => {
  const steps = [
    { title: 'Whisk', desc: 'Mix 2 tbsp of Nourish powder with 1 cup of milk.', icon: 'fa-spoon' },
    { title: 'Simmer', desc: 'Cook over low heat while stirring constantly.', icon: 'fa-fire-burner' },
    { title: 'Thicken', desc: 'Allow it to simmer until it reaches a thick consistency.', icon: 'fa-clock' },
    { title: 'Garnish', desc: 'Add honey and nuts for the perfect final touch.', icon: 'fa-bowl-food' },
  ];

  return (
    <section id="recipe" className="py-24 px-6 md:px-12 bg-white">
      <div className="max-w-7xl mx-auto text-center space-y-16">
        <div className="space-y-4">
          <span className="text-gold tracking-[0.3em] uppercase text-xs">The Ritual</span>
          <h2 className="text-4xl font-serif text-emerald-900">How to Prepare</h2>
        </div>
        <div className="relative grid grid-cols-1 md:grid-cols-4 gap-12 recipe-timeline">
          {steps.map((step, idx) => (
            <div key={idx} className="relative z-10 flex flex-col items-center group">
              <div className="w-16 h-16 rounded-full bg-cream border-2 border-gold flex items-center justify-center text-emerald-900 text-2xl group-hover:bg-emerald-900 group-hover:text-gold transition-all duration-300">
                <i className={`fa-solid ${step.icon}`}></i>
              </div>
              <div className="mt-8 space-y-2">
                <h3 className="text-xl font-serif text-emerald-900">{step.title}</h3>
                <p className="text-gray-500 text-sm max-w-[200px] mx-auto leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews: Testimonial[] = [
    { name: 'Ayesha K.', review: 'I started taking Talbina for my energy levels, and the difference is incredible. Nourish quality is superior.', rating: 5 },
    { name: 'Dr. Omar', review: 'As a nutritionist, I recommend this for gut health. This brand maintains excellent hygiene standards.', rating: 5 },
    { name: 'Sarah Ahmed', review: 'My kids love it with dates! It has become our daily breakfast ritual.', rating: 4 },
    { name: 'Bilal Khan', review: 'Authentic taste. Reminds me of my childhood. The packaging is premium and keeps it fresh.', rating: 5 },
  ];

  return (
    <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-serif text-emerald-900">Loved by Families</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {reviews.map((rev, i) => (
          <div key={i} className="bg-cream p-8 rounded-2xl space-y-4 relative">
            <div className="flex text-gold text-[10px] gap-1">
              {[...Array(5)].map((_, j) => (
                <i key={j} className={`fa-solid fa-star ${j < rev.rating ? '' : 'opacity-30'}`}></i>
              ))}
            </div>
            <p className="text-gray-600 italic text-sm leading-relaxed">"{rev.review}"</p>
            <div className="flex items-center justify-between border-t border-emerald-900/5 pt-4">
              <span className="font-serif text-emerald-900 font-bold">{rev.name}</span>
              <span className="bg-emerald-900/10 text-emerald-900 text-[10px] px-2 py-1 rounded-full flex items-center gap-1 font-bold">
                <i className="fa-solid fa-circle-check"></i> VERIFIED
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const Subscription = () => {
  return (
    <section className="mx-6 md:mx-12 max-w-7xl lg:mx-auto bg-emerald-900 rounded-[2rem] py-16 px-8 md:px-24 text-center space-y-8 overflow-hidden relative">
      <div className="absolute -top-24 -left-24 w-64 h-64 bg-gold/10 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-gold/10 rounded-full blur-3xl"></div>
      <h2 className="text-3xl md:text-5xl font-serif text-white relative z-10">Join Our Health Community</h2>
      <p className="text-emerald-100/70 max-w-md mx-auto relative z-10">Subscribe to get 15% off your first order and receive weekly health tips and recipes.</p>
      <div className="max-w-md mx-auto flex flex-col sm:flex-row gap-4 relative z-10">
        <input 
          type="email" 
          placeholder="Your email address" 
          className="flex-grow bg-emerald-800 border border-emerald-700 rounded-md px-6 py-4 text-white placeholder:text-emerald-400 focus:outline-none focus:border-gold transition-colors"
        />
        <button className="bg-gold text-emerald-900 font-bold px-8 py-4 rounded-md hover:bg-gold-light transition-all whitespace-nowrap">SUBSCRIBE</button>
      </div>
    </section>
  );
};

const FAQ = () => {
  const [open, setOpen] = useState<number | null>(0);
  const faqs: FAQItem[] = [
    { question: 'Is Nourish Talbina gluten-free?', answer: 'No, Talbina is made from barley which contains gluten. It is a natural grain but not suitable for those with Celiac disease.' },
    { question: 'What is the shelf life of the powder?', answer: 'Our stone-ground powder stays fresh for up to 6 months in a cool, dry place. We recommend keeping it in the provided airtight pouch.' },
    { question: 'Can I prepare it with water instead of milk?', answer: 'Yes, you can use water, but milk (dairy or almond/oat) provides the traditional creamy texture and higher nutritional value.' },
    { question: 'How often should I eat it?', answer: 'Many customers enjoy it as a daily breakfast, while others take it as a calming evening snack. It is gentle on the stomach and can be eaten daily.' },
    { question: 'Do you ship nationwide?', answer: 'Yes! We deliver across the country within 3-5 business days. International shipping is coming soon.' },
  ];

  return (
    <section id="faq" className="py-24 px-6 md:px-12 max-w-3xl mx-auto space-y-12">
      <div className="text-center space-y-4">
        <h2 className="text-4xl font-serif text-emerald-900">Common Questions</h2>
        <div className="w-16 h-1 bg-gold mx-auto"></div>
      </div>
      <div className="space-y-4">
        {faqs.map((faq, idx) => (
          <div key={idx} className="border-b border-emerald-900/10">
            <button 
              onClick={() => setOpen(open === idx ? null : idx)}
              className="w-full flex items-center justify-between py-6 text-left group"
            >
              <span className={`text-lg font-medium transition-colors ${open === idx ? 'text-gold' : 'text-emerald-900 group-hover:text-gold'}`}>{faq.question}</span>
              <i className={`fa-solid fa-chevron-down text-sm transition-transform ${open === idx ? 'rotate-180 text-gold' : 'text-emerald-300'}`}></i>
            </button>
            <div className={`overflow-hidden transition-all duration-300 ${open === idx ? 'max-h-40 pb-6' : 'max-h-0'}`}>
              <p className="text-gray-500 leading-relaxed text-sm">{faq.answer}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
      <div className="space-y-12">
        <div className="space-y-4">
          <h2 className="text-4xl font-serif text-emerald-900">Connect With Us</h2>
          <p className="text-gray-500 max-w-sm">Have questions about our products or your order? We're here to help you on your health journey.</p>
        </div>
        
        <div className="space-y-8">
          <div className="flex gap-6">
            <div className="text-gold text-2xl w-12"><i className="fa-solid fa-phone"></i></div>
            <div className="space-y-1">
              <h4 className="font-bold text-emerald-900">Phone</h4>
              <p className="text-gray-500">+92 321 4567890</p>
            </div>
          </div>
          <div className="flex gap-6">
            <div className="text-gold text-2xl w-12"><i className="fa-solid fa-envelope"></i></div>
            <div className="space-y-1">
              <h4 className="font-bold text-emerald-900">Email</h4>
              <p className="text-gray-500">hello@nourish.com</p>
            </div>
          </div>
          <div className="flex gap-6">
            <div className="text-gold text-2xl w-12"><i className="fa-solid fa-location-dot"></i></div>
            <div className="space-y-1">
              <h4 className="font-bold text-emerald-900">Our Kitchen</h4>
              <p className="text-gray-500">Suite 42, Organic Park, Karachi, Pakistan</p>
            </div>
          </div>
          <div className="flex gap-6">
            <div className="text-gold text-2xl w-12"><i className="fa-solid fa-clock"></i></div>
            <div className="space-y-1">
              <h4 className="font-bold text-emerald-900">Hours</h4>
              <p className="text-gray-500">Mon - Sat: 9:00 AM - 6:00 PM</p>
            </div>
          </div>
        </div>
      </div>

      <form className="bg-white p-8 md:p-12 rounded-3xl shadow-xl shadow-emerald-900/5 space-y-6 border border-emerald-900/5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-emerald-900 tracking-widest uppercase">Name</label>
            <input type="text" className="w-full bg-cream border-none rounded-md px-4 py-3 focus:ring-2 focus:ring-gold outline-none" placeholder="John Doe" />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-emerald-900 tracking-widest uppercase">Phone</label>
            <input type="tel" className="w-full bg-cream border-none rounded-md px-4 py-3 focus:ring-2 focus:ring-gold outline-none" placeholder="+92 ..." />
          </div>
        </div>
        <div className="space-y-2">
          <label className="text-xs font-bold text-emerald-900 tracking-widest uppercase">Email</label>
          <input type="email" className="w-full bg-cream border-none rounded-md px-4 py-3 focus:ring-2 focus:ring-gold outline-none" placeholder="your@email.com" />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-bold text-emerald-900 tracking-widest uppercase">Message</label>
          <textarea rows={4} className="w-full bg-cream border-none rounded-md px-4 py-3 focus:ring-2 focus:ring-gold outline-none resize-none" placeholder="Tell us how we can help..."></textarea>
        </div>
        <button className="w-full bg-emerald-900 text-white font-bold py-4 rounded-md hover:bg-emerald-800 transition-all shadow-lg shadow-emerald-900/20">SEND MESSAGE</button>
      </form>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-white border-t border-emerald-900/10 pt-24 pb-8">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-16">
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-emerald-900 rounded-full flex items-center justify-center">
              <span className="text-gold font-serif text-xl font-bold">N</span>
            </div>
            <span className="text-2xl font-serif font-bold text-emerald-900">NOURISH</span>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed">Dedicated to reviving the sunnah tradition of healthy eating with premium, organic superfoods for the modern home.</p>
          <div className="flex gap-4 text-emerald-900">
            <a href="#" className="w-10 h-10 rounded-full bg-cream flex items-center justify-center hover:bg-gold hover:text-white transition-all"><i className="fa-brands fa-facebook-f"></i></a>
            <a href="#" className="w-10 h-10 rounded-full bg-cream flex items-center justify-center hover:bg-gold hover:text-white transition-all"><i className="fa-brands fa-instagram"></i></a>
            <a href="#" className="w-10 h-10 rounded-full bg-cream flex items-center justify-center hover:bg-gold hover:text-white transition-all"><i className="fa-brands fa-whatsapp"></i></a>
          </div>
        </div>

        <div className="space-y-6">
          <h4 className="font-bold text-emerald-900 text-sm tracking-widest uppercase">Quick Links</h4>
          <ul className="space-y-4 text-gray-500 text-sm">
            <li><a href="#" className="hover:text-gold transition-colors">Home</a></li>
            <li><a href="#" className="hover:text-gold transition-colors">Our Products</a></li>
            <li><a href="#" className="hover:text-gold transition-colors">Benefits</a></li>
            <li><a href="#" className="hover:text-gold transition-colors">Recipe Blog</a></li>
          </ul>
        </div>

        <div className="space-y-6">
          <h4 className="font-bold text-emerald-900 text-sm tracking-widest uppercase">Legal</h4>
          <ul className="space-y-4 text-gray-500 text-sm">
            <li><a href="#" className="hover:text-gold transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-gold transition-colors">Shipping Policy</a></li>
            <li><a href="#" className="hover:text-gold transition-colors">Refund Policy</a></li>
            <li><a href="#" className="hover:text-gold transition-colors">Terms of Service</a></li>
          </ul>
        </div>

        <div className="space-y-6">
          <h4 className="font-bold text-emerald-900 text-sm tracking-widest uppercase">Contact</h4>
          <ul className="space-y-4 text-gray-500 text-sm">
            <li>+92 321 4567890</li>
            <li>hello@nourish.com</li>
            <li>Pakistan Office: 12-B DHA Phase 6, Lahore</li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 border-t border-emerald-900/5 py-8 flex flex-col md:flex-row items-center justify-between gap-6 text-[10px] md:text-xs font-bold tracking-widest text-emerald-900/40 uppercase">
        <div className="flex flex-wrap justify-center gap-6">
          <span className="flex items-center gap-1"><i className="fa-solid fa-medal text-gold"></i> 100% Organic</span>
          <span className="flex items-center gap-1"><i className="fa-solid fa-moon text-gold"></i> Halal Certified</span>
          <span className="flex items-center gap-1"><i className="fa-solid fa-truck-fast text-gold"></i> Fast Shipping</span>
          <span className="flex items-center gap-1"><i className="fa-solid fa-leaf text-gold"></i> No Preservatives</span>
        </div>
        <p>© {new Date().getFullYear()} NOURISH FOODS. ALL RIGHTS RESERVED.</p>
      </div>
    </footer>
  );
};

const App: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Categories />
      <ProductGrid />
      <Benefits />
      <AboutSection />
      <Recipe />
      <Testimonials />
      <Subscription />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  );
};

export default App;
