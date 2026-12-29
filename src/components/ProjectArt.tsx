import React from 'react';
import { PortfolioProject } from '../data/portfolioProjects';
import './portfolio.css';

const colors: Record<string,string> = {
  popcard:'#257960',
  'cap-investment':'#334866', 'gueliz-properties':'#c1a17e', 'sali-commodities':'#579583',
  'imtiaz-taamine':'#f1b0d1', 'axeon-media':'#595787', 'cap-assur':'#3c61a5'
};

export function ProjectArt({project:p, wide=false}: {project:PortfolioProject; wide?:boolean}) {
  if (['brand','automation','popcard'].includes(p.category)){
    const key=p.slug.split('-').at(-1)!;
    const hue:Record<string,string>={capassur:'#294784',gueliz:'#907255',cap:'#4b74a5',digicom:'#14735c',commodities:'#183b40',supervision:'#843460',whatsapp:'#3565a0'};
    if (!wide) {
      const columns = p.category==='brand' ? [[1,2],[2,0,1],[2,1]]
        : p.category==='popcard' ? [[2,2],[1,0,1,0],[2,2]]
        : key==='whatsapp' ? [[2,2],[0,1,0],[2,2]]
        : [[2,0,2],[1,0,2],[2,0,2]];
      return <span data-art={p.slug} aria-hidden="true" className={'pf-art prints '+p.category+' '+key} style={{backgroundColor:hue[key]}}>
        <span className="print-grid">
          {columns.map((order,c)=><span className="print-strip" key={c}>
            {order.map((n,i)=><img key={i} src={p.gallery[n].src} alt="" decoding="async"/>)}
          </span>)}
        </span>
      </span>
    }
    return <span data-art={p.slug} aria-hidden="true" className={'pf-art folio '+p.category+(wide?' pf-wide':'')+' '+key} style={{backgroundColor:hue[key]}}>
      {p.gallery.map((entry,i)=><img key={i} src={entry.src} alt="" decoding="async" className={'plate art-'+i}/>)}
    </span>;
  }
  const posters = p.gallery.filter(item=>item.type === 'poster');
  const screens = posters.length ? posters : p.gallery.filter(item=>item.type === 'desktop');
  const paths = screens.map(item=>item.src);
  if(p.id==='cap-assur')paths.push('/portfolio/franchise/2.png','/portfolio/franchise/3.png','/portfolio/franchise/4.png');
  // Use exactly the same artwork and spacing on the home cards and project covers.
  const mosaic = posters.length ? [4,2,0,1,3,0,4,1,3,0] : [0,1,2,2,0,1,1,2,0];
  return <span data-art={p.slug} aria-hidden="true" style={{backgroundColor:colors[p.id]}}
    className={'pf-art '+(wide?'pf-wide ':'')+(posters.length?'pf-posters':'pf-sites')}>

      <span className="pf-wall">
        {mosaic.map((n,i)=><img key={i} alt="" decoding="async" src={paths[n % paths.length]} />)}
      </span>
  </span>;
}
