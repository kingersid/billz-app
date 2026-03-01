import { useState, useEffect } from 'react';
import axios from 'axios';
import BillForm from './components/BillForm';
import BillList from './components/BillList';

function App() {
  const [bills, setBills] = useState([]);

  const fetchBills = async () => {
    try {
      const response = await axios.get('http://localhost:3001/api/bills');
      setBills(response.data);
    } catch (error) {
      console.error('Error fetching bills:', error);
    }
  };

  useEffect(() => {
    fetchBills();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8 text-center">
          <h1 className="text-4xl font-extrabold text-indigo-700 uppercase tracking-wide">
            Garment Boutique Billing
          </h1>
          <p className="mt-2 text-lg text-gray-600">Efficient billing management system</p>
        </header>

        <BillForm onBillCreated={fetchBills} />
        <BillList bills={bills} />
      </div>
    </div>
  );
}

export default App;
