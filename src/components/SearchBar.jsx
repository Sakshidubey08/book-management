function SearchBar({ search, setSearch }) {
  return (
    <div className="w-1/2">
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search by title or author..."
        className="w-full p-2 border rounded"
      />
    </div>
  );
}

export default SearchBar;