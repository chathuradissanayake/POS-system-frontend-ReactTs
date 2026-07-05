import { useMemo, useState } from "react";

interface Column<T> {
  header: string;
  accessor: keyof T | string;
  render?: (row: T) => React.ReactNode;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  loading?: boolean;
  itemsPerPage?: number;
}

const DataTable = <T extends object>({
  columns,
  data,
  loading = false,
  itemsPerPage = 5,
}: DataTableProps<T>) => {

const [currentPage, setCurrentPage] = useState(1);
const totalPages = Math.ceil(
    data.length / itemsPerPage
);

const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    return data.slice(start, end);
}, [currentPage, data, itemsPerPage]);

const handlePrevious = () => {
    if (currentPage > 1) {
        setCurrentPage((prev) => prev - 1);
    }
};

const handleNext = () => {
if (currentPage < totalPages) {
    setCurrentPage((prev) => prev + 1);
}
};

if (loading) {
return (
    <div className="bg-white rounded-xl shadow p-6">
    Loading...
    </div>
);
}

  return (
    <div className="bg-white rounded-xl shadow overflow-hidden">
      {/* TABLE */}
      <table className="w-full">
        <thead className="bg-black text-white">
          <tr>
            {columns.map((column) => (
              <th key={column.header} className="p-4 text-left" >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {paginatedData.length > 0 ? (
            paginatedData.map((row, rowIndex) => (
              <tr key={rowIndex} className="border-b hover:bg-gray-50 transition" >
                {columns.map((column) => (
                  <td
                    key={String(column.accessor)}
                    className="p-4"
                  >
                    {column.render
                      ? column.render(row)
                      : String(
                          row[
                            column.accessor as keyof T
                          ]
                        )}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan={columns.length}
                className="text-center p-6 text-gray-500"
              >
                No data found
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* PAGINATION */}
      <div className="flex items-center justify-between p-4 border-t">
        <button
          onClick={handlePrevious}
          disabled={currentPage === 1}
          className="px-4 py-2 border rounded-lg disabled:opacity-50"
        >
          Previous
        </button>

        <span className="text-sm font-medium">
          Page {currentPage} of {totalPages || 1}
        </span>

        <button
          onClick={handleNext}
          disabled={currentPage === totalPages}
          className="px-4 py-2 border rounded-lg disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default DataTable;