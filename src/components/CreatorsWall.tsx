import { useEffect, useRef, type RefObject } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { creatorsData, type CreatorItem } from '../content/siteContent';

const FIRST_ROW_CREATORS = creatorsData.slice(0, 7);
const SECOND_ROW_CREATORS = creatorsData.slice(7);

interface CreatorRowProps {
  creators: CreatorItem[];
  direction: 'left' | 'right';
  speedPxPerSec: number;
  isPausedRef: RefObject<boolean>;
}

function CreatorCard({ creator, isDuplicate = false }: { creator: CreatorItem; isDuplicate?: boolean }) {
  return (
    <article
      className="creator-wall-card"
      aria-hidden={isDuplicate ? 'true' : undefined}
    >
      <img
        src={creator.image}
        alt={isDuplicate ? '' : creator.name}
        className="creator-wall-card-img"
        loading="eager"
        decoding="async"
        draggable={false}
      />
      <div className="creator-wall-card-scrim" aria-hidden="true" />
      <div className="creator-wall-card-glow" aria-hidden="true" />
      <div className="creator-wall-card-meta">
        <span className="creator-wall-card-tag">Creator Partner</span>
        <h3 className="creator-wall-card-name">{creator.name}</h3>
      </div>
    </article>
  );
}

function CreatorMarqueeRow({ creators, direction, speedPxPerSec, isPausedRef }: CreatorRowProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const firstGroupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const firstGroup = firstGroupRef.current;
    if (!track || !firstGroup) return;

    let groupWidth = firstGroup.getBoundingClientRect().width;
    let offset = direction === 'right' && groupWidth > 0 ? -groupWidth * 0.88 : 0;
    let initializedRight = direction !== 'right' || groupWidth > 0;
    let lastTime = performance.now();
    let rafId = 0;

    const updateWidth = () => {
      const nextWidth = firstGroup.getBoundingClientRect().width;
      if (nextWidth <= 0) return;
      groupWidth = nextWidth;
      if (direction === 'right' && !initializedRight) {
        offset = -groupWidth * 0.88;
        initializedRight = true;
      }
    };

    const resizeObserver = typeof ResizeObserver !== 'undefined'
      ? new ResizeObserver(updateWidth)
      : null;
    resizeObserver?.observe(firstGroup);
    window.addEventListener('resize', updateWidth, { passive: true });

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (groupWidth <= 0) {
        updateWidth();
      }

      if (!isPausedRef.current && groupWidth > 0) {
        if (direction === 'left') {
          offset -= speedPxPerSec * dt;
          if (offset <= -groupWidth) {
            offset += groupWidth;
          }
        } else {
          offset += speedPxPerSec * dt;
          if (offset >= 0) {
            offset -= groupWidth;
          }
        }
      }

      track.style.transform = `translate3d(${offset}px, 0, 0)`;
      rafId = requestAnimationFrame(tick);
    };

    track.style.transform = `translate3d(${offset}px, 0, 0)`;
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      window.removeEventListener('resize', updateWidth);
    };
  }, [direction, speedPxPerSec, isPausedRef]);

  return (
    <div className={`creators-wall-row creators-wall-row--${direction}`}>
      <div ref={trackRef} className="creators-wall-track">
        <div ref={firstGroupRef} className="creators-wall-group">
          {creators.map((creator) => (
            <div key={creator.id} className="creators-wall-item">
              <CreatorCard creator={creator} />
            </div>
          ))}
        </div>
        <div className="creators-wall-group" aria-hidden="true">
          {creators.map((creator) => (
            <div key={`${creator.id}-dup`} className="creators-wall-item">
              <CreatorCard creator={creator} isDuplicate />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function CreatorsWall() {
  const isPausedRef = useRef(false);

  const handlePointerEnter = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'touch') return;
    isPausedRef.current = true;
  };

  const handlePointerLeave = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'touch') return;
    isPausedRef.current = false;
  };

  return (
    <section
      id="creators"
      className="creators-wall-section"
      aria-labelledby="creators-heading"
    >
      <div className="container">
        <header className="creators-wall-header">
          <span className="section-eyebrow">Creators</span>
          <h2 id="creators-heading">
            Creators we&apos;ve <em className="font-editorial">worked with.</em>
          </h2>
          <p className="creators-wall-subtitle">
            Voices, storytellers and channels we&apos;ve partnered with across strategy, scripts and edits.
          </p>
        </header>
      </div>

      <div
        className="creators-wall-stage"
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        onPointerCancel={handlePointerLeave}
      >
        <CreatorMarqueeRow
          creators={FIRST_ROW_CREATORS}
          direction="left"
          speedPxPerSec={32}
          isPausedRef={isPausedRef}
        />
        <CreatorMarqueeRow
          creators={SECOND_ROW_CREATORS}
          direction="right"
          speedPxPerSec={26}
          isPausedRef={isPausedRef}
        />
      </div>

      <div className="container">
        <div className="creators-wall-footer">
          <a href="#work" className="creators-wall-cta">
            Explore selected work <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
