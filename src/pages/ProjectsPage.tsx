import { ItProjectsPage } from '../components/it/ItProjects';
import { SoftwareProjectsPage } from '../software/Software';
import { usePortfolio } from '../context/PortfolioContext';

const ProjectsPage = () => {
  const { track } = usePortfolio();
  return track === 'it' ? <ItProjectsPage /> : <SoftwareProjectsPage />;
};

export default ProjectsPage;
