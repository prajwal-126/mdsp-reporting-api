import { useState } from "react";

export default function AddApiModal({ onClose, onAdd }) {
  const [form, setForm] = useState({
    name: "",
    category: "",
    method: "GET",
    path: "",
    description: "",
  });

  const updateField = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.category || !form.path) {
      return;
    }

    onAdd({
      ...form,
      id: Date.now(),
      requestBody: null,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">

      <div className="w-full max-w-lg rounded-xl bg-white shadow-xl">

        <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">

          <h2 className="text-lg font-semibold">
            Add API Endpoint
          </h2>

          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-700"
          >
            ✕
          </button>

        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-6">

          <div>
            <label className="mb-1 block text-sm font-medium">
              API Name
            </label>

            <input
              value={form.name}
              onChange={(e) => updateField("name", e.target.value)}
              placeholder="Get Users"
              className="w-full rounded-lg border border-gray-300 px-3 py-2"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">
              Category
            </label>

            <input
              value={form.category}
              onChange={(e) => updateField("category", e.target.value)}
              placeholder="Users"
              className="w-full rounded-lg border border-gray-300 px-3 py-2"
            />
          </div>

          <div className="grid grid-cols-3 gap-3">

            <div>
              <label className="mb-1 block text-sm font-medium">
                Method
              </label>

              <select
                value={form.method}
                onChange={(e) => updateField("method", e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2"
              >
                <option>GET</option>
                <option>POST</option>
                <option>PUT</option>
                <option>PATCH</option>
                <option>DELETE</option>
              </select>
            </div>

            <div className="col-span-2">
              <label className="mb-1 block text-sm font-medium">
                Endpoint
              </label>

              <input
                value={form.path}
                onChange={(e) => updateField("path", e.target.value)}
                placeholder="/api/users"
                className="w-full rounded-lg border border-gray-300 px-3 py-2"
              />
            </div>

          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">
              Description
            </label>

            <textarea
              value={form.description}
              onChange={(e) =>
                updateField("description", e.target.value)
              }
              placeholder="Describe this endpoint..."
              rows={3}
              className="w-full rounded-lg border border-gray-300 px-3 py-2"
            />
          </div>

          <div className="flex justify-end gap-3 pt-3">

            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-gray-300 px-4 py-2 text-sm"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700"
            >
              Add API
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}