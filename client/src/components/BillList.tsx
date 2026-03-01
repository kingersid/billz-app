import React from 'react';

interface Bill {
  id: number;
  customerName: string;
  phoneNumber: string;
  articlePurchased: string;
  numberOfPieces: number;
  pricePerPiece: number;
  totalAmount: number;
  grandTotal: number;
  createdAt: string;
}

interface BillListProps {
  bills: Bill[];
}

const BillList: React.FC<BillListProps> = ({ bills }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md overflow-x-auto">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">All Bills</h2>
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Article</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Qty</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price/pc</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Grand Total</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {bills.map((bill) => (
            <tr key={bill.id}>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {new Date(bill.createdAt).toLocaleDateString()}
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm font-medium text-gray-900">{bill.customerName}</div>
                <div className="text-sm text-gray-500">{bill.phoneNumber}</div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{bill.articlePurchased}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{bill.numberOfPieces}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">₹{bill.pricePerPiece.toFixed(2)}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">₹{bill.totalAmount.toFixed(2)}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900">₹{bill.grandTotal.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default BillList;
