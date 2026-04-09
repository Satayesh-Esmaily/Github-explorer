function RepoCard({ repo }) {
  const updatedDate = new Date(repo.updated_at).toLocaleDateString();

  return (
    <article className="repo-card">
      <div className="repo-top">
        <h3>{repo.name}</h3>
        <span className="badge">{repo.visibility || "public"}</span>
      </div>

      <p>{repo.description || "No description available."}</p>

      <div className="repo-meta">
        <span>Language: {repo.language || "N/A"}</span>
        <span>Stars: {repo.stargazers_count}</span>
        <span>Forks: {repo.forks_count}</span>
        <span>Updated: {updatedDate}</span>
      </div>

      <a href={repo.html_url} target="_blank" rel="noreferrer">
        View Repository
      </a>
    </article>
  );
}

export default RepoCard;
