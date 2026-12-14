import { Archive, FileClock, ImageOff, Lock, Play } from 'lucide-react';
import { useLayoutEffect, useRef, useState } from 'react';
import type { KeyboardEvent, ReactNode } from 'react';
import { PhotoPreview } from './PhotoPreview';
import { Skeleton } from './Skeleton';
import workerEmpty from '../assets/worker-empty.webp?inline';
import styles from './VideoCard.module.css';

interface VideoCardLabels {
  worker: string;
  comment: string;
  inaccessible: string;
  archived: string;
  unavailable: string;
  notReady: string;
  new: string;
  indicator: string;
}

const DEFAULT_LABELS: VideoCardLabels = {
  worker: 'Worker:',
  comment: 'Comment:',
  inaccessible: 'Inaccessible',
  archived: 'Archived',
  unavailable: 'Unavailable',
  notReady: 'Not ready',
  new: 'Unwatched',
  indicator: 'Marked',
};

type VideoCardTone = 'success' | 'warning' | 'danger';

interface VideoCardMetric {
  /** Shown before " = ", e.g. "Time from predip to attach". */
  label: ReactNode;
  /** Already formatted, e.g. "0:58s". */
  value: ReactNode;
  /** Colours the value. Omit for the default text colour. */
  tone?: VideoCardTone;
}

interface VideoCardWorker {
  name: string;
  /** Photo URL. Missing or broken -> empty avatar. */
  photo?: string;
  /** Small grey line under the name, e.g. a role or a shift. */
  note?: ReactNode;
}

/**
 * One row of a video list. Presentational: dates, translations and the choice
 * between "inaccessible", "archived", "unavailable" and "notReady" are decided by the app and passed in.
 */
interface VideoCardProps {
  /** Thumbnail URL. A skeleton of the same size covers the thumbnail until the image has loaded. */
  preview?: string;
  /** Tile shown when `preview` is missing or fails to load: a lock + caption (access closed), an archive + caption, a crossed-out frame + caption (file missing, no lock), a file-clock + caption (video not processed yet), or a bare play icon. */
  previewFallback?: 'inaccessible' | 'archived' | 'unavailable' | 'notReady' | 'play';
  /** Called once when the thumbnail fails, e.g. to log it. */
  onPreviewError?: () => void;
  /** Alt text of the thumbnail. Defaults to "Video preview: {comment}". */
  previewAlt?: string;
  /** Already formatted, e.g. "Oct 09, 12:32AM". */
  dateTime?: string;
  /** Category. */
  title?: ReactNode;
  /** Note under the title, clamped to two lines. */
  description?: ReactNode;
  /** Extra lines under the description, e.g. a severity line. */
  meta?: ReactNode;
  /** "label = value" pairs in one wrapping row under the date, values coloured by `tone`. Without `worker` the row spans the full width. */
  metrics?: VideoCardMetric[];
  worker?: VideoCardWorker;
  /** Full-width row under the details and the worker. One line, truncated with an ellipsis. */
  comment?: string;
  /** Seen before. Unset counts as not viewed and shows the "Unwatched" badge. */
  viewed?: boolean;
  /** Last opened video: blue ring. */
  current?: boolean;
  /** Makes the whole row a button with the hover ring. Omit when the row sits inside a link. */
  onClick?: () => void;
  /** Hover / press feedback without making the row a button. For rows inside a link, which owns navigation and focus. Implied by `onClick`. */
  hoverable?: boolean;
  /**
   * Dot in the bottom-right corner, under `actions`. `true` is the brand colour; a tone
   * ('success' | 'warning' | 'danger') colours it like a metric value. Its caption is
   * `labels.indicator`.
   */
  indicator?: boolean | VideoCardTone;
  /** Trailing slot, e.g. a bookmark button. It must stop click propagation itself. */
  actions?: ReactNode;
  /** Visible strings, for translation. Missing keys fall back to English. */
  labels?: Partial<VideoCardLabels>;
  'aria-label'?: string;
  className?: string;
  'data-testid'?: string;
}

function VideoCardRoot({
  preview,
  previewFallback = 'inaccessible',
  onPreviewError,
  previewAlt,
  dateTime,
  title,
  description,
  meta,
  metrics,
  worker,
  comment,
  viewed = false,
  current,
  onClick,
  hoverable,
  indicator,
  actions,
  labels,
  'aria-label': ariaLabel,
  className,
  'data-testid': dataTestId,
}: VideoCardProps) {
  const text = { ...DEFAULT_LABELS, ...labels };
  const [failedPreview, setFailedPreview] = useState<string>();
  const [failedPhoto, setFailedPhoto] = useState<string>();

  const [loadedPreview, setLoadedPreview] = useState<string>();
  const previewRef = useRef<HTMLImageElement>(null);

  const showPreview = !!preview && failedPreview !== preview;
  const previewLoading = showPreview && loadedPreview !== preview;

  // A cached image can be ready before `onLoad` is heard; check before paint so it never flashes the placeholder.
  useLayoutEffect(() => {
    const img = previewRef.current;
    if (img?.complete && img.naturalWidth > 0) setLoadedPreview(preview);
  }, [preview]);
  const photo = worker?.photo;
  const showPhoto = !!photo && failedPhoto !== photo;

  const interactive = !!onClick;

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget) return;
    if (e.key === 'Enter') {
      onClick?.();
    } else if (e.key === ' ') {
      e.preventDefault();
      onClick?.();
    }
  };

  const rootClass = [
    styles.root,
    (interactive || hoverable) && styles.interactive,
    current && styles.current,
    actions != null && styles.hasActions,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const interactiveProps = interactive
    ? {
        role: 'button' as const,
        tabIndex: 0,
        'aria-label': ariaLabel ?? (comment ? `Video ${comment}` : 'Video'),
        onClick,
        onKeyDown: handleKeyDown,
      }
    : { 'aria-label': ariaLabel };

  return (
    <div className={rootClass} data-testid={dataTestId} {...interactiveProps}>
      <div className={styles.side}>
        <div className={styles.thumb}>
          {showPreview ? (
            <>
              {/* A new element per URL, so a previous picture never stands in for the next one. */}
              <img
                key={preview}
                ref={previewRef}
                className={`${styles.thumbImg} ${previewLoading ? styles.thumbImgLoading : ''}`}
                src={preview}
                alt={previewAlt ?? (comment ? `Video preview: ${comment}` : 'Video preview')}
                loading="lazy"
                decoding="async"
                onLoad={() => setLoadedPreview(preview)}
                onError={() => {
                  setFailedPreview(preview);
                  onPreviewError?.();
                }}
              />
              {previewLoading && (
                <Skeleton
                  className={styles.thumbPlaceholder}
                  width="100%"
                  height="100%"
                  data-testid="video-card-preview-placeholder"
                />
              )}
            </>
          ) : (
            <div className={`${styles.tile} ${previewFallback === 'play' ? styles.tilePlay : ''}`}>
              {previewFallback === 'play' ? (
                <Play size={20} aria-hidden="true" />
              ) : (
                <>
                  {/* `icon` class: host apps with a global `svg` size rule skip `_icon_` wrappers */}
                  <span className={styles.icon}>
                    {previewFallback === 'archived' ? (
                      <Archive size={12} strokeWidth={1} aria-hidden="true" />
                    ) : previewFallback === 'unavailable' ? (
                      <ImageOff size={12} strokeWidth={1} aria-hidden="true" />
                    ) : previewFallback === 'notReady' ? (
                      <FileClock size={12} strokeWidth={1} aria-hidden="true" />
                    ) : (
                      <Lock size={12} strokeWidth={1} aria-hidden="true" />
                    )}
                  </span>
                  <span>
                    {previewFallback === 'archived'
                      ? text.archived
                      : previewFallback === 'unavailable'
                        ? text.unavailable
                        : previewFallback === 'notReady'
                          ? text.notReady
                          : text.inaccessible}
                  </span>
                </>
              )}
            </div>
          )}
        </div>
        {!viewed && <span className={styles.badge}>{text.new}</span>}
      </div>

      <div className={styles.main}>
        <div className={`${styles.columns} ${metrics?.length && !worker ? styles.columnsWide : ''}`}>
          <div className={styles.info}>
            {dateTime != null && <div className={styles.date}>{dateTime}</div>}
            {metrics && metrics.length > 0 && (
              <div className={styles.metrics}>
                {metrics.map((metric, i) => (
                  <span key={i} className={styles.metric}>
                    {metric.label} ={' '}
                    <span className={metric.tone ? styles[`tone-${metric.tone}`] : undefined}>{metric.value}</span>
                  </span>
                ))}
              </div>
            )}
            {title != null && <div className={styles.title}>{title}</div>}
            {description != null && <div className={styles.description}>{description}</div>}
            {meta != null && <div className={styles.meta}>{meta}</div>}
          </div>

          {worker && (
            <div className={styles.aside}>
              <div className={styles.worker}>
                <div className={styles.label}>{text.worker}</div>
                <div className={styles.workerRow}>
                  {showPhoto ? (
                    <PhotoPreview src={photo}>
                      <img
                        className={styles.photo}
                        src={photo}
                        alt={`Photo of ${worker.name}`}
                        loading="lazy"
                        decoding="async"
                        onError={() => setFailedPhoto(photo)}
                      />
                    </PhotoPreview>
                  ) : (
                    <img className={styles.photo} src={workerEmpty} alt="" aria-hidden="true" />

                  )}
                  <div className={styles.workerText}>
                    <div className={styles.workerName}>{worker.name}</div>
                    {worker.note != null && <div className={styles.workerNote}>{worker.note}</div>}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {comment && (
          <div className={styles.comment} title={comment}>
            <span className={styles.srOnly}>{text.comment} </span>
            {comment}
          </div>
        )}
      </div>

      {actions != null && <div className={styles.actions}>{actions}</div>}
      {indicator && (
        <span
          className={`${styles.indicator} ${typeof indicator === 'string' ? styles[`dot-${indicator}`] : ''}`}
          role="img"
          aria-label={text.indicator}
        />
      )}
    </div>
  );
}

/** Loading placeholder with the same footprint as a row. */
function VideoCardSkeleton({
  className,
  'data-testid': dataTestId,
}: Pick<VideoCardProps, 'className' | 'data-testid'>) {
  return (
    <div className={`${styles.root} ${className ?? ''}`} data-testid={dataTestId} aria-hidden="true">
      <div className={styles.side}>
        <Skeleton width={72} height={48} />
      </div>
      <div className={styles.main}>
        <div className={styles.info}>
          <Skeleton variant="text" width="40%" />
          <Skeleton variant="text" width="65%" />
          <Skeleton variant="text" width="90%" />
        </div>
      </div>
    </div>
  );
}

export const VideoCard = Object.assign(VideoCardRoot, { Skeleton: VideoCardSkeleton });
