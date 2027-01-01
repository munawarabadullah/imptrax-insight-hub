import { useState, useEffect, useCallback } from 'react';
import { cn } from '@/lib/utils';
import { supabase } from '@/integrations/supabase/client';

export interface CaptchaProof {
  token: string;
  selection: number[];
}

interface PatternCaptchaProps {
  onVerify: (verified: boolean, proof?: CaptchaProof) => void;
  className?: string;
}

const COLORS = {
  red: 'bg-red-500',
  blue: 'bg-blue-500',
  green: 'bg-green-500',
  orange: 'bg-orange-500'
} as const;

const LABEL_COLORS = {
  red: 'text-red-600',
  blue: 'text-blue-600',
  green: 'text-green-600',
  orange: 'text-orange-600'
} as const;

type ColorKey = keyof typeof COLORS;

interface GridSquare {
  id: number;
  color: ColorKey;
  isClicked: boolean;
}

export const PatternCaptcha = ({ onVerify, className }: PatternCaptchaProps) => {
  const [grid, setGrid] = useState<GridSquare[]>([]);
  const [targetColor, setTargetColor] = useState<ColorKey>('green');
  const [token, setToken] = useState<string | null>(null);
  const [isVerified, setIsVerified] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [loadError, setLoadError] = useState(false);

  // The challenge comes from the server, which re-checks the answer on submit.
  const loadChallenge = useCallback(async () => {
    setLoadError(false);
    setIsVerified(false);
    setShowResult(false);
    setToken(null);
    setGrid([]);
    try {
      const { data, error } = await supabase.functions.invoke('submit-contact-form', {
        body: { action: 'challenge' }
      });
      if (error || !data?.token || !Array.isArray(data.grid)) throw error ?? new Error('No challenge');
      setTargetColor(data.targetColor as ColorKey);
      setToken(data.token);
      setGrid((data.grid as ColorKey[]).map((color, id) => ({ id, color, isClicked: false })));
    } catch {
      setLoadError(true);
    }
  }, []);

  useEffect(() => {
    loadChallenge();
  }, [loadChallenge]);

  const handleSquareClick = (id: number) => {
    if (isVerified || showResult) return;

    setGrid(grid.map(square =>
      square.id === id
        ? { ...square, isClicked: !square.isClicked }
        : square
    ));
  };

  const verifyPattern = () => {
    if (!token) return;
    const targetSquares = grid.filter(square => square.color === targetColor);
    const clicked = grid.filter(square => square.isClicked);
    const isCorrect = targetSquares.length > 0 &&
      clicked.length === targetSquares.length &&
      clicked.every(square => square.color === targetColor);

    setIsVerified(isCorrect);
    setShowResult(true);
    if (isCorrect) {
      onVerify(true, { token, selection: clicked.map(square => square.id) });
    } else {
      onVerify(false);
      setTimeout(() => {
        loadChallenge();
      }, 2000);
    }
  };

  return (
    <div className={cn("p-6 border border-input rounded-lg bg-card", className)}>
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-foreground mb-2">
          Security Verification
        </h3>
        <p className="text-sm text-muted-foreground">
          Click all the <span className={cn("font-bold uppercase", LABEL_COLORS[targetColor])}>{targetColor}</span> squares
        </p>
      </div>

      {loadError ? (
        <div className="text-center mb-4">
          <p className="text-sm text-destructive mb-3">The security check could not be loaded.</p>
          <button
            type="button"
            onClick={loadChallenge}
            className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
          >
            Try again
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-4 gap-2 mb-4 max-w-48 mx-auto min-h-[13.5rem]">
            {grid.map((square) => (
              <button
                key={square.id}
                type="button"
                aria-label={`${square.color} square ${square.id + 1}`}
                aria-pressed={square.isClicked}
                onClick={() => handleSquareClick(square.id)}
                className={cn(
                  "w-12 h-12 border-2 border-border rounded transition-all duration-200",
                  COLORS[square.color],
                  square.isClicked && "ring-2 ring-ring ring-offset-2",
                  isVerified && square.color === targetColor && "ring-2 ring-green-500 ring-offset-2"
                )}
                disabled={showResult}
              />
            ))}
          </div>

          <div className="text-center">
            {!showResult ? (
              <button
                type="button"
                onClick={verifyPattern}
                disabled={!token}
                className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors disabled:opacity-50"
              >
                Verify
              </button>
            ) : (
              <div className="flex items-center justify-center gap-2">
                {isVerified ? (
                  <>
                    <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span className="text-green-600 text-sm font-medium">Verified!</span>
                  </>
                ) : (
                  <>
                    <div className="w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span className="text-red-600 text-sm font-medium">Try again...</span>
                  </>
                )}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};
