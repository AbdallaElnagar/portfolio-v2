import ItHome from '../components/it/ItHome';
import { SoftwareHome } from '../software/Software';
import { usePortfolio } from '../context/PortfolioContext';

const HomePage = () => {
  const { track } = usePortfolio();
  return track === 'it' ? <ItHome /> : <SoftwareHome />;
};

export default HomePage;
