import {searchPages} from '../data/searchPages';
import { flushSync } from 'react-dom';
import { syncProjectScroll } from '../components/MotionPrimitives';
import React, { useState, useEffect, useCallback, createContext, useContext } from 'react';

export type AppRoute =
  | { type: 'client-space' }
  | { type: 'home' }
  | { type: 'questionnaire-web' }
  | { type: 'questionnaire-community' }
  | { type: 'questionnaire-branding' }
  | { type: 'projects-gallery' }
  | { type: 'project-case-study'; slug: string }
  | { type: 'service-detail'; slug: string };

export function parseRoute(pathname: string): AppRoute {
  // Normalize pathname: remove trailing slash except for root
  const cleanPath = pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;

  if (cleanPath === '' || cleanPath === '/') {
    return { type: 'home' };
  }
  if(['/mon-espace','/app','/connexion','/inscription','/verification','/mot-de-passe-oublie','/reinitialisation'].includes(cleanPath)||cleanPath.startsWith('/mon-espace/')) return {type:'client-space'};
  if (cleanPath === '/creation-de-site-web') {
    return { type: 'questionnaire-web' };
  }
  if (cleanPath === '/community-management') {
    return { type: 'questionnaire-community' };
  }
  if (cleanPath === '/identite-visuelle') {
    return { type: 'questionnaire-branding' };
  }
  if (cleanPath === '/projets' || cleanPath === '/realisations') {
    return { type: 'projects-gallery' };
  }
  if (cleanPath.startsWith('/projet/')) {
    const slug = cleanPath.slice('/projet/'.length);
    return { type: 'project-case-study', slug };
  }
  if (cleanPath.startsWith('/services/')) {
    const slug = cleanPath.slice('/services/'.length);
    return { type: 'service-detail', slug };
  }
  if (cleanPath.startsWith('/service/')) {
    const slug = cleanPath.slice('/service/'.length);
    return { type: 'service-detail', slug };
  }
  // Fallback to home
  return { type: 'home' };
}

interface RouterContextValue {
  route: AppRoute;
  pathname: string;
  navigate: (path: string, options?: { replace?: boolean; scroll?: boolean }) => void;
}

const RouterContext = createContext<RouterContextValue | null>(null);

export function useRouter(): RouterContextValue {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter must be used within a RouterProvider');
  }
  return ctx;
}

export interface RouterProviderProps {
  children: React.ReactNode;
}

export function RouterProvider({ children }: RouterProviderProps) {
  const [pathname, setPathname] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return window.location.pathname;
    }
    return '/';
  });

  const [route, setRoute] = useState<AppRoute>(() => parseRoute(pathname));

  useEffect(()=>{
    const key=pathname.replace(/^\/|\/$/g,'');
    const seo=searchPages[key];
    const link=document.querySelector<HTMLLinkElement>('link[rel=canonical]');
    if(link)link.href=location.origin+'/'+(key?key+'/':'');
    if(seo)document.querySelector('meta[name=description]')?.setAttribute('content',seo[1]);
  },[pathname]);

  // Scope the shared element to the visible card (mobile and desktop coexist).
  const move = useCallback((path:string, y:number, slug?:string) => {
    const art = () => Array.from(document.querySelectorAll<HTMLElement>('[data-art]')).find(el=>{
      if (el.dataset.art!==slug) return false;
      const r=el.getBoundingClientRect();
      return r.width>0 && r.bottom>0 && r.top<innerHeight;
    });
    const commit = () => {
      flushSync(()=>{setPathname(path);setRoute(parseRoute(path))});
      window.scrollTo({top:y,behavior:'instant'});
      syncProjectScroll();
    };
    const source=slug && art();
    if(!source || !document.startViewTransition || matchMedia('(prefers-reduced-motion:reduce)').matches){
      commit();
      return;
    }
    source.style.viewTransitionName='project-cover';
    const transition=document.startViewTransition(()=>{
      source.style.viewTransitionName='';
      commit();
      const target=art();
      if(target) target.style.viewTransitionName='project-cover';
      const heading=document.querySelector<HTMLElement>('.pf-heading h1');
      (heading || target?.closest('button'))?.focus({preventScroll:true});
    });
    transition.finished.finally(()=>{
      document.querySelectorAll<HTMLElement>('[data-art]').forEach(el=>el.style.viewTransitionName='');
    });
  },[]);

  useEffect(() => {
    const previous=history.scrollRestoration;
    history.scrollRestoration='manual';
    const handlePopState = () => {
      const entry=history.state || {};
      const path=window.location.pathname;
      const target=parseRoute(path);
      const slug=target.type==='project-case-study'?target.slug:entry.card;
      move(path,entry.cardY ?? 0,slug);
    };
    window.addEventListener('popstate', handlePopState);
    return () => {
      history.scrollRestoration=previous;
      window.removeEventListener('popstate', handlePopState);
    };
  }, [move]);

  const navigate = useCallback((path: string, options?: { replace?: boolean; scroll?: boolean }) => {
    if (typeof window === 'undefined') return;
    const target=parseRoute(path);
    if(target.type==='project-case-study'){
      if(!options?.replace){
        history.replaceState({...history.state,cardY:window.scrollY,card:target.slug},'');
        history.pushState({portfolioOrigin:location.pathname},'',path);
      } else {
        history.replaceState({portfolioOrigin:history.state?.portfolioOrigin},'',path);
      }
      move(path,0,target.slug);
      return;
    }
    if(options?.replace)history.replaceState({},'',path);
    else history.pushState({},'',path);
    setPathname(path);
    setRoute(target);
    if(options?.scroll!==false){ window.scrollTo({top:0,behavior:'instant'}); syncProjectScroll(); }
  },[move]);

  return (
    <RouterContext.Provider value={{ route, pathname, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
  replace?: boolean;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  children?: React.ReactNode;
  target?: string;
}

export function Link({ to, replace, onClick, children, ...props }: LinkProps) {
  const { navigate } = useRouter();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (
      !e.defaultPrevented &&
      e.button === 0 &&
      !e.metaKey &&
      !e.altKey &&
      !e.ctrlKey &&
      !e.shiftKey &&
      (!props.target || props.target === '_self')
    ) {
      e.preventDefault();
      onClick?.(e);
      navigate(to, { replace });
    } else {
      onClick?.(e);
    }
  };

  return (
    <a href={to} onClick={handleClick} {...props}>
      {children}
    </a>
  );
}
