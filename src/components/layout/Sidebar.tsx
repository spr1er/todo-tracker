import { Link } from 'react-router';
import SidebarLink from '@/components/ui/sidebar-link';
import { Home, CheckCircle, BarChart3 } from 'lucide-react';

const ROUTES = [
  { id: 0, url: '/', title: 'Home', icon: Home },
  { id: 1, url: '/activity', title: 'Activity', icon: CheckCircle },
  { id: 2, url: '/statistic', title: 'Statistic', icon: BarChart3 },
];

const Sidebar = () => {
  return (
    <aside className="flex flex-col gap-6 items-center w-54 p-5">
      <Link to="/" className="font-bold text-2xl">
        Good Deeds
      </Link>
      <nav className="w-full h-full">
        <ul className="flex flex-col gap-3">
          {ROUTES.map((route) => {
            const Icon = route.icon;
            return (
              <li key={route.id} className="">
                <SidebarLink to={route.url}>
                  <Icon size={20} />
                  {route.title}
                </SidebarLink>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
