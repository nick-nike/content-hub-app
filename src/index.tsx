import './assets/css/global.css';

import { lazy, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Outlet, Route, Routes } from 'react-router-dom';

import { AppLayout } from './components/AppLayout';
import { config } from './config';

const AboutMain = lazy(() => import('./modules/about').then(module => ({ default: module.Main })));

const root = createRoot(document.getElementById('root') as HTMLElement);
root.render(
    <BrowserRouter>
        <Routes>
            <Route
                path="/"
                element={(
                    <AppLayout>
                        <Suspense fallback={<div>Loading...</div>}>
                            <Outlet />
                        </Suspense>
                    </AppLayout>
                )}
            >
                <Route index element={<div>Welcome</div>} />
                <Route path="about" element={<AboutMain />} />
                <Route path="contact" element={<div>this is contact page</div>} />
                <Route path="*" element={<div>Page Not Found</div>} />
            </Route>
        </Routes>
    </BrowserRouter>,
);

console.log(`React app is running on ${config.ENV} environment`);
