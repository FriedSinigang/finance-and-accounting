import React from "react";
import { accountsReceivable } from "@/src/data/accountsReceivable";
import { Plus, Search } from 'lucide-react'; 
const AccountsReceivable = () => {
  return (
   <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Accounts Receivable</h2>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700">
          <Plus size={20} /> Generate Invoice
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500">
          <h3 className="text-sm font-medium text-gray-600">Total Receivable</h3>
          <p className="text-2xl font-bold mt-2 text-black">${accountsReceivable.reduce((sum, ar) => sum + ar.amount, 0).toLocaleString()}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500">
          <h3 className="text-sm font-medium text-gray-600">Outstanding</h3>
          <p className="text-2xl font-bold mt-2 text-black">{accountsReceivable.filter(ar => ar.status === 'Outstanding').length}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-red-500">
          <h3 className="text-sm font-medium text-gray-600">Overdue</h3>
          <p className="text-2xl font-bold mt-2 text-black">{accountsReceivable.filter(ar => ar.status === 'Overdue').length}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-purple-500">
          <h3 className="text-sm font-medium text-gray-600">Avg Collection Days</h3>
          <p className="text-2xl font-bold mt-2 text-black">12</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold text-black">Customer Invoices</h3>
          <div className="flex gap-2">
            <button className="border border-gray-300 px-3 py-2 rounded-lg flex items-center gap-2 hover:bg-gray-50 text-black">
              <Search size={18} /> Search
            </button>
            <button className="bg-orange-600 text-white px-3 py-2 rounded-lg hover:bg-orange-700">
              Send Reminders
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">ID</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Customer</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Invoice #</th>
                <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">Amount</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Due Date</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {accountsReceivable.map(ar => (
                <tr key={ar.id} className="border-b hover:bg-gray-50 text-black">
                  <td className="px-4 py-3 text-sm font-medium">{ar.id}</td>
                  <td className="px-4 py-3 text-sm">{ar.customer}</td>
                  <td className="px-4 py-3 text-sm text-black-600">{ar.invoice}</td>
                  <td className="px-4 py-3 text-sm text-right font-medium">${ar.amount.toLocaleString()}</td>
                  <td className="px-4 py-3 text-sm">{ar.dueDate}</td>
                  <td className="px-4 py-3 text-sm">
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      ar.status === 'Outstanding' ? 'bg-blue-100 text-blue-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {ar.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-center">
                    <button className="text-blue-600 hover:text-blue-800 font-medium">Record Payment</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AccountsReceivable;
