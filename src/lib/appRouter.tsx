import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { Router, type Navigator } from 'react-router-dom';
import { createBrowserHistory, createMemoryHistory } from '@remix-run/router';

/**
 * O mesmo componente `Router` no servidor e no cliente.
 * BrowserRouter e StaticRouter são tipos diferentes e quebram a hidratação.
 */
export function AppRouter({
  ssrPath,
  children,
}: {
  ssrPath?: string;
  children: ReactNode;
}) {
  const history = useMemo(() => {
    if (typeof window === 'undefined') {
      return createMemoryHistory({
        initialEntries: [ssrPath && ssrPath.length > 0 ? ssrPath : '/'],
        v5Compat: true,
      });
    }
    return createBrowserHistory({ window, v5Compat: true });
  }, [ssrPath]);

  const [state, setState] = useState({
    action: history.action,
    location: history.location,
  });

  useEffect(() => {
    return history.listen((update) => {
      setState({ action: update.action, location: update.location });
    });
  }, [history]);

  return (
    <Router
      location={state.location}
      navigationType={state.action}
      navigator={history as unknown as Navigator}
    >
      {children}
    </Router>
  );
}
