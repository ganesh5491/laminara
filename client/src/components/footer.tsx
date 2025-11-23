import { Link } from "wouter";
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-gradient-to-br from-liminara-cream via-liminara-mint/20 to-white border-t-2 border-liminara-rose/20 relative overflow-hidden">
            {/* Background decorative elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-liminara-rose/5 to-transparent rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-liminara-sage/5 to-transparent rounded-full blur-3xl" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    {/* Brand Section */}
                    <div>
                        <div className="flex items-center space-x-3 mb-4 group hover:scale-105 transition-all duration-500">
                            <div className="w-12 h-12 rounded-full overflow-hidden ring-2 ring-liminara-rose/30 group-hover:ring-liminara-rose/70 transition-all duration-500 shadow-lg group-hover:shadow-liminara-rose/30 group-hover:shadow-xl flex-shrink-0">
                                <img
                                    src="/indosaga-logo.jpg"
                                    alt="Liminara Beauty Logo"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="flex flex-col justify-center leading-tight">
                                <div className="text-xl font-display font-bold text-liminara-charcoal whitespace-nowrap">
                                    Liminara
                                </div>
                                <div className="text-xl font-display font-bold text-liminara-charcoal whitespace-nowrap">
                                    Beauty
                                </div>
                            </div>
                        </div>
                        <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                            Premium pharmaceutical-grade beauty products formulated for radiant skin.
                        </p>

                        {/* Social Media Icons */}
                        <div className="flex gap-3">
                            <a href="#" className="w-9 h-9 rounded-full bg-gradient-to-br from-liminara-rose/10 to-liminara-rosegold/10 flex items-center justify-center hover:from-liminara-rose hover:to-liminara-rosegold hover:text-white transition-all duration-300 group">
                                <Facebook className="h-4 w-4 text-liminara-rose group-hover:text-white transition-colors" />
                            </a>
                            <a href="#" className="w-9 h-9 rounded-full bg-gradient-to-br from-liminara-rose/10 to-liminara-rosegold/10 flex items-center justify-center hover:from-liminara-rose hover:to-liminara-rosegold hover:text-white transition-all duration-300 group">
                                <Twitter className="h-4 w-4 text-liminara-rose group-hover:text-white transition-colors" />
                            </a>
                            <a href="#" className="w-9 h-9 rounded-full bg-gradient-to-br from-liminara-rose/10 to-liminara-rosegold/10 flex items-center justify-center hover:from-liminara-rose hover:to-liminara-rosegold hover:text-white transition-all duration-300 group">
                                <Instagram className="h-4 w-4 text-liminara-rose group-hover:text-white transition-colors" />
                            </a>
                            <a href="#" className="w-9 h-9 rounded-full bg-gradient-to-br from-liminara-rose/10 to-liminara-rosegold/10 flex items-center justify-center hover:from-liminara-rose hover:to-liminara-rosegold hover:text-white transition-all duration-300 group">
                                <Linkedin className="h-4 w-4 text-liminara-rose group-hover:text-white transition-colors" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-semibold font-display mb-4 text-liminara-charcoal">Quick Links</h4>
                        <ul className="space-y-2">
                            <li>
                                <Link href="/" className="text-gray-600 hover:text-liminara-rose transition-colors cursor-pointer text-sm">
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link href="/products" className="text-gray-600 hover:text-liminara-rose transition-colors cursor-pointer text-sm">
                                    Products
                                </Link>
                            </li>
                            <li>
                                <Link href="/deals" className="text-gray-600 hover:text-liminara-rose transition-colors cursor-pointer text-sm">
                                    ₹1 Deals
                                </Link>
                            </li>
                            <li>
                                <Link href="/about" className="text-gray-600 hover:text-liminara-rose transition-colors cursor-pointer text-sm">
                                    About Us
                                </Link>
                            </li>
                            <li>
                                <Link href="/contact" className="text-gray-600 hover:text-liminara-rose transition-colors cursor-pointer text-sm">
                                    Contact
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Categories */}
                    <div>
                        <h4 className="text-lg font-semibold font-display mb-4 text-liminara-charcoal">Categories</h4>
                        <ul className="space-y-2">
                            <li>
                                <span className="text-gray-600 hover:text-liminara-rose transition-colors cursor-pointer text-sm">Serums</span>
                            </li>
                            <li>
                                <span className="text-gray-600 hover:text-liminara-rose transition-colors cursor-pointer text-sm">Moisturizers</span>
                            </li>
                            <li>
                                <span className="text-gray-600 hover:text-liminara-rose transition-colors cursor-pointer text-sm">Cleansers</span>
                            </li>
                            <li>
                                <span className="text-gray-600 hover:text-liminara-rose transition-colors cursor-pointer text-sm">Sunscreens</span>
                            </li>
                            <li>
                                <span className="text-gray-600 hover:text-liminara-rose transition-colors cursor-pointer text-sm">Masks</span>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-lg font-semibold font-display mb-4 text-liminara-charcoal">Contact Info</h4>
                        <div className="space-y-3 text-sm">
                            <div className="flex items-start gap-3 text-gray-600">
                                <MapPin className="h-4 w-4 text-liminara-rose mt-0.5 flex-shrink-0" />
                                <span>123 Beauty Boulevard, Mumbai</span>
                            </div>
                            <div className="flex items-center gap-3 text-gray-600">
                                <Phone className="h-4 w-4 text-liminara-rose flex-shrink-0" />
                                <span>+91 98765 43210</span>
                            </div>
                            <div className="flex items-center gap-3 text-gray-600">
                                <Mail className="h-4 w-4 text-liminara-rose flex-shrink-0" />
                                <span>info@liminara.com</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-liminara-rose/20 pt-6">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-gray-600 text-sm">
                            &copy; 2024 Liminara Beauty. All rights reserved.
                        </p>
                        <div className="flex gap-6 text-sm">
                            <Link href="/privacy-policy" className="text-gray-600 hover:text-liminara-rose transition-colors cursor-pointer">
                                Privacy Policy
                            </Link>
                            <Link href="/terms-conditions" className="text-gray-600 hover:text-liminara-rose transition-colors cursor-pointer">
                                Terms & Conditions
                            </Link>
                            <Link href="/product-safety" className="text-gray-600 hover:text-liminara-rose transition-colors cursor-pointer">
                                Product Safety
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
