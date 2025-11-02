import { AppLogo } from './AppLogo';
import { Navigation } from './Navigation';
import { StreakCounter } from '@/components/scholar/StreakCounter';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <div className="mr-4 flex">
          <AppLogo />
        </div>
        <Navigation />
        <div className="flex flex-1 items-center justify-end space-x-4">
          <StreakCounter />
        </div>
      </div>
    </header>
  );
}
