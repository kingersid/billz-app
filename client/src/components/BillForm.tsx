import React, { useState } from 'react';
import axios from 'axios';

interface BillFormProps {
  onBillCreated: () => void;
}

const BillForm: React.FC<BillFormProps> = ({ onBillCreated }) => {
  const [formData, setFormData] = useState({
    customerName: '',
    phoneNumber: '',
    articlePurchased: '',
    numberOfPieces: '',
    pricePerPiece: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:3001/api/bills', formData);
      setFormData({
        customerName: '',
        phoneNumber: '',
        articlePurchased: '',
        numberOfPieces: '',
        pricePerPiece: '',
      });
      onBillCreated();
    } catch (error) {
      console.error('Error creating bill:', error);
      alert('Failed to create bill');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md mb-8">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Create New Bill</h2>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Customer Name</label>
          <input
            type="text"
            name="customerName"
            value={formData.customerName}
            onChange={handleChange}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Phone Number</label>
          <input
            type="text"
            name="phoneNumber"
            value={formData.phoneNumber}
            onChange={handleChange}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Article Purchased</label>
          <input
            type="text"
            name="articlePurchased"
            value={formData.articlePurchased}
            onChange={handleChange}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
            required
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">No. of Pieces</label>
            <input
              type="number"
              name="numberOfPieces"
              value={formData.numberOfPieces}
              onChange={handleChange}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Price per Piece</label>
            <input
              type="number"
              step="0.01"
              name="pricePerPiece"
              value={formData.pricePerPiece}
              onChange={handleChange}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
              required
            />
          </div>
        </div>
        <div className="md:col-span-2">
          <button
            type="submit"
            className="w-full bg-indigo-600 text-white font-bold py-2 px-4 rounded-md hover:bg-indigo-700 transition duration-300"
          >
            Generate Bill
          </button>
        </div>
      </form>
    </div>
  );
};

export default BillForm;
