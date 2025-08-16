// src/components/SearchForm.tsx

import { useTodos } from "../hook/useTodos";

export default function SearchForm() {
  const { searchParams, setSearchParams, fetchTodosWithToast } = useTodos();

  return (
    <div className="flex gap-3 mb-6">
      <input
        type="text"
        placeholder="Search Title"
        value={searchParams.title}
        onChange={(e) =>
          setSearchParams({ ...searchParams, title: e.target.value })
        }
        className="flex-1 border border-gray-300 rounded px-3 py-2"
      />
      <input
        type="text"
        placeholder="Search Content"
        value={searchParams.content}
        onChange={(e) =>
          setSearchParams({ ...searchParams, content: e.target.value })
        }
        className="flex-1 border border-gray-300 rounded px-3 py-2"
      />
      <button
        onClick={fetchTodosWithToast}
        className="bg-blue-600 text-white px-5 rounded hover:bg-blue-700 transition"
      >
        Search
      </button>
    </div>
  );
}
