import React from 'react';
import { PortfolioProject } from '../data/portfolioProjects';
import './portfolio.css';

const colors: Record<string,string> = {
  popcard:'#257960',
  'cap-investment':'#334866', 'gueliz-properties':'#c1a17e', 'sali-commodities':'#579583',
  'imtiaz-taamine':'#f1b0d1', 'axeon-media':'#595787', 'cap-assur':'#3c61a5'
};

export function ProjectArt({project:p, wide=false}: {project:PortfolioProject; wide?:boolean}) {
  const posters = p.gallery.filter(item=>item.type === 'poster');
  const screens = posters.length ? posters : p.gallery.filter(item=>item.type === 'desktop');
  const paths = screens.map(item=>item.src);
  if (p.id === 'cap-assur') paths.push(p.detailImage, '/portfolio/branding/capassur-charte-cover.jpg',p.primaryImage);
  // Use exactly the same artwork and spacing on the home cards and project covers.
  const mosaic = posters.length ? [4,2,0,1,3,0,4,1,3,0] : [0,1,2,2,0,1,1,2,0];
  return <span data-art={p.slug} aria-hidden="true" style={{backgroundColor:colors[p.id]}}
    className={'pf-art '+(wide?'pf-wide ':'')+(posters.length?'pf-posters':'pf-sites')}>

      <span className="pf-wall">
        {mosaic.map((n,i)=><img key={i} alt="" decoding="async" src={paths[n % paths.length]} />)}
      </span>
  </span>;
}
