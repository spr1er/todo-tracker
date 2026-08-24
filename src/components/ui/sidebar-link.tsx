import { NavLink } from 'react-router';
import { cn } from '@/lib/utils';

interface SidebarLinkProps {
  to: string;
  children: React.ReactNode;
}

const SidebarLink = ({ to, children }: SidebarLinkProps) => {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        cn(
          'flex items-center gap-2 rounded-md px-3 py-2 font-medium hover:bg-accent-foreground',
          'transition-colors duration-normal',
          isActive ? 'bg-accent-foreground' : '',
        )
      }
    >
      {children}
    </NavLink>
  );
};

export default SidebarLink;
