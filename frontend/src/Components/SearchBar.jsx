import React, { useState } from 'react';

const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(query); // send search term to parent
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center max-w-md mx-auto bg-white rounded-full shadow px-4 py-1"
    >
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search..."
        className="flex-grow px-3 py-2 text-gray-700 focus:outline-none"
      />
      <button
        type="submit"
        className="text-white bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded-full font-semibold"
      >
        Search
      </button>
    </form>
  );
};

export default SearchBar;
