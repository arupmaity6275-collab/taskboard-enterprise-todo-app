import { RouterProvider } from 'react-router-dom';
import { StoreProvider } from '@/app/providers/StoreProvider';
import { QueryProvider } from '@/app/providers/QueryProvider';
import { ThemeProvider } from '@/app/providers/ThemeProvider';
import { router } from '@/app/routes/router';

/**
 * Composition root: wires up global providers in the order they depend on
 * each other (Redux store first, since ThemeProvider reads from it), then
 * hands off to the router for everything else.
 */
function App() {
  return (
    <StoreProvider>
      <QueryProvider>
        <ThemeProvider>
          <RouterProvider router={router} />
        </ThemeProvider>
      </QueryProvider>
    </StoreProvider>
  );
}

export default App;
