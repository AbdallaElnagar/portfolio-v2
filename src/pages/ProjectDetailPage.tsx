import { ItProjectDetailPage } from '../components/it/ItProjects';
import { SoftwareProjectDetail } from '../software/Software';
import { usePortfolio } from '../context/PortfolioContext';

const ProjectDetailPage = () => {
  const { track } = usePortfolio();
  return track === 'it' ? <ItProjectDetailPage /> : <SoftwareProjectDetail />;
};

export default ProjectDetailPage;
