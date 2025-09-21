import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getBooks, addBook, updateBook, deleteBook } from "../api";
import BookFormModal from "../components/BookForm";
import ConfirmDialog from "../components/ConfirmDialog";
import Pagination from "../components/Pagination";
import LoadingSkeleton from "../components/LoadingSkeleton";
import { toast } from "react-toastify";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

export default function Dashboard() {
  const queryClient = useQueryClient();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [filterGenre, setFilterGenre] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [selectedBook, setSelectedBook] = useState(null);
  const [openModal, setOpenModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["books"],
    queryFn: getBooks,
  });

  const deleteMutation = useMutation({
    mutationFn: deleteBook,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["books"] });
      toast.success("Book deleted successfully");
    },
    onError: () => toast.error("Failed to delete book"),
  });

  const handleSave = async (values) => {
    try {
      if (selectedBook) {
        await updateBook(selectedBook.id, values);
      } else {
        await addBook(values);
      }
      setOpenModal(false);
      queryClient.invalidateQueries({ queryKey: ["books"] });
      toast.success("Book saved successfully");
    } catch (err) {
      toast.error("Failed to save book");
    }
  };

  const books = data || [];

  const filtered = books.filter((b) => {
    const matchesSearch =
      b.title?.toLowerCase().includes(search.toLowerCase()) ||
      b.author?.toLowerCase().includes(search.toLowerCase());
    const matchesGenre = filterGenre ? b.genre === filterGenre : true;
    const matchesStatus = filterStatus ? b.status === filterStatus : true;
    return matchesSearch && matchesGenre && matchesStatus;
  });

  const paginated = filtered.slice((page - 1) * 10, page * 10);

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar isSidebarOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen} />
      <div className="flex-1 flex flex-col">
        <Topbar setIsSidebarOpen={setIsSidebarOpen} />
        <div className="p-4 sm:p-6 flex-1 overflow-auto">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-6">
            <input
              type="text"
              placeholder="Search by title or author"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 rounded-lg px-4 py-2 w-full sm:w-64 shadow-sm"
            />
            <button
              onClick={() => {
                setSelectedBook(null);
                setOpenModal(true);
              }}
              className="bg-blue-600 hover:bg-blue-700 transition text-white font-semibold px-5 py-2 rounded-lg shadow-md sm:ml-auto"
            >
              + Add Book
            </button>
          </div>

          {isLoading ? (
            <div className="flex justify-center items-center h-64">
              <LoadingSkeleton />
            </div>
          ) : isError ? (
            <div className="flex justify-center items-center h-64">
              <p className="text-red-500 text-lg">Error loading books</p>
            </div>
          ) : (
            <>
              <div className="overflow-x-auto rounded-lg shadow-lg border border-gray-200">
                <table className="min-w-full divide-y divide-gray-200 hidden sm:table">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="px-4 sm:px-6 py-3 text-left text-gray-600 font-medium uppercase tracking-wider">
                        Title
                      </th>
                      <th className="px-4 sm:px-6 py-3 text-left text-gray-600 font-medium uppercase tracking-wider">
                        Author
                      </th>
                      <th className="px-4 sm:px-6 py-3 text-left text-gray-600 font-medium uppercase tracking-wider">
                        Genre
                      </th>
                      <th className="px-4 sm:px-6 py-3 text-left text-gray-600 font-medium uppercase tracking-wider">
                        Year
                      </th>
                      <th className="px-4 sm:px-6 py-3 text-left text-gray-600 font-medium uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-4 sm:px-6 py-3 text-center text-gray-600 font-medium uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {paginated.map((book) => (
                      <tr key={book._id} className="hover:bg-gray-50">
                        <td className="px-4 sm:px-6 py-4">{book.title}</td>
                        <td className="px-4 sm:px-6 py-4">{book.author}</td>
                        <td className="px-4 sm:px-6 py-4">{book.genre}</td>
                        <td className="px-4 sm:px-6 py-4">{book.year}</td>
                        <td className="px-4 sm:px-6 py-4">
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-semibold ${
                              book.status === "Available"
                                ? "bg-green-100 text-green-800"
                                : "bg-red-100 text-red-800"
                            }`}
                          >
                            {book.status}
                          </span>
                        </td>
                        <td className="px-4 sm:px-6 py-4 flex justify-center gap-2">
                          <button
                            className="px-3 py-1 text-sm bg-yellow-500 hover:bg-yellow-600 text-white rounded-lg transition"
                            onClick={() => {
                              setSelectedBook(book);
                              setOpenModal(true);
                            }}
                          >
                            Edit
                          </button>
                          <button
                            className="px-3 py-1 text-sm bg-red-600 hover:bg-red-700 text-white rounded-lg transition"
                            onClick={() => setDeleteId(book.id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                    {paginated.length === 0 && (
                      <tr>
                        <td
                          colSpan={6}
                          className="px-4 sm:px-6 py-6 text-center text-gray-400"
                        >
                          No books found
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>

                <div className="sm:hidden divide-y divide-gray-200">
                  {paginated.map((book) => (
                    <div key={book._id} className="p-4 bg-white hover:bg-gray-50">
                      <div className="flex flex-col gap-2">
                        <div className="flex justify-between items-start">
                          <h3 className="font-semibold text-gray-800">{book.title}</h3>
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-semibold ${
                              book.status === "Available"
                                ? "bg-green-100 text-green-800"
                                : "bg-red-100 text-red-800"
                            }`}
                          >
                            {book.status}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600">Author: {book.author}</p>
                        <p className="text-sm text-gray-600">Genre: {book.genre}</p>
                        <p className="text-sm text-gray-600">Year: {book.year}</p>
                        <div className="flex gap-2 mt-2">
                          <button
                            className="px-3 py-1 text-sm bg-yellow-500 hover:bg-yellow-600 text-white rounded-lg transition"
                            onClick={() => {
                              setSelectedBook(book);
                              setOpenModal(true);
                            }}
                          >
                            Edit
                          </button>
                          <button
                            className="px-3 py-1 text-sm bg-red-600 hover:bg-red-700 text-white rounded-lg transition"
                            onClick={() => setDeleteId(book.id)}
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                  {paginated.length === 0 && (
                    <div className="p-4 text-center text-gray-400">
                      No books found
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-6">
                <Pagination
                  currentPage={page}
                  totalItems={filtered.length}
                  itemsPerPage={10}
                  onPageChange={setPage}
                />
              </div>
            </>
          )}

          {openModal && (
            <BookFormModal
              open={openModal}
              onClose={() => setOpenModal(false)}
              onSave={handleSave}
              initial={selectedBook}
            />
          )}
          {deleteId && (
            <ConfirmDialog
              message="Are you sure you want to delete this book?"
              onCancel={() => setDeleteId(null)}
              onConfirm={() => {
                deleteMutation.mutate(deleteId);
                setDeleteId(null);
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
}