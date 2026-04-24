import React from "react";
import { ChevronLeft, ChevronRight, Edit, Trash2 } from "lucide-react";

function UserTable({
  users = [],
  onEdit,
  onDelete,
  currentPage = 1,
  totalPages = 1,
  onPagechange,
}) {
  return (
    <div className="bg-gray-900 rounded-lg overflow-hidden border border-gray-800">

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-800 border-b border-gray-700">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">
                Name
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">
                Email
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">
                Phone
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">
                Status
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">
                Created
              </th>
              <th className="px-6 py-4 text-center text-sm font-semibold text-gray-300">
                Action
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-800">


            {/* USERS */}
            {users.length > 0 &&
              users.map((u, index) => (
                <tr
                  key={u?._id || index}
                  className="hover:bg-gray-800 transition-colors"
                >
                  <td className="px-6 py-4 text-sm text-white font-medium">
                    {u?.name}
                  </td>

                  <td className="px-6 py-4 text-sm text-white font-medium">
                    {u?.email}
                  </td>

                  <td className="px-6 py-4 text-sm text-white font-medium">
                    {u?.phone}
                  </td>

                  <td className="px-6 py-4 text-sm">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        u?.status === "Active"
                          ? "bg-green-500 text-gray-900"
                          : "bg-red-500 text-white"
                      }`}
                    >
                      {u?.status}
                    </span>
                  </td>

                  <td className="px-6 py-4 text-sm text-gray-400">
                    {u?.createdAt
                      ? new Date(u.createdAt).toLocaleDateString()
                      : "N/A"}
                  </td>


                  {/* ACTION */}
                  <td className="px-6 py-4 text-center">
                    <div className="flex justify-center gap-2">
                      <button
                        className="flex items-center gap-1 px-3 py-1.5 text-sm bg-green-500 text-gray-900 rounded-lg hover:bg-green-400 transition-all font-semibold"
                        onClick={() => onEdit(u)}
                      >
                        <Edit size={16} /> Edit
                      </button>

                      <button
                        className="flex items-center gap-1 px-3 py-1.5 text-sm bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all font-semibold"
                        onClick={() => onDelete(u?._id)}
                      >
                        <Trash2 size={16} /> Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}


            {/* EMPTY STATE */}
            {users.length === 0 && (
              <tr>
                <td colSpan={6} className="text-center py-12 text-gray-400">
                  No users found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>


      {/* PAGINATION */}
      {users.length > 0 && totalPages > 0 && (
        <div className="px-6 py-4 border-t border-gray-800 flex justify-between items-center bg-gray-800">
          <div className="text-sm text-gray-400">
            Page {currentPage} of {totalPages}
          </div>

          <div className="flex gap-2">
          
            {/* Prev */}
            <button
              onClick={() => onPagechange(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="flex items-center gap-1 px-3 py-2 bg-gray-700 border border-gray-600 text-gray-300 rounded-lg hover:bg-gray-600 disabled:opacity-50"
            >
              <ChevronLeft size={16} /> Prev
            </button>


            {/* Page Numbers */}
            {[...Array(totalPages || 0)].map((_, i) => {
              const p = i + 1;

              if (
                p === 1 ||
                p === totalPages ||
                (p >= currentPage - 1 && p <= currentPage + 1)
              ) {
                return (
                  <button
                    key={p}
                    className={`px-3 py-2 rounded-lg ${
                      currentPage === p
                        ? "bg-green-500 text-gray-900 font-semibold"
                        : "bg-gray-700 border border-gray-600 text-gray-300 hover:bg-gray-600"
                    }`}
                    onClick={() => onPagechange(p)}
                  >
                    {p}
                  </button>
                );
              } else if (p === currentPage - 2 || p === currentPage + 2) {
                return (
                  <span key={p} className="px-2 py-1 text-gray-500">
                    ....
                  </span>
                );
              }

              return null;
            })}
            

            {/* Next */}
            <button
              onClick={() =>
                onPagechange(Math.min(totalPages, currentPage + 1))
              }
              disabled={currentPage === totalPages}
              className="flex items-center gap-1 px-3 py-2 bg-gray-700 border border-gray-600 text-gray-300 rounded-lg hover:bg-gray-600 disabled:opacity-50"
            >
              Next <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default UserTable;
