import { createBrowserRouter, Navigate, RouterProvider, useLocation } from 'react-router-dom';
import { NavigationWrapper } from './components/Header/NavigationWrapper';
import { HomePage } from './pages/Home.page';
import { LearningPathwaysPage } from './pages/LearningPathways.page';

function PortfolioPage() {
  const location = useLocation();
  const project = new URLSearchParams(location.search).get('project');

  if (project !== 'learning-pathways') {
    return <HomePage />;
  }

  return location.state?.fromProjectPreview === true ? (
    <LearningPathwaysPage />
  ) : (
    <Navigate to="/#projects" replace />
  );
}

const router = createBrowserRouter(
  [
    {
      path: '',
      element: <NavigationWrapper />, // Wrap the NavigationWrapper
      children: [
        {
          path: '',
          element: <PortfolioPage />,
        },
      ],
    },
  ],
  {
    basename: '/hannah-ui-portfolio',
  }
);

export function Router() {
  return <RouterProvider router={router} />;
}
