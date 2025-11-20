import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Facebook, Github, Instagram, Linkedin, Twitter } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-black border-t border-white/10 pt-16 pb-8">
            <div className="container mx-auto px-4">
                {/* Top Section: Newsletter */}
                <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-8">
                    <div className="max-w-md">
                        <h3 className="text-2xl font-bold text-white mb-2">Stay ahead of the curve</h3>
                        <p className="text-zinc-400">
                            Join our newsletter for the latest AI updates, tips, and exclusive offers.
                        </p>
                    </div>
                    <div className="flex w-full md:w-auto gap-2">
                        <Input
                            placeholder="Enter your email"
                            className="bg-zinc-900 border-zinc-800 text-white min-w-[250px]"
                        />
                        <Button className="bg-white text-black hover:bg-zinc-200">Subscribe</Button>
                    </div>
                </div>

                {/* Main Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16 border-b border-white/10 pb-12">
                    <div>
                        <h4 className="text-white font-semibold mb-4">Product</h4>
                        <ul className="space-y-2">
                            <li><Link href="#" className="text-zinc-400 hover:text-white transition-colors">Features</Link></li>
                            <li><Link href="#" className="text-zinc-400 hover:text-white transition-colors">Pricing</Link></li>
                            <li><Link href="#" className="text-zinc-400 hover:text-white transition-colors">Integrations</Link></li>
                            <li><Link href="#" className="text-zinc-400 hover:text-white transition-colors">Enterprise</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-white font-semibold mb-4">Company</h4>
                        <ul className="space-y-2">
                            <li><Link href="#" className="text-zinc-400 hover:text-white transition-colors">About Us</Link></li>
                            <li><Link href="#" className="text-zinc-400 hover:text-white transition-colors">Careers</Link></li>
                            <li><Link href="#" className="text-zinc-400 hover:text-white transition-colors">Blog</Link></li>
                            <li><Link href="#" className="text-zinc-400 hover:text-white transition-colors">Contact</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-white font-semibold mb-4">Resources</h4>
                        <ul className="space-y-2">
                            <li><Link href="#" className="text-zinc-400 hover:text-white transition-colors">Documentation</Link></li>
                            <li><Link href="#" className="text-zinc-400 hover:text-white transition-colors">Help Center</Link></li>
                            <li><Link href="#" className="text-zinc-400 hover:text-white transition-colors">Community</Link></li>
                            <li><Link href="#" className="text-zinc-400 hover:text-white transition-colors">API Reference</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-white font-semibold mb-4">Legal</h4>
                        <ul className="space-y-2">
                            <li><Link href="#" className="text-zinc-400 hover:text-white transition-colors">Privacy Policy</Link></li>
                            <li><Link href="#" className="text-zinc-400 hover:text-white transition-colors">Terms of Service</Link></li>
                            <li><Link href="#" className="text-zinc-400 hover:text-white transition-colors">Cookie Policy</Link></li>
                            <li><Link href="#" className="text-zinc-400 hover:text-white transition-colors">Security</Link></li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Section */}
                <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="flex items-center gap-2">
                        <img src="/icon.png" alt="AI Employee Logo" className="w-8 h-8 rounded-lg" />
                        <span className="text-zinc-400 text-sm">© 2025 AI Employee. All rights reserved.</span>
                    </div>
                    <div className="flex gap-6">
                        <Link href="#" className="text-zinc-400 hover:text-white transition-colors"><Twitter className="w-5 h-5" /></Link>
                        <Link href="#" className="text-zinc-400 hover:text-white transition-colors"><Github className="w-5 h-5" /></Link>
                        <Link href="#" className="text-zinc-400 hover:text-white transition-colors"><Linkedin className="w-5 h-5" /></Link>
                        <Link href="#" className="text-zinc-400 hover:text-white transition-colors"><Instagram className="w-5 h-5" /></Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
