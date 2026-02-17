'use client';
import Link from 'next/link';
import { Heart } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-black py-12 border-t border-[#2d2d44]">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
                    {/* Brand */}
                    <div className="col-span-1 md:col-span-2">
                        <Link href="/" className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[--color-primary] to-[--color-secondary] mb-4 inline-block">
                            SparkConnect
                        </Link>
                        <p className="text-gray-400 max-w-sm">
                            Building meaningful connections in a digital world. Join us today and find your spark.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-white font-bold mb-4">App</h4>
                        <ul className="space-y-2">
                            <li><Link href="/dashboard" className="text-gray-400 hover:text-[--color-primary] transition-colors">Dashboard</Link></li>
                            <li><Link href="#features" className="text-gray-400 hover:text-[--color-primary] transition-colors">Features</Link></li>
                            <li><Link href="/dashboard/subscription" className="text-gray-400 hover:text-[--color-primary] transition-colors">Pricing</Link></li>
                        </ul>
                    </div>

                    {/* Legal */}
                    <div>
                        <h4 className="text-white font-bold mb-4">Legal</h4>
                        <ul className="space-y-2">
                            <li><Link href="/legal/terms" className="text-gray-400 hover:text-[--color-primary] transition-colors">Terms of Service</Link></li>
                            <li><Link href="/legal/refund" className="text-gray-400 hover:text-[--color-primary] transition-colors">Refund Policy</Link></li>
                            <li><Link href="/legal/cancellation" className="text-gray-400 hover:text-[--color-primary] transition-colors">Cancellation Policy</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-[#2d2d44] pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
                    <p>&copy; {new Date().getFullYear()} SparkConnect. All rights reserved.</p>
                    <p className="flex items-center gap-1">Made with <Heart size={14} className="text-red-500 fill-current" /> for real connections.</p>
                </div>
            </div>
        </footer>
    );
}
