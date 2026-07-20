<div className="mt-10 flex items-center justify-center gap-4">
  <button
    onClick={() =>
      setCurrentPage((prev) => Math.max(prev - 1, 1))
    }
    disabled={currentPage === 1}
    className="rounded-lg bg-gray-200 px-4 py-2 disabled:opacity-50"
  >
    Previous
  </button>

  <span className="font-semibold">
    Page {currentPage} of {totalPages || 1}
  </span>

  <button
    onClick={() =>
      setCurrentPage((prev) =>
        Math.min(prev + 1, totalPages)
      )
    }
    disabled={currentPage === totalPages || totalPages === 0}
    className="rounded-lg bg-blue-600 px-4 py-2 text-white disabled:opacity-50"
  >
    Next
  </button>
</div>