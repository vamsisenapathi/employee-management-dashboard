import React from 'react';
import '../styles/searchFilter.css';

const SearchAndFilter = ({ searchTerm, onSearchChange, filters, onFilterChange }) => {
  return (
    <div className="search-filter-container">
      <div className="search-box">
        <input
          type="text"
          placeholder="Search by employee name..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="filters">
        <div className="filter-group">
          <label htmlFor="gender-filter">Gender:</label>
          <select
            id="gender-filter"
            value={filters.gender || ''}
            onChange={(e) =>
              onFilterChange('gender', e.target.value || null)
            }
            className="filter-select"
          >
            <option value="">All</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="status-filter">Status:</label>
          <select
            id="status-filter"
            value={filters.status === null ? '' : filters.status}
            onChange={(e) => {
              if (e.target.value === '') {
                onFilterChange('status', null);
              } else {
                onFilterChange('status', e.target.value === 'true');
              }
            }}
            className="filter-select"
          >
            <option value="">All</option>
            <option value="true">Active</option>
            <option value="false">Inactive</option>
          </select>
        </div>

        <button
          className="btn btn-clear"
          onClick={() => {
            onSearchChange('');
            onFilterChange('gender', null);
            onFilterChange('status', null);
          }}
        >
          Clear Filters
        </button>
      </div>
    </div>
  );
};

export default SearchAndFilter;
