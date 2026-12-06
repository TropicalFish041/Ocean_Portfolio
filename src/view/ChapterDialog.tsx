'use client';

import { useEffect, useRef } from 'react';
import type { ChapterViewModel } from '../interface_adapter/ChapterViewModel';
import ArtTimeline from './ArtTimeline';
import MiscellaneousGallery from './MiscellaneousGallery';

interface Props {
  chapter: ChapterViewModel | null;
  onClose: () => void;
}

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
          {chapter.id === 'shark' ? <ArtTimeline /> : chapter.id === 'experience' ? <MiscellaneousGallery /> : chapter.items.map((item) => (
            <article key={item.title}>
              {item.title === 'CV' ? (
                <p><a href="/cv/Ruoshui_Deng_CV.pdf" download="Ruoshui_Deng_CV.pdf">{item.text}</a></p>
              ) : (
                <>
                  <h3>{item.title}</h3>
                  <p>{chapter.id === 'contact' && item.title === 'Github'
                    ? <a href="https://github.com/TropicalFish041" target="_blank" rel="noopener noreferrer">{item.text}</a>
                    : item.text}</p>
                </>
              )}
            </article>
          ))}
        </div>
      )}
    </dialog>
  );
}
