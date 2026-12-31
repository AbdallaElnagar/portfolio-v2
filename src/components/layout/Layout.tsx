import ItLayout from '../it/ItLayout';
import { SoftwareLayout } from '../../software/Software';
import { usePortfolio } from '../../context/PortfolioContext';

/** Track decides the whole identity: software = editorial studio, it = ops console. */
const Layout = () => {
  const { track } = usePortfolio();
  return track === 'it' ? <ItLayout /> : <SoftwareLayout />;
};

export default Layout;
