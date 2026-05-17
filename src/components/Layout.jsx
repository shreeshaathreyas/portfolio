import { useEffect } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';

const navItems = [
  { href: '/#home', label: 'Home' },
  { href: '/#about', label: 'About' },
  { href: '/projects', label: 'Projects' },
  { href: '/#experience', label: 'Experience' },
  { href: '/#contact', label: 'Contact' }
];

export default function Layout() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [location]);
  return (
    <div className="layout-shell">
      <header className="topbar">
        <div className="topbar-inner">
          <Link to="/#home" className="brand">Shreesha</Link>
          <nav className="topnav">
            {navItems.map(item => (
              <Link key={item.href} to={item.href} className="nav-link">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="footer">
        <p>© 2026 Shreesha Athreyas</p>
      </footer>
    </div>
  );
}
