import type { LeaderboardRow } from '../../hooks/useLeaderboard';

const IMG = 'assets/images/gamification/';

/** 1250 -> "1.250" (Romanian grouping), so long totals stay readable. */
export function fmtXp(n: number): string {
  return n.toLocaleString('ro-RO');
}

/** 'xp' = students, 'streak' = teachers. Both show streak and XP; the mode only changes the small label under a name and which board it is. */
export type LbMode = 'xp' | 'streak';

/** A row opens that person's profile page; your own row opens your own profile. */
function profileHref(row: LeaderboardRow, you: boolean): string {
  return you ? 'profile.html' : `utilizator.html?u=${encodeURIComponent(row.userId)}`;
}

/** An empty link laid over the whole row or podium place, so the whole block is the key (and still a real link for keyboards and screen readers). */
function Cover({ row, you }: { row: LeaderboardRow; you: boolean }) {
  return <a className="lb-link" href={profileHref(row, you)} aria-label={`Profilul lui ${row.displayName}`} />;
}

function Avatar({ row, className }: { row: LeaderboardRow; className: string }) {
  return (
    <span className={className} aria-hidden="true">
      <img
        src={row.avatarUrl || 'assets/images/avatar-owl.svg'}
        alt=""
        referrerPolicy="no-referrer"
        onError={(e) => {
          const img = e.currentTarget;
          if (!img.src.endsWith('avatar-owl.svg')) img.src = 'assets/images/avatar-owl.svg';
        }}
      />
    </span>
  );
}

/** Streak pill: flame + days in a row. Hidden when the database does not return the daily streak yet. */
function Streak({ row }: { row: LeaderboardRow }) {
  if (row.streak === null) return null;
  return (
    <span className={`lb-streak${row.streak > 0 ? ' is-on' : ''}`} title={`Serie de ${row.streak} zile`}>
      <img src={`${IMG}streak-mini.svg`} alt="" />
      {row.streak}
    </span>
  );
}

function Xp({ row }: { row: LeaderboardRow }) {
  return (
    <span className="lb-xp">
      <img src={`${IMG}xp-mini.svg`} alt="" />
      {fmtXp(row.totalXp)}
      <small>XP</small>
    </span>
  );
}

function Crown() {
  return (
    <svg className="lb-crown" viewBox="0 0 40 28" aria-hidden="true">
      <path d="M4 22 L2 6 L12 13 L20 2 L28 13 L38 6 L36 22 Z" fill="#F5B921" stroke="#B37A06" strokeWidth="2" strokeLinejoin="round" />
      <rect x="4" y="22" width="32" height="5" rx="2" fill="#E29A0C" stroke="#B37A06" strokeWidth="2" />
      <circle cx="20" cy="15" r="2.4" fill="#fff" opacity=".85" />
    </svg>
  );
}

/** Top three on a podium: 2nd, 1st, 3rd, each with photo, name, streak and XP. */
export function Podium({ rows, currentUserId, big = false }: { rows: LeaderboardRow[]; currentUserId: string | null; big?: boolean; mode?: LbMode }) {
  const by = (rank: number) => rows.find((r) => r.rank === rank) ?? rows[rank - 1];
  const order = [by(2), by(1), by(3)].filter(Boolean) as LeaderboardRow[];
  if (order.length === 0) return null;
  return (
    <ol className={`lb-podium${big ? ' lb-podium--big' : ''}`}>
      {order.map((row) => {
        const place = row.rank <= 3 ? row.rank : order.indexOf(row) + 1;
        const you = row.userId === currentUserId;
        return (
          <li key={row.userId} className={`lb-pod lb-pod--${place}${you ? ' is-you' : ''}`} style={{ gridColumn: place === 2 ? 1 : place === 1 ? 2 : 3 }}>
            <Cover row={row} you={you} />
            {place === 1 && <Crown />}
            <span className="lb-pod__who">
              <Avatar row={row} className="lb-pod__avatar" />
              <b className="lb-pod__name" title={row.displayName}>{row.displayName}</b>
            </span>
            <span className="lb-pod__nums">
              <Streak row={row} />
              <Xp row={row} />
            </span>
            <span className="lb-pod__step" aria-label={`Locul ${row.rank}`}>
              <span className="lb-pod__medal">{row.rank}</span>
            </span>
          </li>
        );
      })}
    </ol>
  );
}

/** One ranked row: place, photo, name and level (or Profesor), streak, total XP. */
export function LbRow({ row, you, mode = 'xp' }: { row: LeaderboardRow; you: boolean; mode?: LbMode }) {
  return (
    <li className={`lb-row${you ? ' is-you' : ''}`} data-lb-you={you ? '1' : undefined}>
      <Cover row={row} you={you} />
      <span className="lb-row__rank">{row.rank}</span>
      <Avatar row={row} className="lb-row__avatar" />
      <span className="lb-row__main">
        <b className="lb-row__name" title={row.displayName}>
          <span className="lb-t">{row.displayName}</span>
        </b>
        <small className="lb-row__lvl">{mode === 'streak' ? 'Profesor' : `Nivel ${row.level}`}</small>
      </span>
      <Streak row={row} />
      <Xp row={row} />
    </li>
  );
}

/** Three dots between the visible places and your own row, when places are skipped. */
export function LbGap() {
  return (
    <li className="lb-gap" aria-hidden="true">
      <i /><i /><i />
    </li>
  );
}
