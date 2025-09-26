import React, { useMemo, useState, useEffect } from 'react';
import DashboardTemplate from '../templates/DashboardTemplate';
import SearchBar from '../molecules/SearchBar';
import SortControls from '../molecules/SortControls';
import PaginationControls from '../molecules/PaginationControls';
import CoinsTable from '../organisms/CoinsTable';
import Highlights from '../organisms/Highlights';
import CoinDetailModal from '../organisms/CoinDetailModal';
import Loader from '../atoms/Loader';
import SkeletonRow from '../atoms/SkeletonRow';
import useDebouncedValue from '../../hooks/useDebouncedValue';
import usePaginatedFetch from '../../hooks/usePaginatedFetch';
import { fetchCoinsMarkets, fetchTrending } from '../../api/coingecko';
import '../../styles/pages.css';

const DashboardPage = () => {
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebouncedValue(query, 500);
  const [sortBy, setSortBy] = useState('market_cap_desc');
  const [selected, setSelected] = useState(null);

  // Use paginated fetch for markets
  const { data: coins, loading, error, pageIndex, setPageIndex, perPage, setPerPage, reload } = usePaginatedFetch(fetchCoinsMarkets, {
    page: 1,
    per_page: 20,
    deps: [debouncedQuery]
  });

  // Apply client-side filtering (query) and sorting (sortBy)
  const processed = useMemo(() => {
    if (!coins) return [];
    let list = [...coins];
    if (debouncedQuery) {
      const q = debouncedQuery.toLowerCase();
      list = list.filter((c) => c.name.toLowerCase().includes(q) || c.symbol.toLowerCase().includes(q));
    }

    switch (sortBy) {
      case 'price_desc':
        list.sort((a, b) => b.current_price - a.current_price);
        break;
      case 'price_asc':
        list.sort((a, b) => a.current_price - b.current_price);
        break;
      case 'change_desc':
        list.sort((a, b) => (b.price_change_percentage_24h || 0) - (a.price_change_percentage_24h || 0));
        break;
      case 'change_asc':
        list.sort((a, b) => (a.price_change_percentage_24h || 0) - (b.price_change_percentage_24h || 0));
        break;
      case 'volume_desc':
        list.sort((a, b) => (b.total_volume || 0) - (a.total_volume || 0));
        break;
      case 'market_cap_desc':
      default:
        list.sort((a, b) => (b.market_cap || 0) - (a.market_cap || 0));
    }

    return list;
  }, [coins, debouncedQuery, sortBy]);

  // Compute highlights
  const topGainers = useMemo(() => processed.slice().sort((a, b) => (b.price_change_percentage_24h || 0) - (a.price_change_percentage_24h || 0)).slice(0, 6), [processed]);
  const topLosers = useMemo(() => processed.slice().sort((a, b) => (a.price_change_percentage_24h || 0) - (b.price_change_percentage_24h || 0)).slice(0, 6), [processed]);
  const topVolume = useMemo(() => processed.slice().sort((a, b) => (b.total_volume || 0) - (a.total_volume || 0)).slice(0, 6), [processed]);

  // Trending — separate fetch
  const [trending, setTrending] = useState([]);
  const [trendingError, setTrendingError] = useState(null);
  const [trendingLoadingState, setTrendingLoadingState] = useState(true);

  useEffect(() => {
    setTrendingLoadingState(true);
    fetchTrending()
      .then((d) => setTrending(d?.coins || []))
      .catch((e) => setTrendingError(e.message))
      .finally(() => setTrendingLoadingState(false));
  }, []);

  return (
    <DashboardTemplate
      header={<div className="header-left"><h1>Crypto Dashboard</h1></div>}
      left={(
        <>
          <div className="controls-row">
            <SearchBar value={query} onChange={setQuery} />
            <SortControls sortBy={sortBy} setSortBy={setSortBy} />
          </div>

          <div className="table-area">
            {loading ? (
              <table className="coins-table">
                <thead>
                  <tr>
                    <th>#</th><th>Name</th><th>Price</th><th>24h</th><th>Market Cap</th><th>24h Volume</th>
                  </tr>
                </thead>
                <tbody>
                  {Array.from({length: perPage}).map((_,i) => <SkeletonRow key={i} />)}
                </tbody>
              </table>
            ) : error ? (
              <div className="error-area">
                <div>Failed to load coins. {error}</div>
                <button onClick={() => reload()}>Retry</button>
              </div>
            ) : (
              <>
                <CoinsTable coins={processed} onRowClick={(c) => setSelected(c)} />
                <PaginationControls page={pageIndex} setPage={setPageIndex} perPage={perPage} setPerPage={setPerPage} />
              </>
            )}
          </div>
        </>
      )}
      right={(
        <div>
          {trendingLoadingState ? <Loader /> : trendingError ? <div className="error">Trending failed</div> : <Highlights topGainers={topGainers} topLosers={topLosers} topVolume={topVolume} trending={trending} />}
        </div>
      )}
    />
  );
};

export default DashboardPage;
