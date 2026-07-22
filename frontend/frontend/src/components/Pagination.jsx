import React from 'react'

export default function Pagination({ currentPage, totalPages, onPreviousPage, onNextPage }) {
  return (
    <div className="pagination">
      <button disabled={currentPage === 1} onClick={onPreviousPage}>
        Previous
      </button>
      <span>
        Page {currentPage} of {totalPages}
      </span>
      <button disabled={currentPage === totalPages} onClick={onNextPage}>
        Next
      </button>
    </div>
  )
}
