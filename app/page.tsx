import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm border-b border-gray-100 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Image
                src="/youngly-logo.svg"
                alt="Youngly Logo"
                width={120}
                height={32}
                className="h-8 w-auto"
                priority
              />
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#home" className="text-gray-900 hover:text-blue-600 font-medium">Home</a>
              <a href="#products" className="text-gray-600 hover:text-blue-600 font-medium">Products</a>
              <a href="#about" className="text-gray-600 hover:text-blue-600 font-medium">About Us</a>
              <a href="#certifications" className="text-gray-600 hover:text-blue-600 font-medium">Certifications</a>
              <a href="#contact" className="text-gray-600 hover:text-blue-600 font-medium">Contact</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-28 pb-20 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-6">
                Professional <span className="text-blue-600">Explosion-proof</span> Equipment Manufacturer
              </h1>
              <p className="text-lg text-gray-600 mb-8">
                Youngly is a leading Chinese factory specializing in high-quality explosion-proof electrical products for industrial applications worldwide. With CE/ATEX/IECEx certification, we provide reliable solutions for hazardous environments.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href="#products" 
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
                >
                  Browse Products
                </a>
                <a 
                  href="#contact" 
                  className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50 px-8 py-3 rounded-lg font-semibold transition-colors"
                >
                  Get Quote
                </a>
              </div>
              <div className="mt-8 flex items-center gap-6 text-sm text-gray-500">
                <div className="flex items-center gap-2">
                  <span className="text-green-500">✓</span> Factory Direct
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-green-500">✓</span> CE/ATEX/IECEx
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-green-500">✓</span> Customization
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-blue-100 rounded-2xl p-8">
                <div className="aspect-square bg-white rounded-xl shadow-lg flex items-center justify-center">
                  <Image 
                    src="/youngly-logo.png" 
                    alt="Youngly Explosion-proof" 
                    width={300} 
                    height={300}
                    className="max-w-full h-auto"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Product Range</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Comprehensive explosion-proof solutions for various industrial applications
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: "Cable Glands", desc: "Premium cable entry solutions with explosion-proof protection", icon: "🔌" },
              { name: "Explosion-proof Junction Boxes", desc: "Durable enclosures for safe electrical connections", icon: "📦" },
              { name: "Explosion-proof Distribution Panels", desc: "Custom power distribution for hazardous areas", icon: "⚡" },
              { name: "Explosion-proof Lighting", desc: "ATEX certified LED lighting for explosive environments", icon: "💡" },
              { name: "Explosion-proof Instruments", desc: "Measurement and control instruments with explosion-proof design", icon: "📊" },
              { name: "Explosion-proof Pipe Fittings", desc: "High-quality pipe fittings for explosive atmosphere installations", icon: "🔧" },
              { name: "Explosion-proof Control Panels", desc: "Custom control solutions for industrial automation", icon: "🎛️" },
              { name: "Explosion-proof Fans", desc: "Ventilation solutions for hazardous locations", icon: "🌪️" },
              { name: "Explosion-proof Air Conditioners", desc: "Climate control for explosion-proof environments", icon: "❄️" },
            ].map((product, idx) => (
              <div key={idx} className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow hover:border-blue-200">
                <div className="text-4xl mb-4">{product.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{product.name}</h3>
                <p className="text-gray-600">{product.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Advantages Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Choose Youngly</h2>
            <p className="text-lg text-gray-600">Your trusted partner for explosion-proof equipment from China</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Factory Direct Pricing", desc: "No middlemen, competitive ex-factory prices" },
              { title: "Full Certification", desc: "CE, ATEX, IECEx certificates available" },
              { title: "Customization Available", desc: "OEM/ODM support for specific requirements" },
              { title: "Quality Warranty", desc: "One-year warranty on all products" },
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-8 rounded-xl text-center">
                <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  {idx + 1}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Applications */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Industry Applications</h2>
            <p className="text-lg text-gray-600">Our products serve various hazardous environment industries</p>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            {["Oil & Gas", "Chemical Processing", "Mining", "Pharmaceutical", "Petrochemical", "Coal Industry", "Gas Processing", "Power Plants", "Marine"].map((industry, idx) => (
              <div key={idx} className="px-6 py-3 bg-blue-50 text-blue-700 rounded-full font-medium">
                {industry}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Get in Touch</h2>
              <p className="text-blue-100 text-lg mb-8">
                Ready to discuss your explosion-proof equipment requirements? Contact us today for a competitive quote and professional technical support.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">📧</span>
                  <span>Email: sales@youngly-explosion-proof.com</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-2xl">🌍</span>
                  <span>Export to: Southeast Asia, Middle East, Africa, Americas, Europe</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-2xl">✅</span>
                  <span>MOQ flexible, sample orders welcome</span>
                </div>
              </div>
            </div>
            <div className="bg-white p-8 rounded-xl text-gray-900">
              <h3 className="text-xl font-semibold mb-6">Send Inquiry</h3>
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
                  <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none" placeholder="Your company name" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input type="email" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none" placeholder="your@email.com" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Product Interest</label>
                  <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none">
                    <option>Select product category</option>
                    <option>Cable Glands</option>
                    <option>Explosion-proof Junction Boxes</option>
                    <option>Explosion-proof Distribution Panels</option>
                    <option>Explosion-proof Lighting</option>
                    <option>Other (specify in message)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                  <textarea rows={4} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none" placeholder="Tell us your requirements..."></textarea>
                </div>
                <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition-colors">
                  Send Inquiry
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-gray-900 text-gray-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <Image
                src="/youngly-logo.svg"
                alt="Youngly"
                width={100}
                height={28}
                className="h-7 w-auto mb-4 filter brightness-0 invert"
              />
              <p className="text-sm">
                Professional manufacturer of explosion-proof electrical equipment from China.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Products</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Cable Glands</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Junction Boxes</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Distribution Panels</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Explosion-proof Lighting</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Certifications</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Quality Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-sm">
                <li>Email: sales@youngly-explosion-proof.com</li>
                <li>WhatsApp: Available upon request</li>
                <li>WeChat: Youngly-Export</li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-800 text-center text-sm">
            <p>&copy; {new Date().getFullYear()} Youngly Explosion-proof Equipment. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
