import { ArrowUpRight } from 'lucide-react';
import { creatorsData, type CreatorItem } from '../content/siteContent';

const FIRST_ROW_CREATORS = creatorsData.slice(0, 7);
const SECOND_ROW_CREATORS = creatorsData.slice(7);

interface CreatorRowProps {
  creators: CreatorItem[];
  direction: 'left' | 'right';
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

function CreatorMarqueeRow({ creators, direction }: CreatorRowProps) {
  return (
    <div className={`creators-wall-row creators-wall-row--${direction}`}>
      <div className="creators-wall-track">
        <div className="creators-wall-group">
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

      <div className="creators-wall-stage">
        <CreatorMarqueeRow creators={FIRST_ROW_CREATORS} direction="left" />
        <CreatorMarqueeRow creators={SECOND_ROW_CREATORS} direction="right" />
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
