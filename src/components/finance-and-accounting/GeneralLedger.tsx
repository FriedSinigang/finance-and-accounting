import React from "react";
import { chartOfAccounts } from "@/src/data/chartOfAccounts";
import { journalEntries } from "@/src/data/journalEntries";
import {Plus} from 'lucide-react';

const GeneralLedger = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">General Ledger Management</h2>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700">
          <Plus size={20} /> New Journal Entry
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-6 rounded-lg shadow-lg">
          <h3 className="text-sm font-medium opacity-90">Total Assets</h3>
          <p className="text-3xl font-bold mt-2">${chartOfAccounts.filter(a => a.type === 'Asset').reduce((sum, a) => sum + a.balance, 0).toLocaleString()}</p>
        </div>
        <div className="bg-gradient-to-br from-red-500 to-red-600 text-white p-6 rounded-lg shadow-lg">
          <h3 className="text-sm font-medium opacity-90">Total Liabilities</h3>
          <p className="text-3xl font-bold mt-2">${chartOfAccounts.filter(a => a.type === 'Liability').reduce((sum, a) => sum + a.balance, 0).toLocaleString()}</p>
        </div>
        <div className="bg-gradient-to-br from-green-500 to-green-600 text-white p-6 rounded-lg shadow-lg">
          <h3 className="text-sm font-medium opacity-90">Net Worth</h3>
          <p className="text-3xl font-bold mt-2">${(chartOfAccounts.filter(a => a.type === 'Asset').reduce((sum, a) => sum + a.balance, 0) - chartOfAccounts.filter(a => a.type === 'Liability').reduce((sum, a) => sum + a.balance, 0)).toLocaleString()}</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-xl font-semibold mb-4 text-black">Chart of Accounts</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Account Code</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Account Name</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Type</th>
                <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">Balance</th>
              </tr>
            </thead>
            <tbody>
              {chartOfAccounts.map(account => (
                <tr key={account.code} className="border-b hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm text-black">{account.code}</td>
                  <td className="px-4 py-3 text-sm font-medium text-black">{account.name}</td>
                  <td className="px-4 py-3 text-sm">
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      account.type === 'Asset' ? 'bg-blue-100 text-blue-700' :
                      account.type === 'Liability' ? 'bg-red-100 text-red-700' :
                      account.type === 'Equity' ? 'bg-purple-100 text-purple-700' :
                      account.type === 'Revenue' ? 'bg-green-100 text-green-700' :
                      'bg-orange-100 text-orange-700'
                    }`}>
                      {account.type}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-right font-medium text-black">${account.balance.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-xl font-semibold mb-4 text-black">Recent Journal Entries</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Entry ID</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Date</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Description</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Debit</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Credit</th>
                <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">Amount</th>
              </tr>
            </thead>
            <tbody>
              {journalEntries.map(entry => (
                <tr key={entry.id} className="border-b hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm font-medium text-black">{entry.id}</td>
                  <td className="px-4 py-3 text-sm text-black">{entry.date}</td>
                  <td className="px-4 py-3 text-sm text-black">{entry.description}</td>
                  <td className="px-4 py-3 text-sm text-black">{entry.debit}</td>
                  <td className="px-4 py-3 text-sm text-black">{entry.credit}</td>
                  <td className="px-4 py-3 text-sm text-right font-medium text-black">${entry.amount.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default GeneralLedger;
