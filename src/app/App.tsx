import { RouterProvider } from 'react-router';
import { ThemeProvider } from './contexts/ThemeContext';
import { UserProvider } from './contexts/UserContext';
import { ResumeProvider } from './contexts/ResumeContext';
import { router } from './routes';

export default function App() {
  return (
    <ThemeProvider>
      <UserProvider>
        <ResumeProvider>
          <RouterProvider router={router} />
        </ResumeProvider>
      </UserProvider>
    </ThemeProvider>
  );
}