import { createBrowserRouter } from 'react-router';
import { Dashboard } from './pages/Dashboard';
import { Upload } from './pages/Upload';
import { History } from './pages/History';
import { Profile } from './pages/Profile';
import { Settings } from './pages/Settings';
import { Generator } from './pages/Generator';
import { Login } from './pages/Login';
import { NotFound } from './pages/NotFound';
import { DesignSystem } from './pages/DesignSystem';
import { ATSScore } from './pages/ATSScore';
import { ResumeRewriter } from './pages/ResumeRewriter';
import { ResumeGenerator } from './pages/ResumeGenerator';
import { JDMatch } from './pages/JDMatch';
import { CoverLetter } from './pages/CoverLetter';
import { ProgressTracker } from './pages/ProgressTracker';
import { Landing } from './pages/Landing';
import { LinkedInAnalyzer } from './pages/LinkedInAnalyzer';
import { GitHubAnalyzer } from './pages/GitHubAnalyzer';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Landing,
  },
  {
    path: '/login',
    Component: Login,
  },
  {
    path: '/dashboard',
    Component: Dashboard,
  },
  {
    path: '/upload',
    Component: Upload,
  },
  {
    path: '/generator',
    Component: ResumeGenerator,
  },
  {
    path: '/history',
    Component: History,
  },
  {
    path: '/profile',
    Component: Profile,
  },
  {
    path: '/settings',
    Component: Settings,
  },
  {
    path: '/ats-score',
    Component: ATSScore,
  },
  {
    path: '/rewriter',
    Component: ResumeRewriter,
  },
  {
    path: '/jd-match',
    Component: JDMatch,
  },
  {
    path: '/cover-letter',
    Component: CoverLetter,
  },
  {
    path: '/progress',
    Component: ProgressTracker,
  },
  {
    path: '/linkedin',
    Component: LinkedInAnalyzer,
  },
  {
    path: '/github',
    Component: GitHubAnalyzer,
  },
  {
    path: '/design-system',
    Component: DesignSystem,
  },
  {
    path: '*',
    Component: NotFound,
  },
]);
