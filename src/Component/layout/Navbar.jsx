import { useState } from "react";
import { NavLink } from "react-router-dom";
import navbarData from "../../data/navbar.json";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b bg-white/95 backdrop-blur shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        {/* Logo */}
        <NavLink
          to="/"
          className="flex flex-col"
        >
          <h1 className="text-2xl font-bold text-blue-600">
            {navbarData.logo.name}
          </h1>

          <p className="text-xs text-gray-500">
            {navbarData.logo.tagline}
          </p>
        </NavLink>
        
        

        {/* Desktop Menu */}

        <ul className="hidden items-center gap-8 md:flex">

          {navbarData.menu.map((item) => (

            <li key={item.id}>

              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  isActive
                    ? "font-semibold text-blue-600 border-b-2 border-blue-600 pb-1"
                    : "font-medium text-gray-700 hover:text-blue-600 transition"
                }
              >
                {item.name}
              </NavLink>
              

            </li>

          ))}

        </ul>

        {/* Desktop Button */}

        <button className="hidden rounded-lg bg-blue-600 px-5 py-2 text-white transition hover:bg-blue-700 md:block">
          {navbarData.buttons.primary}
        </button>

        {/* Mobile Button */}

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-3xl md:hidden"
        >
          ☰
        </button>

      </div>

      {/* Mobile Menu */}

      {isOpen && (

        <div className="border-t bg-white md:hidden">

          <ul className="flex flex-col">

            {navbarData.menu.map((item) => (

              <li key={item.id}>

                <NavLink
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `block px-6 py-4 ${
                      isActive
                        ? "bg-blue-600 text-white"
                        : "hover:bg-gray-100"
                    }`
                  }
                >
                  {item.name}
                </NavLink>
                

              </li>

            ))}

          </ul>

          <div className="p-6">

            <button className="w-full rounded-lg bg-blue-600 py-3 text-white hover:bg-blue-700">
              {navbarData.buttons.primary}
            </button>

          </div>

        </div>

      )}

    </nav>
  );
};

export default Navbar;