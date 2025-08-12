'use client'

export default function Footer() {
    return (
      <footer className="bg-white border-t border-gray-200 py-12">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Company Info */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Funiro.</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                400 University Drive Suite 200 Coral Gables,
                <br />
                FL 33134 USA
              </p>
            </div>
  
            {/* Links */}
            <div>
              <h4 className="font-medium text-gray-500 mb-4">Links</h4>
              <ul className="space-y-3">
                <li>
                  <a href="/" className="text-black hover:text-gray-600 transition-colors">
                    Home
                  </a>
                </li>
                <li>
                  <a href="/shop" className="text-black hover:text-gray-600 transition-colors">
                    Shop
                  </a>
                </li>
                <li>
                  <a href="/about" className="text-black hover:text-gray-600 transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="/contact" className="text-black hover:text-gray-600 transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
  
            {/* Help */}
            <div>
              <h4 className="font-medium text-gray-500 mb-4">Help</h4>
              <ul className="space-y-3">
                <li>
                  <a href="#" className="text-black hover:text-gray-600 transition-colors">
                    Payment Options
                  </a>
                </li>
                <li>
                  <a href="#" className="text-black hover:text-gray-600 transition-colors">
                    Returns
                  </a>
                </li>
                <li>
                  <a href="#" className="text-black hover:text-gray-600 transition-colors">
                    Privacy Policies
                  </a>
                </li>
              </ul>
            </div>
  
            {/* Newsletter */}
            <div>
              <h4 className="font-medium text-gray-500 mb-4">Newsletter</h4>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Enter Your Email Address"
                  className="flex-1 border-b border-black pb-2 text-sm focus:outline-none focus:border-gray-600"
                />
                <button className="ml-4 border-b border-black pb-2 text-sm font-medium">SUBSCRIBE</button>
              </div>
            </div>
          </div>
  
          <div className="border-t border-gray-200 mt-8 pt-8">
            <p className="text-black text-sm">2023 furino. All rights reverved</p>
          </div>
        </div>
      </footer>
    )
  }
  