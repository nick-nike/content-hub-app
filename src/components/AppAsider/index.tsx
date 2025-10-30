import type { FC } from 'react';
import { Link } from 'react-router-dom';

const AppAsider: FC = () => {
    return (
        <>
            <div className="absolute top-0 left-0 min-h-screen w-20 overflow-x-hidden overflow-y-auto bg-gray-200 transition-all hover:w-56">
                <div className="flex flex-col items-center pt-4">
                    <div className="mb-2 flex size-14 items-center justify-center rounded-lg bg-gray-700 text-2xl font-bold text-white">
                        A
                    </div>
                    <span className="text-sm font-semibold">My App</span>
                </div>
                <nav className="mt-4">
                    <ul className="space-y-2">
                        <li>
                            <Link to="/" className="block rounded px-4 py-2 text-gray-700 hover:bg-gray-300">
                                Home
                            </Link>
                        </li>
                        <li>
                            <Link to="/about" className="block rounded px-4 py-2 text-gray-700 hover:bg-gray-300">
                                About
                            </Link>
                        </li>
                        <li>
                            <Link to="/contact" className="block rounded px-4 py-2 text-gray-700 hover:bg-gray-300">
                                Contact
                            </Link>
                        </li>
                    </ul>
                </nav>
            </div>
            <div className="w-20" />
        </>
    );
};

export { AppAsider };
