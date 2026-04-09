function Pagination({ page, setPage, hasNextPage }) {
  return (
    <div className="pagination">
      <button
        onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
        disabled={page === 1}
        className={`page-btn ${page === 1 ? "disabled" : ""}`}
      >
        Prev
      </button>

      <span>Page {page}</span>

      <button
        onClick={() => setPage((prev) => prev + 1)}
        disabled={!hasNextPage}
        className={`page-btn ${!hasNextPage ? "disabled" : ""}`}
      >
        Next
      </button>
    </div>
  );
}
export default Pagination;