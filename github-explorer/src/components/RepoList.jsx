import RepoCard from "./RepoCard";

function RepoList({ repos }) {
  if (!repos.length) {
    return <p className="status">No repositories found for this page/filter.</p>;
  }

  return (
    <div className="repo-grid">
      {repos.map((repo) => (
        <RepoCard key={repo.id} repo={repo} />
      ))}
    </div>
  );
}

export default RepoList;
