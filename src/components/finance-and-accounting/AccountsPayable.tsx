import React from "react";
import { accountsPayable } from "@/src/data/accountsPayable";
import { Plus, Download, Filter } from 'lucide-react';

const AccountsPayable = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Accounts Payable</h2>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700">
          <Plus size={20} /> Record Invoice
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-orange-500">
          <h3 className="text-sm font-medium text-black">Total Payable</h3>
          <p className="text-2xl font-bold mt-2 text-black">${accountsPayable.reduce((sum, ap) => sum + ap.amount, 0).toLocaleString()}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-yellow-500">
          <h3 className="text-sm font-medium text-black">Pending</h3>
          <p className="text-2xl font-bold mt-2 text-black">{accountsPayable.filter(ap => ap.status === 'Pending').length}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500">
          <h3 className="text-sm font-medium text-black">Approved</h3>
          <p className="text-2xl font-bold mt-2 text-black">{accountsPayable.filter(ap => ap.status === 'Approved').length}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-red-500">
          <h3 className="text-sm font-medium text-black">Overdue</h3>
          <p className="text-2xl font-bold mt-2 text-black">{accountsPayable.filter(ap => ap.status === 'Overdue').length}</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold text-black">Supplier Invoices</h3>
          <div className="flex gap-2">
            <button className="border border-gray-300 px-3 py-2 rounded-lg flex items-center gap-2 hover:bg-gray-50 text-black">
              <Filter size={18} /> Filter
            </button>
            <button className="border border-gray-300 px-3 py-2 rounded-lg flex items-center gap-2 hover:bg-gray-50 text-black">
              <Download size={18} /> Export
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">ID</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Vendor</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Invoice #</th>
                <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">Amount</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Due Date</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {accountsPayable.map(ap => (
                <tr key={ap.id} className="border-b hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm font-medium text-black">{ap.id}</td>
                  <td className="px-4 py-3 text-sm text-black">{ap.vendor}</td>
                  <td className="px-4 py-3 text-sm text-black">{ap.invoice}</td>
                  <td className="px-4 py-3 text-sm text-right font-medium text-black">${ap.amount.toLocaleString()}</td>
                  <td className="px-4 py-3 text-sm text-black">{ap.dueDate}</td>
                  <td className="px-4 py-3 text-sm">
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      ap.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' :
                      ap.status === 'Approved' ? 'bg-green-100 text-green-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {ap.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-center">
                    <button className="text-blue-600 hover:text-blue-800 font-medium">Process Payment</button>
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

export default AccountsPayable;
