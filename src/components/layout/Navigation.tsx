'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { buttonVariants } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Menu, BookOpen } from 'lucide-react';
import { Button } from '../ui/button';
import { AppLogo } from './AppLogo';
import { useState } from 'react';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/bookmarks', label: 'Bookmarks' },
  { href: '/learning-path', label: 'Learning Path' },
];

export function Navigation() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <nav className="hidden md:flex items-center gap-2">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              buttonVariants({ variant: 'ghost', size: 'sm' }),
              pathname === link.href
                ? 'bg-secondary text-secondary-foreground'
                : 'text-muted-foreground'
            )}
          >
            {link.label}
          </Link>
        ))}
      </nav>
      <div className="md:hidden">
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon">
              <Menu />
              <span className="sr-only">Open Menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left">
              <div className="p-4">
                <div className="mb-8">
                  <AppLogo />
                </div>
                <nav className="flex flex-col gap-4">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className={cn(
                        buttonVariants({ variant: 'ghost', size: 'sm' }),
                        'justify-start',
                        pathname === link.href
                          ? 'bg-secondary text-secondary-foreground'
                          : 'text-muted-foreground'
                      )}
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
              </div>
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}
