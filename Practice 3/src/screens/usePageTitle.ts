import { useEffect } from 'react';
export function usePageTitle(title: string) {
  useEffect(() => { document.title = `${title} — Филькина грамота`; }, [title]);
}
