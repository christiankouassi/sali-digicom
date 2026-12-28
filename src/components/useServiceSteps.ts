import { useEffect, type RefObject } from 'react';

// Leave the browser in charge of scrolling outside the pinned service sequence.
export function useServiceSteps(trackRef: RefObject<HTMLElement | null>, count: number) {
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let last = -Infinity, total = 0, lastInput = 0, lastDirection = 0;
    let start: {x:number;y:number} | undefined;
    let swiped = false;
    function step(delta: number, event: Event, touch = false) {
      if (!delta || !event.cancelable || reduced.matches || document.body.style.overflow === 'hidden') return;
      const rect = track!.getBoundingClientRect();
      const interval = rect.height / count;
      const position = -rect.top / interval;
      const dir = Math.sign(delta);
      const now = performance.now();
      const before = position < -0.01;
      const after = position > count - 0.99;
      const reach = Math.max(Math.abs(delta),touch ? interval * .3 : 0);
      if ((before && (dir < 0 || rect.top > reach)) ||
          (after && (dir > 0 || -rect.top-(count-1)*interval > reach))) return;
      // Avoid treating the tail of a trackpad gesture as a second request.
      const tail = !touch && dir===lastDirection && now-lastInput<115;
      lastInput = now;
      lastDirection = dir;
      if (!tail) total = 0;
      if (!touch && (now-last<235 || (tail && Math.abs(delta)<25 && now-last<560))) {
        event.preventDefault();
        return;
      }
      if ((position<=0.01 && dir<0) || (position>=count-1.01 && dir>0)) return;
      event.preventDefault();
      total += Math.abs(delta);
      if (!touch && total<20) return;
      const next = before ? 0 : after ? count-1 :
        dir>0 ? Math.floor(position+.01)+1 : Math.ceil(position-.01)-1;
      last=now;
      total=0;
      if (touch) swiped=true;
      window.scrollTo({top:window.scrollY+rect.top+next*interval,behavior:'instant'});
    }
    const wheel = (event:WheelEvent)=>{
      if (event.ctrlKey || event.metaKey || Math.abs(event.deltaX)>Math.abs(event.deltaY)) return;
      const factor = event.deltaMode===1 ? 16 : event.deltaMode===2 ? innerHeight : 1;
      step(event.deltaY*factor,event);
    };
    const key = (event:KeyboardEvent)=>{
      if(event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
        (event.target as HTMLElement)?.closest('input,textarea,select,[contenteditable]'))return;
      if(event.key==='PageDown' || event.key==='PageUp')step((event.key==='PageDown'?1:-1)*innerHeight,event);
    };
    const begin = (event:TouchEvent)=>{
      swiped=false;
      const point=event.touches[0];
      start=event.touches.length===1 ? {x:point.clientX,y:point.clientY} : undefined;
    };
    const move = (event:TouchEvent)=>{
      if (!start || event.touches.length!==1 || reduced.matches) return;
      const point=event.touches[0];
      const delta=start.y-point.clientY;
      if (swiped) { if(event.cancelable)event.preventDefault(); return; }
      if (Math.abs(delta)<=Math.abs(start.x-point.clientX)) return;
      if (Math.abs(delta)>8) step(delta,event,true);
    };
    window.addEventListener('keydown',key);
    window.addEventListener('wheel',wheel,{passive:false});
    track.addEventListener('touchstart',begin,{passive:true});
    track.addEventListener('touchmove',move,{passive:false});
    return ()=>{
      window.removeEventListener('keydown',key);
      window.removeEventListener('wheel',wheel);
      track.removeEventListener('touchstart',begin);
      track.removeEventListener('touchmove',move);
    };
  },[trackRef,count]);
}
