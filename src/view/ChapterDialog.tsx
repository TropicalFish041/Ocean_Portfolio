'use client';

import { useEffect, useRef } from 'react';
import type { ChapterViewModel } from '../interface_adapter/ChapterViewModel';
import ArtTimeline from './ArtTimeline';
import MiscellaneousGallery from './MiscellaneousGallery';

interface Props {
  chapter: ChapterViewModel | null;
  onClose: () => void;
}

const PROJECT_LINKS: Record<string, string> = {
  'LatinSubSense': 'https://github.com/TropicalFish041/LatinSubSense',
  'Tonnetz-music': 'https://github.com/Belinda-Tang/Tonnetz-music',
  'Bird Species Interaction Network': 'https://github.com/nabihat101/project_2',
  'AACorn · Visual AAC Communication Board': 'https://github.com/TropicalFish041/AACorn-Visual-AAC-Communication-Board',
  "Noah's Resonance · Team Cobalt": 'https://github.com/AlgaePlant/teamCobalt',
  'Ocean Portfolio': 'https://github.com/TropicalFish041/Ocean_Portfolio',
};

/** A single accessible dialog contains all visible text on the site. */
export default function ChapterDialog({ chapter, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (chapter && !dialog.open) dialog.showModal();
    if (!chapter && dialog.open) dialog.close();
  }, [chapter]);

  return (
    <dialog ref={ref} className="detail-dialog" aria-labelledby="detail-title"
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      {chapter && (
        <div className="detail-dialog__content">
          <button className="detail-dialog__close" type="button" onClick={onClose} aria-label="Close information">×</button>
          <h2 id="detail-title">{chapter.title}</h2>
          {chapter.id === 'shark' ? <ArtTimeline /> : chapter.id === 'experience' ? <MiscellaneousGallery /> : chapter.items.map((item) => {
            // Project descriptions begin with a short role followed by ' · '.
            const roleEnd = chapter.id === 'projects' ? item.text.indexOf(' · ') : -1;
            return (
              <article key={item.title}>
                {item.title === 'CV' ? (
                  <p><a href="/cv/Ruoshui_Deng_CV.pdf" download="Ruoshui_Deng_CV.pdf">{item.text}</a></p>
                ) : (
                  <>
                    <h3 className={roleEnd >= 0 ? 'project-title-with-subtitle' : undefined}>
                      {chapter.id === 'projects' && PROJECT_LINKS[item.title]
                        ? <a href={PROJECT_LINKS[item.title]} target="_blank" rel="noopener noreferrer">{item.title}</a>
                        : item.title}
                    </h3>
                    {roleEnd >= 0 && <p className="project-subtitle">{item.text.slice(0, roleEnd)}</p>}
                    <p>{chapter.id === 'contact' && item.title === 'Github'
                      ? <a href="https://github.com/TropicalFish041" target="_blank" rel="noopener noreferrer">{item.text}</a>
                      : roleEnd >= 0 ? item.text.slice(roleEnd + 3) : item.text}</p>
                  </>
                )}
              </article>
            );
          })}
        </div>
      )}
    </dialog>
  );
}
