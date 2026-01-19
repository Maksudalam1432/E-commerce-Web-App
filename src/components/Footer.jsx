import React from "react";

export function Footer() {
  return (
    <footer className="bg-black text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-8">

     
        <nav className="flex justify-center gap-6 mb-4 text-sm">
          <a href="https://maksudalam.vercel.app/" target="_blank" className="hover:text-indigo-400">
            Portfolio
          </a>
          <a href="https://www.linkedin.com/in/maksud-alam-1088a425a/" target="_blank" className="hover:text-indigo-400">
            LinkedIn
          </a>
          <a href="https://www.instagram.com/__md_alam_0786/" target="_blank" className="hover:text-indigo-400">
            Instagram
          </a>
          <a href="https://www.facebook.com/profile.php?id=100080771785000" target="_blank" className="hover:text-indigo-400">
            Facebook
          </a>
        </nav>

        

        
        <p className="text-center text-xs text-gray-500">
          © {new Date().getFullYear()} ShopHub
        </p>

      </div>
    </footer>
  );
}
