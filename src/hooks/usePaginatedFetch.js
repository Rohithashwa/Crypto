import { useEffect, useState, useCallback } from 'react';

export default function usePaginatedFetch(fetchFn, { page = 1, per_page = 20, deps = [] } = {}) {
  const [data, setData] = useState([]);
  const [pageIndex, setPageIndex] = useState(page);
  const [perPage, setPerPage] = useState(per_page);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadPage = useCallback(async (p = pageIndex, reset = false, extraParams = {}) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetchFn({ page: p, per_page: perPage, ...extraParams });
      if (reset) setData(res || []);
      else setData(res || []);
    } catch (err) {
      setError(err?.message || 'Unknown error');
    } finally {
      setLoading(false);
    }
  }, [fetchFn, pageIndex, perPage]);

  useEffect(() => {
    loadPage(pageIndex, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pageIndex, perPage, ...deps]);

  return {
    data,
    loading,
    error,
    pageIndex,
    setPageIndex,
    perPage,
    setPerPage,
    reload: () => loadPage(pageIndex, true),
    loadPage,
  };
}
