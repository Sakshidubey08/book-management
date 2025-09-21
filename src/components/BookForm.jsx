import React, { useEffect } from "react";
import { useForm } from "react-hook-form";

export default function BookFormModal({ open, onClose, onSave, initial }) {
  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    defaultValues: initial || { title: "", author: "", genre: "", year: "", status: "Available" },
  });

  useEffect(() => {
    reset(initial || { title: "", author: "", genre: "", year: "", status: "Available" });
  }, [initial, reset]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4 sm:p-0">
      <div className="bg-white w-full max-w-md sm:max-w-lg rounded shadow p-4 sm:p-6">
        <h3 className="text-lg font-medium mb-4">{initial ? "Edit Book" : "Add Book"}</h3>
        <form onSubmit={handleSubmit(onSave)} className="space-y-3">
          <div>
            <label className="block mb-1 text-sm sm:text-base">Title</label>
            <input
              {...register("title", { required: true })}
              className="border px-3 py-2 rounded w-full text-sm sm:text-base"
            />
            {errors.title && <span className="text-red-500 text-xs sm:text-sm">Title is required</span>}
          </div>
          <div>
            <label className="block mb-1 text-sm sm:text-base">Author</label>
            <input
              {...register("author", { required: true })}
              className="border px-3 py-2 rounded w-full text-sm sm:text-base"
            />
            {errors.author && <span className="text-red-500 text-xs sm:text-sm">Author is required</span>}
          </div>
          <div>
            <label className="block mb-1 text-sm sm:text-base">Genre</label>
            <input
              {...register("genre", { required: true })}
              className="border px-3 py-2 rounded w-full text-sm sm:text-base"
            />
            {errors.genre && <span className="text-red-500 text-xs sm:text-sm">Genre is required</span>}
          </div>
          <div>
            <label className="block mb-1 text-sm sm:text-base">Published Year</label>
            <input
              {...register("year", { required: true })}
              className="border px-3 py-2 rounded w-full text-sm sm:text-base"
            />
            {errors.year && <span className="text-red-500 text-xs sm:text-sm">Year is required</span>}
          </div>
          <div>
            <label className="block mb-1 text-sm sm:text-base">Status</label>
            <select
              {...register("status")}
              className="border px-3 py-2 rounded w-full text-sm sm:text-base"
            >
              <option value="Available">Available</option>
              <option value="Issued">Issued</option>
            </select>
          </div>
          <div className="flex justify-end gap-2 mt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-3 sm:px-4 py-2 bg-gray-300 rounded text-sm sm:text-base"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-3 sm:px-4 py-2 bg-blue-600 text-white rounded text-sm sm:text-base"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}