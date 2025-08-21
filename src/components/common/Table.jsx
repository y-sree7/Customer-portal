import React from 'react';

const Table = ({ columns, data }) => (
  <table className="min-w-full divide-y divide-gray-200">
    <thead className="bg-gray-100">
      <tr>
        {columns.map((col) => (
          <th
            key={col.key}
            className="px-6 py-3 text-left text-s font-medium text-gray-500 "
          >
            {col.label}
          </th>
        ))}
      </tr>
    </thead>
    <tbody className="bg-white divide-y divide-gray-200">
      {data.map((row, idx) => (
        <tr key={idx}>
          {columns.map((col) => (
            <td key={col.key} className="px-6 py-4 whitespace-nowrap text-gray-700">
              {row[col.key] || row[col.label] || ''}
            </td>
          ))}
        </tr>
      ))}
    </tbody>
  </table>
);

export default Table;