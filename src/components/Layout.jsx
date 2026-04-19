import Navbar from "./Navbar";
import { useLocation } from "react-router-dom";

export default function Layout({ children }) {
  const location = useLocation();
  const noNavbarPaths = ["/", "/login"]; // Add paths where you don't want the navbar

  const showNavbar = !noNavbarPaths.includes(location.pathname);

  return (
    <div className="flex flex-col min-h-screen">
      {showNavbar && <Navbar />}
      <main className="flex-grow">
        {children}
      </main>
      <footer className="bg-white py-10 border-t border-gray-100 mt-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-gray-400 text-sm">
            &copy; 2026 E-Package Mall. Built with precision and modern aesthetics.
          </p>
        </div>
      </footer>
    </div>
  );
}
