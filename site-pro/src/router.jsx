// Routeur minimal (pas de dépendance) : pathname + history API.
import { createContext, useContext, useEffect, useState } from 'react';

const RouterContext = createContext({ path: '/', search: '', navigate: () => {} });

export function RouterProvider({ children }) {
  const read = () => ({ path: window.location.pathname, search: window.location.search });
  const [loc, setLoc] = useState(read);

  useEffect(() => {
    const onPop = () => setLoc(read());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const navigate = (to) => {
    const [pathAndSearch, hash] = to.split('#');
    window.history.pushState({}, '', to);
    setLoc(read());
    requestAnimationFrame(() => {
      const target = hash && document.getElementById(hash);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
      else window.scrollTo(0, 0);
    });
    return pathAndSearch;
  };

  return <RouterContext.Provider value={{ ...loc, navigate }}>{children}</RouterContext.Provider>;
}

export const useRouter = () => useContext(RouterContext);

export function Link({ to, children, onClick: onClickProp, ...rest }) {
  const { navigate } = useRouter();
  const onClick = (e) => {
    onClickProp?.(e);
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    navigate(to);
  };
  return (
    <a href={to} onClick={onClick} {...rest}>
      {children}
    </a>
  );
}
