import { Lock } from 'lucide-react';
import { Button } from './Button';
import { useNavigate } from 'react-router';

interface SessionGuardProps {
  onSignIn?: () => void;
  onGoHome?: () => void;
}

export function SessionGuard({ onSignIn, onGoHome }: SessionGuardProps) {
  const navigate = useNavigate();

  const handleSignIn = () => {
    if (onSignIn) {
      onSignIn();
    } else {
      navigate('/login');
    }
  };

  const handleGoHome = () => {
    if (onGoHome) {
      onGoHome();
    } else {
      navigate('/');
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div
        className="bg-card border border-border rounded-lg p-8 max-w-md w-full text-center shadow-[0_4px_20px_rgba(0,0,0,0.25)]"
        role="dialog"
        aria-modal="true"
        aria-labelledby="session-expired-title"
      >
        <div className="w-16 h-16 bg-destructive/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <Lock className="w-8 h-8 text-destructive" />
        </div>

        <h2 id="session-expired-title" className="mb-2">
          Your session has expired
        </h2>

        <p className="text-muted-foreground mb-6">
          Please sign in to continue
        </p>

        <Button
          variant="primary"
          onClick={handleSignIn}
          className="w-full mb-3"
        >
          Sign in
        </Button>

        <button
          onClick={handleGoHome}
          className="text-muted-foreground hover:text-foreground transition-colors"
        >
          Go to home
        </button>
      </div>
    </div>
  );
}
