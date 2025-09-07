import React, { useState, useMemo } from 'react';
import "./table.css";

// Hey, this is the main component for our awesome sortable table!
const FunctionalTable = () => {
  // Let's get some sample data in here to work with.
  const [data, setData] = useState([
    { id: 1, product: "Laptop", category: "Electronics", price: 1200, unitsSold: 150 },
    { id: 2, product: "Coffee Mug", category: "Home Goods", price: 15, unitsSold: 750 },
    { id: 3, product: "Notebook", category: "Office Supplies", price: 5, unitsSold: 1200 },
    { id: 4, product: "Headphones", category: "Electronics", price: 99, unitsSold: 300 },
    { id: 5, product: "Desk Lamp", category: "Home Goods", price: 45, unitsSold: 220 },
    { id: 6, product: "Keyboard", category: "Electronics", price: 75, unitsSold: 450 },
    { id: 7, product: "Mousepad", category: "Office Supplies", price: 10, unitsSold: 900 },
    { id: 8, product: "Candle", category: "Home Goods", price: 25, unitsSold: 550 },
  ]);

  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'ascending' });
  const [loading, setLoading] = useState(false);

  // Okay, now let's sort the data! We'll use useMemo to keep it fast.
  const sortedData = useMemo(() => {
    let sortableItems = [...data];
    if (sortConfig.key !== null) {
      sortableItems.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? 1 : -1;
        }
        return 0;
      });
    }
    return sortableItems;
  }, [data, sortConfig]);

  const requestSort = (key) => {
    setLoading(true);
    setTimeout(() => {
      let direction = 'ascending';
      if (sortConfig.key === key && sortConfig.direction === 'ascending') {
        direction = 'descending';
      }
      setSortConfig({ key, direction });
      setLoading(false);
    }, 300);
  };

  const getSortIcon = (key) => {
    if (sortConfig.key === key) {
      return sortConfig.direction === 'ascending' ? '▲' : '▼';
    }
    return '';
  };

  return (
    <div className="table-container">
      <div className="table-wrapper">
       
        <div className="table-overflow-wrapper">
          <table className="functional-table">
            <thead className="bg-gray-50">
              <tr>
                <th
                  onClick={() => requestSort('product')}
                  className="px-4 py-3 font-medium text-gray-900 text-left cursor-pointer transition duration-300 ease-in-out hover:bg-gray-100 rounded-tl-lg"
                >
                  Product {getSortIcon('product')}
                </th>
                <th
                  onClick={() => requestSort('category')}
                  className="px-4 py-3 font-medium text-gray-900 text-left cursor-pointer transition duration-300 ease-in-out hover:bg-gray-100"
                >
                  Category {getSortIcon('category')}
                </th>
                <th
                  onClick={() => requestSort('price')}
                  className="px-4 py-3 font-medium text-gray-900 text-left cursor-pointer transition duration-300 ease-in-out hover:bg-gray-100"
                >
                  Price {getSortIcon('price')}
                </th>
                <th
                  onClick={() => requestSort('unitsSold')}
                  className="px-4 py-3 font-medium text-gray-900 text-left cursor-pointer transition duration-300 ease-in-out hover:bg-gray-100 rounded-tr-lg"
                >
                  Units Sold {getSortIcon('unitsSold')}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {loading ? (
                <tr>
                  <td colSpan="4" className="px-4 py-8 text-center">
                    <div className="flex justify-center items-center">
                      <svg className="animate-spin h-5 w-5 mr-3 text-blue-500" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      <span className="text-gray-500">Sorting...</span>
                    </div>
                  </td>
                </tr>
              ) : (
                sortedData.map((item) => (
                  <tr key={item.id} className="odd:bg-gray-50 even:bg-white hover:bg-gray-100 transition-colors">
                    <td className="whitespace-nowrap px-4 py-3 font-medium text-gray-900">{item.product}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-gray-700">{item.category}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-gray-700">${item.price}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-gray-700">{item.unitsSold}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
export { FunctionalTable };
export default FunctionalTable;