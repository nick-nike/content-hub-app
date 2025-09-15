import type { FC, PropsWithChildren } from 'react';

import { cn } from '@/lib/utils';

import { AppAsider } from '../AppAsider';
import { AppFooter } from '../AppFooter';

type Props = {
    className?: string;
};

const AppLayout: FC<PropsWithChildren<Props>> = ({ children, className }) => {
    return (
        <div className={cn('min-h-screen flex', className)}>
            <AppAsider />
            <main className="flex flex-1 flex-col">
                <header className="bg-gray-800 p-4 text-white">
                    <h1 className="text-2xl">Welcome to My App</h1>
                </header>
                <section className="flex-1 p-4">
                    {children}
                </section>
                <AppFooter />
            </main>
        </div>
    );
};

export { AppLayout };
