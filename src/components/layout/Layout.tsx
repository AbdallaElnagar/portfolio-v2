import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import ItLayout from '../it/ItLayout';
import { usePortfolio } from '../../context/PortfolioContext';

/** Track decides the whole identity: software = editorial product studio, it = ops console. */
const Layout = () => {
  const { track } = usePortfolio();
  if (track === 'it') return <ItLayout />;

  return (
    <div className="min-h-screen flex flex-col relative bg-transparent z-10 overflow-x-hidden">
      <Header />
      <main className="flex-1 bg-transparent">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
