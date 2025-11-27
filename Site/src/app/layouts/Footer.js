export default function Footer() {
  const footerData = {
    company: {
      name: "Sri Shanthi",
      address: "Lorem Ipsum has been the industry's",
      email: "Example@gmail.com",
      phone: "0092 356 3856210"
    },
    shoppingCategories: [
      { name: "Men's Shopping", href: "#" },
      { name: "Women's Shopping", href: "#" },
      { name: "Kid's Shopping", href: "#" },
      { name: "Bulk Order", href: "#" }
    ],
    usefulLinks: [
      { name: "Homepage", href: "#" },
      { name: "About Us", href: "#" },
      { name: "Help", href: "#" },
      { name: "Contact Us", href: "#" }
    ],
    helpInfo: [
      { name: "FAQ'S", href: "#" },
      { name: "Shipping", href: "#" },
      { name: "Tracking Id", href: "#" }
    ]
  };

  return (
    <footer className="w-full bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h2 className="text-2xl font-bold mb-4">{footerData.company.name}</h2>
            <div className="space-y-3 text-sm text-gray-300">
              <div>
                <p className="font-semibold text-white mb-1">Address:</p>
                <p>{footerData.company.address}</p>
              </div>
              <div>
                <p className="font-semibold text-white mb-1">E-mail:</p>
                <p>{footerData.company.email}</p>
              </div>
              <div>
                <p className="font-semibold text-white mb-1">Phone:</p>
                <p>{footerData.company.phone}</p>
              </div>
            </div>
          </div>

          {/* Shopping and Categories */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Shopping and Categories</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              {footerData.shoppingCategories.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="hover:text-white transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Useful Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Useful Links</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              {footerData.usefulLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="hover:text-white transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Help & Information */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Help & Information</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              {footerData.helpInfo.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="hover:text-white transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <p className="text-sm text-gray-400 text-center md:text-left">
            All Rights Reserved by @ Puvinan Technologies
          </p>
        </div>
      </div>
    </footer>
  );
}