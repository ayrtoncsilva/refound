import { BrowserRouter } from 'react-router-dom';

import { AuthRoutes } from './AuthRoutes';
import { EmployeerRoutes } from './EmployeerRoutes';

export function Routes () {
    return (
        <BrowserRouter>
            <EmployeerRoutes />
        </BrowserRouter>
    );
}