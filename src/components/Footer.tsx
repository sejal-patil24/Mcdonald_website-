import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

export default function Footer() {
  const footerLinks = [
    {
      title: 'About Us',
      links: [
        { name: 'Our History', path: '/about' },
        { name: 'Leadership Team', path: '/about' },
        { name: 'Values In Action', path: '/about' },
        { name: 'Franchise Info', path: '#' },
        { name: 'Recalls & Alerts', path: '#' }
      ]
    },
    {
      title: 'Services',
      links: [
        { name: 'Wi-Fi', path: '#' },
        { name: 'PlayPlaces & Parties', path: '#' },
        { name: 'McDelivery®', path: '#' },
        { name: 'Mobile Order & Pay', path: '#' },
        { name: 'Trending Now', path: '#' }
      ]
    },
    {
      title: 'Community',
      links: [
        { name: 'Community Programs', path: '/about' },
        { name: 'Ronald McDonald House Charities®', path: '#' },
        { name: 'Diversity & Inclusion', path: '/about' }
      ]
    },
    {
      title: 'Contact Us',
      links: [
        { name: 'Arch Card®', path: '#' },
        { name: 'Donations', path: '#' },
        { name: 'Employment', path: '#' },
        { name: 'Customer Feedback', path: '#' }
      ]
    }
  ];

  return (
    <footer className="bg-white pt-16 pb-8 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {footerLinks.map((column) => (
            <div key={column.title}>
              <h3 className="font-bold text-gray-900 mb-4">{column.title}</h3>
              <ul className="space-y-3">
                {column.links.map((link) => (
                  <li key={link.name}>
                    <Link to={link.path} className="text-gray-600 hover:text-[#DA291C] text-sm transition-colors">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center py-8 border-t border-gray-100 gap-6">
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-[#DA291C] hover:text-white transition-colors">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-[#DA291C] hover:text-white transition-colors">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-[#DA291C] hover:text-white transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-[#DA291C] hover:text-white transition-colors">
              <Youtube className="w-5 h-5" />
            </a>
          </div>

          <div className="flex gap-4">
            <Link to="/app">
              <img src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" alt="Download on the App Store" className="h-10" />
            </Link>
            <Link to="/app">
              <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Get it on Google Play" className="h-10" />
            </Link>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-gray-100 gap-4 text-xs text-gray-500">
          <ul className="flex flex-wrap justify-center gap-4">
            <li><a href="#" className="hover:underline">Privacy Policy</a></li>
            <li><a href="#" className="hover:underline">Terms & Conditions</a></li>
            <li><a href="#" className="hover:underline">Accessibility</a></li>
            <li><a href="#" className="hover:underline">Do Not Sell My Personal Information</a></li>
          </ul>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-[#FFC72C] rounded-sm flex items-center justify-center font-bold text-[10px] text-[#DA291C]">M</div>
            <p>© {new Date().getFullYear()} McDonald's Concept. All Rights Reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
