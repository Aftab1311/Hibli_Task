interface Props {
  pagination: {
    total: number;
    page: number;
    pageSize: number;
  };
}

export default function TablePagination({ pagination }: Props) {
  const { total, page, pageSize } = pagination;

  const totalPages = Math.ceil(total / pageSize);

  function goTo(p: number) {
    const params = new URLSearchParams(window.location.search);
    params.set("page", p.toString());
    window.history.replaceState({}, "", `?${params.toString()}`);
    window.dispatchEvent(new Event("popstate"));
  }

  // Generate page numbers to show (with ellipsis for many pages)
  const getPageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 5;
    
    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (page <= 3) {
        // Show first 4 pages and last page
        for (let i = 1; i <= 4; i++) pages.push(i);
        pages.push('...');
        pages.push(totalPages);
      } else if (page >= totalPages - 2) {
        // Show first page and last 4 pages
        pages.push(1);
        pages.push('...');
        for (let i = totalPages - 3; i <= totalPages; i++) pages.push(i);
      } else {
        // Show pages around current page
        pages.push(1);
        pages.push('...');
        for (let i = page - 1; i <= page + 1; i++) pages.push(i);
        pages.push('...');
        pages.push(totalPages);
      }
    }
    
    return pages;
  };

  return (
    <div className="tw:flex tw:items-center tw:justify-between tw:px-6 tw:py-4 tw:my-2 tw:border-t tw:rounded-2xl tw:border-gray-200 tw:bg-white">
      {/* Results Info */}
      <div className="tw:text-sm tw:text-gray-600">
        Showing <span className="tw:font-medium">{(page - 1) * pageSize + 1}</span> to{" "}
        <span className="tw:font-medium">{Math.min(page * pageSize, total)}</span> of{" "}
        <span className="tw:font-medium">{total}</span> results
      </div>

      {/* Pagination Controls */}
      <div className="tw:flex tw:items-center tw:gap-1">
        {/* Previous Button */}
        <button
          className={`tw:flex tw:items-center tw:justify-center tw:px-3 tw:py-2 tw:text-sm tw:font-medium tw:rounded-lg tw:border tw:transition-all tw:duration-200 ${
            page <= 1
              ? "tw:text-gray-400 tw:bg-gray-50 tw:border-gray-200 tw:cursor-not-allowed"
              : "tw:text-gray-700 tw:bg-white tw:border-gray-300 hover:tw:bg-gray-50 hover:tw:border-gray-400 hover:tw:shadow-sm"
          }`}
          disabled={page <= 1}
          onClick={() => goTo(page - 1)}
        >
          <svg className="tw:w-4 tw:h-4 tw:mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Previous
        </button>

        {/* Page Numbers */}
        <div className="tw:flex tw:items-center tw:gap-1 tw:mx-2">
          {getPageNumbers().map((pageNum, index) =>
            pageNum === '...' ? (
              <span key={`ellipsis-${index}`} className="tw:px-2 tw:py-1 tw:text-gray-400">
                ...
              </span>
            ) : (
              <button
                key={pageNum}
                className={`tw:flex tw:items-center tw:justify-center tw:w-10 tw:h-10 tw:text-sm tw:font-medium tw:rounded-lg tw:border tw:transition-all tw:duration-200 ${
                  page === pageNum
                    ? "tw:bg-blue-600 tw:text-white tw:border-blue-600 tw:shadow-sm"
                    : "tw:text-gray-700 tw:bg-white tw:border-gray-300 hover:tw:bg-gray-50 hover:tw:border-gray-400"
                }`}
                onClick={() => goTo(pageNum as number)}
              >
                {pageNum}
              </button>
            )
          )}
        </div>

        {/* Next Button */}
        <button
          className={`tw:flex tw:items-center tw:justify-center tw:px-3 tw:py-2 tw:text-sm tw:font-medium tw:rounded-lg tw:border tw:transition-all tw:duration-200 ${
            page >= totalPages
              ? "tw:text-gray-400 tw:bg-gray-50 tw:border-gray-200 tw:cursor-not-allowed"
              : "tw:text-gray-700 tw:bg-white tw:border-gray-300 hover:tw:bg-gray-50 hover:tw:border-gray-400 hover:tw:shadow-sm"
          }`}
          disabled={page >= totalPages}
          onClick={() => goTo(page + 1)}
        >
          Next
          <svg className="tw:w-4 tw:h-4 tw:ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
}