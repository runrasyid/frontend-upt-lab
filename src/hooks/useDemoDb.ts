import { useCallback, useSyncExternalStore } from 'react';
import {
  getDemoDb,
  hasCustomDemoDb,
  resetDemoDb,
  saveDemoDb,
  subscribeDemoDb,
  type DemoDb,
} from '../data/demo.js';

export function useDemoDb() {
  const db = useSyncExternalStore(subscribeDemoDb, getDemoDb, getDemoDb);

  const updateDb = useCallback((updater: DemoDb | ((prev: DemoDb) => DemoDb)) => {
    const current = getDemoDb();
    const next = typeof updater === 'function' ? updater(current) : updater;
    return saveDemoDb(next);
  }, []);

  const resetDb = useCallback(() => {
    return resetDemoDb();
  }, []);

  return {
    db,
    updateDb,
    resetDb,
    isCustomized: hasCustomDemoDb(),
  };
}
