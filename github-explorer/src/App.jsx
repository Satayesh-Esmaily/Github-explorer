import { useState } from 'react'

import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { fetchRepos } from './api/githubApi';
import SearchBar from './components/SearchBar';
import { useMemo } from 'react';
import RepoList from './components/RepoList';
import Pagination from './components/Pagination';

function App() {
  const [userName, setUsername] = useState("facebook")
  const [page,setPage] = useState(1);
  const [repoSearch,setRepoSearch] = useState("");
 
  const {data, isLoading, isError, error, isFetching} = useQuery({
    queryKey: ["repos", userName, page],
    queryFn: ()=> fetchRepos(userName,page),
    enabled: !!userName,
    staleTime: 1000*60
  })
  console.log(data)
  const handleSearch = (newUsername) =>{
    setUsername(newUsername);
    setPage(1);
    setRepoSearch("");
  }
  const repos = data?.repos ?? [];
  const hasNextPage = data?.hasNextPage ?? false;

  const filteredRepos = useMemo(() => {
  const search = repoSearch.toLowerCase();

    return repos.filter((repo) =>
      repo.name.toLowerCase().includes(search)
    );
  }, [repos, repoSearch]);
 return (
    <div className="app-shell">
      <div className="container">
        <header className="hero">
          <p className="eyebrow">Week 9 • Day 3 Lab</p>
          <h1>GitHub Repo Explorer</h1>
          <p>
            Explore public GitHub repositories with React Query, caching,
            pagination, loading states, and client-side filtering.
          </p>
        </header>

        <SearchBar onSearch={handleSearch}/>

        
        <section className="toolbar">
          <div>
            <h2>Showing repositories for: {userName}</h2>
            <p>
              {isFetching
                ? "Refreshing data..."
                : "Data cached with React Query."}
            </p>
          </div>

          <input
            type="text"
            placeholder="Filter current page by repo name"
            value={repoSearch}
            onChange={(event) => setRepoSearch(event.target.value)}
          />
        </section>

        {isLoading && <p className="status">Loading repositories...</p>}

        {isError && (
          <p className="status error">
            Error: {error?.response?.data?.message || error.message}
          </p>
        )}

        {!isLoading && !isError && <RepoList repos={filteredRepos} />}

        <Pagination
          page={page}
          setPage={setPage}
          hasNextPage={hasNextPage}
        />
        </div>
    </div>
);
}


export default App
