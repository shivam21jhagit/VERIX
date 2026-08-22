import { NavLink, Outlet } from 'react-router-dom';
import {
  ShieldCheck,
  LayoutDashboard,
  WalletCards,
  PlusCircle,
  ScanLine,
  LogOut,
  Fingerprint,
  Wallet,
  Building2,
  BarChart3,
  Globe2,
  Bell,
  Eye,
  Link2,
  IdCard,
  Shield,
  Sun,
  Moon
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useEffect, useState } from 'react';

export default function Layout() {
  const { user, logout } = useAuth();

  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('verix-theme');
    return saved ? saved === 'dark' : true;
  });

  useEffect(() => {
    document.documentElement.setAttribute(
      'data-theme',
      darkMode ? 'dark' : 'light'
    );

    localStorage.setItem(
      'verix-theme',
      darkMode ? 'dark' : 'light'
    );
  }, [darkMode]);

  return (
    <div className="shell">
      <aside>
        <div className="brand">
          <ShieldCheck /> VERIX
        </div>

        <div className="muted">Trust infrastructure</div>

        <nav>
          <NavLink to="/dashboard">
            <LayoutDashboard /> Overview
          </NavLink>

          <NavLink to="/identity">
            <Fingerprint /> My identity
          </NavLink>

          <NavLink to="/wallet">
            <Wallet /> Wallet
          </NavLink>

          <NavLink to="/passport">
            <IdCard /> Trust Passport
          </NavLink>

          <NavLink to="/credentials">
            <WalletCards /> My credentials
          </NavLink>

          {['ISSUER', 'ADMIN'].includes(user?.role) && (
            <>
              <NavLink to="/issue">
                <PlusCircle /> Issue credential
              </NavLink>

              <NavLink to="/issued">
                <WalletCards /> Issued credentials
              </NavLink>
            </>
          )}

          <NavLink to="/verify">
            <ScanLine /> Verify
          </NavLink>

          {['ISSUER', 'ADMIN'].includes(user?.role) && (
            <>
              <NavLink to="/organization">
                <Building2 /> Organization
              </NavLink>

              <NavLink to="/analytics">
                <BarChart3 /> Analytics
              </NavLink>
            </>
          )}

          <NavLink to="/network">
            <Globe2 /> Trust network
          </NavLink>

          <NavLink to="/notifications">
            <Bell /> Notifications
          </NavLink>

          <NavLink to="/privacy">
            <Eye /> Privacy center
          </NavLink>

          <NavLink to="/security">
            <Shield /> Security
          </NavLink>

          <NavLink to="/interoperability">
            <Link2 /> Interoperability
          </NavLink>

          <NavLink to="/plans">
            <WalletCards /> Plans
          </NavLink>

          <a href="/vault" className="nav-link">
            Secure Vault
          </a>
        </nav>

        <button className="logout" onClick={logout}>
          <LogOut /> Log out
        </button>
      </aside>

      <main>
        <header>
          <div>
            <b>{user?.fullName}</b>
            <span className="pill">{user?.role}</span>
          </div>

          <div className="header-actions">
            <button
              className="theme-toggle"
              onClick={() => setDarkMode(prev => !prev)}
              title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {darkMode ? <Sun size={17} /> : <Moon size={17} />}
            </button>

            <div className="muted">
              {user?.isVerifiedOnChain
                ? '● On-chain verified'
                : '○ Identity not linked'}
            </div>
          </div>
        </header>

        <Outlet />
      </main>
    </div>
  );
}