"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  FileText,
  Banknote,
  Tag,
  FileBadge,
  Megaphone,
  Image as ImageIcon,
} from 'lucide-react';

const menuItems = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Applications', href: '/applications', icon: FileText },
  { name: 'Billing', href: '/billing', icon: Banknote },
  { name: 'Rate Card', href: '/rate-card', icon: Tag },
  { name: 'AgreementCopy', href: '/agreement', icon: FileBadge },
  { name: 'Notices', href: '/notices', icon: Megaphone },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-24 bg-white flex flex-col items-center ">
      <div className="h-24 flex flex-col items-center justify-center  w-full">
        <div className="bg-gray-200 p-2 rounded-lg">
          <ImageIcon className="h-6 w-6 text-gray-500" />
        </div>
        <p className="text-xs font-bold text-gray-600 mt-2">Logo</p>
      </div>

      <nav className="flex-1 w-full">
        <ul className="mt-2">
          {menuItems.map((item) => {
            const isActive = pathname.startsWith(item.href);
            return (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className={`
                    relative flex flex-col items-center justify-center py-4 my-1
                    transition-colors duration-200 
                    ${
                      isActive
                        ? 'bg-indigo-50 text-indigo-600'
                        : 'text-gray-400 hover:bg-indigo-50 hover:text-indigo-600'
                    }
                  `}
                >
              
                  {isActive && (
                    <div className="absolute left-0 top-0 h-full w-1 bg-indigo-600"></div>
                  )}

                  <item.icon className="h-6 w-6" strokeWidth={isActive ? 2.5 : 2} />
                  <span className="text-xs font-semibold mt-1.5">{item.name}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}