/* eslint-disable react/prop-types */
import { BookOpen, Feather, Home, Info, Mail } from "lucide-react"; // Menggunakan ikon dari lucide-react
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

// Fungsi pembantu untuk memetakan navLinks ke item navigasi bottom bar dengan ikon
const getBottomNavItems = (navLinks) => {
  return navLinks.map((link) => {
    let iconComponent;

    switch (link.label) {
      case "Home":
        iconComponent = Home;
        break;
      case "About Us":
        iconComponent = Info;
        break;
      case "Our Program":
        iconComponent = BookOpen; // Untuk halaman program
        break;
      case "Contact Us":
        iconComponent = Mail;
        break;
      case "Blog":
        iconComponent = Feather;
        break;
      default:
        iconComponent = Home; // Fallback icon
    }

    return {
      name: link.label,
      link: link.to, // Langsung gunakan 'to' dari navLinks
      icon: iconComponent,
    };
  });
};

function BottomNavigationBarOSN({ navLinksData }) {
  // Mengubah nama prop navLinks menjadi navLinksData
  const location = useLocation();
  const [activeLink, setActiveLink] = useState(location.pathname);

  // Buat item navigasi dasar sekali dan simpan di state atau gunakan memo
  const bottomNavItems = getBottomNavItems(navLinksData);

  useEffect(() => {
    // Memastikan activeLink selalu up-to-date dengan path saat ini
    setActiveLink(location.pathname);
  }, [location.pathname]);

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-[#00295f] shadow-lg rounded-t-xl border-t border-[#04397D] lg:hidden">
      <div className="flex justify-around items-center h-16 max-w-full mx-auto px-2">
        {bottomNavItems.map((item) => {
          const isActive =
            activeLink === item.link ||
            (item.link !== "/" && activeLink.startsWith(item.link));

          const activeClasses = isActive
            ? "text-[#04397D] bg-orange-50"
            : "text-[#ffffff] ";
          const hoverClasses = "hover:text-[#04397D] hover:bg-orange-50";

          return (
            <Link
              key={item.name}
              to={item.link}
              className={`flex flex-col items-center justify-center p-2 rounded-lg flex-grow transition-all duration-200 whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-[#0b4d94] ${activeClasses} ${hoverClasses}`}>
              <item.icon className="w-6 h-6 mb-1" />
              <span className="text-xs font-medium">{item.name}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

export default BottomNavigationBarOSN;
