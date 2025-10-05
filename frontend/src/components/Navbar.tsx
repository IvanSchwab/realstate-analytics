import { Disclosure } from "@headlessui/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";

const navigation = [
  { name: "Inicio", href: "/", current: true },
  { name: "Estadísticas", href: "#stats", current: false },
  { name: "Suscripción", href: "#subscribe", current: false },
];

export default function Navbar() {
  return (
    <Disclosure as="nav" className="bg-primary text-white">
      {({ open }) => (
        <>
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex justify-between items-center">
            <div className="flex-shrink-0 font-bold text-xl">RealState Analytics</div>
            <div className="hidden md:flex space-x-4">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className={`hover:bg-secondary px-3 py-2 rounded-md text-sm font-medium ${
                    item.current ? "bg-secondary" : ""
                  }`}
                >
                  {item.name}
                </a>
              ))}
            </div>
            <div className="md:hidden">
              <Disclosure.Button>
                {open ? (
                  <XMarkIcon className="h-6 w-6" />
                ) : (
                  <Bars3Icon className="h-6 w-6" />
                )}
              </Disclosure.Button>
            </div>
          </div>
        </>
      )}
    </Disclosure>
  );
}
