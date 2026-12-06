import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { useTeacherLeaderboard, type LeaderboardRow } from '../../hooks/useLeaderboard';
import { Podium, LbRow, type LbMode } from './LeaderboardRows';

interface LeaderboardModalProps {
  rows: LeaderboardRow[];
  currentUserId: string | null;
  onClose: () => void;
}

type Tab = 'elevi' | 'profesori';

/**
 * The full roster, opened from LeaderboardCard's "Leaderboard" key. Two boards
 * behind two tabs, because students and teachers earn differently: students are
 * ranked by total XP, teachers (who get no XP) by the daily streak. Each tab has
 * the podium of the first three, every other place as a card row, and a bar at
 * the bottom that shows your own place on that board only while it is out of
 * sight in the list. A teacher or admin
 * opens on the teachers' tab, a student on the students' one. Portaled to
 * document.body, because the right rail is position:fixed with its own stacking
 * context (a modal left inside it ended up under the navbar and the other rail).
 */
export function LeaderboardModal({ rows: studentRows, currentUserId, onClose }: LeaderboardModalProps) {
  const role = window.BMAuth?.role ?? null;
  const [tab, setTab] = useState<Tab>(role && role !== 'elev' ? 'profesori' : 'elevi');
  const teachers = useTeacherLeaderboard(true);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const isT = tab === 'profesori';
  const mode: LbMode = isT ? 'streak' : 'xp';
  const rows = isT ? teachers.rows : studentRows;
  const loading = isT && !teachers.ready;
  const me = currentUserId ? rows.find((r) => r.userId === currentUserId) : undefined;
  const rest = rows.slice(3);

  /* "Locul tău" at the bottom shows only while your own place is out of sight in the list (far down, or scrolled away). */
  const bodyRef = useRef<HTMLDivElement>(null);
  const [meSeen, setMeSeen] = useState(true);
  useEffect(() => {
    const root = bodyRef.current;
    if (!root || !me || loading) { setMeSeen(true); return; }
    const els = root.querySelectorAll('.lb-row.is-you, .lb-pod.is-you');
    if (!els.length) { setMeSeen(false); return; }
    const seen = new Map<Element, boolean>();
    els.forEach((el) => seen.set(el, false));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => seen.set(e.target, e.intersectionRatio >= 0.6));
        setMeSeen([...seen.values()].some(Boolean));
      },
      { root, threshold: [0, 0.6, 1] }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [tab, rows, me, loading]);

  const sub = isT
    ? `Profesorii, după seria zilnică · ${rows.length} ${rows.length === 1 ? 'profesor' : 'profesori'}`
    : `Toți elevii, după XP total · ${rows.length} ${rows.length === 1 ? 'elev' : 'elevi'}`;

  return createPortal(
    <div className="classes-modal">
      <div className="classes-modal__backdrop" onClick={onClose} />
      <div className="classes-modal__dialog cap-leaderboard-modal lb-modal" role="dialog" aria-modal="true" aria-label="Clasament complet">
        <div className="lb-modal__head">
          <img className="lb-modal__ico" src="assets/images/gamification/leaderboard.svg" alt="" />
          <div className="lb-modal__t">
            <h3>Clasament</h3>
            <p>{loading ? 'Se încarcă...' : sub}</p>
          </div>
          <button type="button" className="cap-leaderboard-modal__close" onClick={onClose} aria-label="Închide">
            <X aria-hidden="true" />
          </button>
        </div>

        <div className="lb-tabs" role="tablist" aria-label="Alege clasamentul">
          <button type="button" role="tab" aria-selected={!isT} className={`lb-tab${!isT ? ' is-on' : ''}`} onClick={() => setTab('elevi')}>
            Elevi
          </button>
          <button type="button" role="tab" aria-selected={isT} className={`lb-tab${isT ? ' is-on' : ''}`} onClick={() => setTab('profesori')}>
            Profesori
          </button>
        </div>

        <div className={`lb-modal__body${me ? ' has-me' : ''}`} ref={bodyRef}>
          {loading ? (
            <p className="lb-modal__empty">Se încarcă clasamentul...</p>
          ) : rows.length === 0 ? (
            <p className="lb-modal__empty">
              {isT && teachers.failed
                ? 'Clasamentul profesorilor nu se poate încărca acum. Încearcă din nou puțin mai târziu.'
                : isT
                  ? 'Încă nu e niciun profesor în clasament.'
                  : 'Încă nu e niciun elev în clasament.'}
            </p>
          ) : (
            <>
              <Podium rows={rows.slice(0, 3)} currentUserId={currentUserId} big mode={mode} />
              {rest.length > 0 && (
                <ol className="lb-list lb-list--modal">
                  {rest.map((r) => (
                    <LbRow key={r.userId} row={r} you={r.userId === currentUserId} mode={mode} />
                  ))}
                </ol>
              )}
            </>
          )}
        </div>

        {me && (
          <div className={`lb-modal__me${meSeen ? '' : ' is-on'}`} aria-hidden={meSeen}>
            <span className="lb-modal__mel">Locul tău</span>
            <ol className="lb-list">
              <LbRow row={me} you mode={mode} />
            </ol>
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}
