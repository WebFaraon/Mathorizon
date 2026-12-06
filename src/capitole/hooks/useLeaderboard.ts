import { useEffect, useState } from 'react';

export interface LeaderboardRow {
  userId: string;
  displayName: string;
  /** Same URL js/auth.js's _avatarUrl() resolves (custom upload or the
      OAuth provider's photo) — null for most accounts, see LeaderboardCard
      for the initials fallback. */
  avatarUrl: string | null;
  totalXp: number;
  bestStreak: number;
  /** Daily streak (days in a row), from the 20261119 migration; null when the database does not return it yet. */
  streak: number | null;
  rank: number;
  /** Level for totalXp, from BM.Training.levelFromXp (the growing curve in js/training-stats.js), so the board and the profile agree. */
  level: number;
}

export interface LeaderboardState {
  rows: LeaderboardRow[];
  /** False until the RPC call has settled (success or failure). */
  ready: boolean;
  /** True when the database call itself failed (not when the board is simply empty). */
  failed?: boolean;
}

/** Every elev account (see supabase/migrations/..._xp_leaderboard_all_students.sql),
    not just a top-10 cut — comfortably above the current student count,
    kept finite as a sane ceiling rather than truly unbounded. */
const LIMIT = 500;

/** Row shape returned by the get_xp_leaderboard() RPC (snake_case, as Postgres returns it). */
interface LeaderboardRpcRow {
  user_id: string;
  display_name: string;
  /** Set by the student's onboarding wizard; shown as @nickname in the board. Absent until the nickname migration is run. */
  nickname?: string | null;
  avatar_url: string | null;
  total_xp: number;
  best_streak: number;
  /** Daily streak, present after migration 20261119100000. */
  streak?: number | null;
  rank: number;
}

interface TeacherRpcRow {
  user_id: string;
  display_name: string;
  nickname?: string | null;
  avatar_url: string | null;
  streak: number | null;
  rank: number;
}

/**
 * The teachers' board (get_teacher_leaderboard, migration 20261206100000): active
 * teachers ranked by the daily streak, since teachers earn no XP. Read once when
 * the modal that shows it opens (`enabled`), not on every page.
 */
export function useTeacherLeaderboard(enabled: boolean): LeaderboardState {
  const [state, setState] = useState<LeaderboardState>({ rows: [], ready: false });

  useEffect(() => {
    if (!enabled) return;
    let cancelled = false;
    const run = async () => {
      const auth = window.BMAuth;
      const sb = auth?.supabase;
      if (!auth?.user || !sb) {
        if (!cancelled) setState({ rows: [], ready: true });
        return;
      }
      try {
        const { data, error } = await sb.rpc('get_teacher_leaderboard', { p_limit: 200 });
        if (error) throw error;
        const rows: LeaderboardRow[] = ((data ?? []) as TeacherRpcRow[]).map((row) => ({
          userId: row.user_id,
          displayName: row.nickname ? '@' + row.nickname : row.display_name,
          avatarUrl: row.avatar_url,
          totalXp: 0,
          bestStreak: 0,
          streak: typeof row.streak === 'number' ? row.streak : 0,
          rank: row.rank,
          level: 0
        }));
        if (!cancelled) setState({ rows, ready: true });
      } catch (e) {
        console.error('[leaderboard] get_teacher_leaderboard failed:', (e as { message?: string })?.message || e);
        if (!cancelled) setState({ rows: [], ready: true, failed: true });
      }
    };
    void run();
    return () => { cancelled = true; };
  }, [enabled]);

  return state;
}

/**
 * Top students by lifetime XP — real numbers from training_stats, via the
 * get_xp_leaderboard security-definer function (training_stats itself has
 * owner-only RLS, so no client query can rank across users directly; see
 * supabase/migrations/20260919090100_xp_leaderboard.sql for why this has
 * to be a database-side function rather than a Supabase table read).
 *
 * All-time, not a weekly league — training_stats.total_xp has no
 * week-bucketed counterpart to rank by instead.
 */
export function useLeaderboard(): LeaderboardState {
  const [state, setState] = useState<LeaderboardState>({ rows: [], ready: false });

  useEffect(() => {
    let cancelled = false;

    const run = async () => {
      const auth = window.BMAuth;
      const sb = auth?.supabase;
      // get_xp_leaderboard is granted to `authenticated` only (see the
      // migration) — checking for a real signed-in user, not just the
      // client object existing, skips a request we already know the
      // server will 401 rather than firing it and catching the failure.
      // Same empty-state fallback as the catch below, not a bare return:
      // auth hasn't resolved yet on first mount even for a real user (the
      // later bmauth:synced re-run of this same effect replaces it once it
      // has) — resolving `ready` now avoids an indefinite skeleton for
      // whichever case never gets that re-run at all.
      if (!auth?.user || !sb) {
        if (!cancelled) setState({ rows: [], ready: true });
        return;
      }

      try {
        const { data, error } = await sb.rpc('get_xp_leaderboard', { p_limit: LIMIT });
        if (error) { console.error('[leaderboard] get_xp_leaderboard failed:', error.message || error); throw error; }
        const levelOf = (xp: number): number => window.BM?.Training?.levelFromXp?.(xp) ?? Math.floor(xp / 100) + 1;
        const rpcRows = (data ?? []) as LeaderboardRpcRow[];
        const rows: LeaderboardRow[] = rpcRows.map((row) => ({
          userId: row.user_id,
          displayName: row.nickname ? '@' + row.nickname : row.display_name,
          avatarUrl: row.avatar_url,
          totalXp: row.total_xp,
          bestStreak: row.best_streak,
          streak: typeof row.streak === 'number' ? row.streak : null,
          rank: row.rank,
          level: levelOf(row.total_xp)
        }));
        (window as unknown as Record<string, unknown>).__bmLbFailed = false;
        if (!cancelled) setState({ rows, ready: true });
      } catch {
        // Offline / RPC failed: the card says it could not load (see LeaderboardCard), not "be the first".
        (window as unknown as Record<string, unknown>).__bmLbFailed = true;   // read by LeaderboardCard
        if (!cancelled) setState({ rows: [], ready: true, failed: true });
      }
    };

    void run();
    // A sign-in after this page already mounted (rare on a protected
    // route, but bmauth:synced is cheap to re-run on) is the one moment
    // the client goes from no-session to authenticated.
    document.addEventListener('bmauth:synced', run);
    return () => {
      cancelled = true;
      document.removeEventListener('bmauth:synced', run);
    };
  }, []);

  return state;
}
