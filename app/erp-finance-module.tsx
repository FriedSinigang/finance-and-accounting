import React, { useState } from 'react';
import { DollarSign, FileText, Users, TrendingUp, Plus, Download, Search, Filter } from 'lucide-react';

// Sample Data
const chartOfAccounts = [
  { code: '1000', name: 'Cash', type: 'Asset', balance: 125000 },
  { code: '1100', name: 'Accounts Receivable', type: 'Asset', balance: 85000 },
  { code: '1200', name: 'Inventory', type: 'Asset', balance: 45000 },
  { code: '2000', name: 'Accounts Payable', type: 'Liability', balance: 35000 },
  { code: '3000', name: 'Owner Equity', type: 'Equity', balance: 150000 },
  { code: '4000', name: 'Sales Revenue', type: 'Revenue', balance: 95000 },
  { code: '5000', name: 'Cost of Goods Sold', type: 'Expense', balance: 40000 },
  { code: '6000', name: 'Operating Expenses', type: 'Expense', balance: 25000 }
];

const journalEntries = [
  { id: 'JE001', date: '2025-09-25', description: 'Sales Invoice #1234', debit: '1100', credit: '4000', amount: 15000 },
  { id: 'JE002', date: '2025-09-26', description: 'Payment from Customer', debit: '1000', credit: '1100', amount: 12000 },
  { id: 'JE003', date: '2025-09-27', description: 'Supplier Invoice #5678', debit: '5000', credit: '2000', amount: 8000 },
  { id: 'JE004', date: '2025-09-28', description: 'Office Rent Payment', debit: '6000', credit: '1000', amount: 3500 }
];

const accountsPayable = [
  { id: 'AP001', vendor: 'ABC Supplies Co.', invoice: 'INV-5678', amount: 12500, dueDate: '2025-10-05', status: 'Pending', days: 6 },
  { id: 'AP002', vendor: 'XYZ Manufacturing', invoice: 'INV-9012', amount: 8200, dueDate: '2025-10-10', status: 'Approved', days: 11 },
  { id: 'AP003', vendor: 'Tech Services Ltd', invoice: 'INV-3456', amount: 4500, dueDate: '2025-09-28', status: 'Overdue', days: -1 },
  { id: 'AP004', vendor: 'Office Depot', invoice: 'INV-7890', amount: 1850, dueDate: '2025-10-15', status: 'Pending', days: 16 }
];

const accountsReceivable = [
  { id: 'AR001', customer: 'Acme Corporation', invoice: 'SI-1234', amount: 25000, dueDate: '2025-10-08', status: 'Outstanding', days: 9 },
  { id: 'AR002', customer: 'Global Traders Inc', invoice: 'SI-1235', amount: 18500, dueDate: '2025-10-12', status: 'Outstanding', days: 13 },
  { id: 'AR003', customer: 'Metro Solutions', invoice: 'SI-1236', amount: 12000, dueDate: '2025-09-25', status: 'Overdue', days: -4 },
  { id: 'AR004', customer: 'Premier Retail', invoice: 'SI-1237', amount: 8900, dueDate: '2025-10-20', status: 'Outstanding', days: 21 }
];

const financialReports = {
  incomeStatement: {
    revenue: 95000,
    cogs: 40000,
    grossProfit: 55000,
    operatingExpenses: 25000,
    netIncome: 30000
  },
  balanceSheet: {
    assets: 255000,
    liabilities: 35000,
    equity: 220000
  },
  cashFlow: {
    operating: 28000,
    investing: -5000,
    financing: 2000,
    netCashFlow: 25000
  }
};

const ERPFinanceModule = () => {
  const [activeTab, setActiveTab] = useState('general-ledger');

  const tabs = [
    { id: 'general-ledger', label: 'General Ledger', icon: FileText },
    { id: 'accounts-payable', label: 'Accounts Payable', icon: DollarSign },
    { id: 'accounts-receivable', label: 'Accounts Receivable', icon: Users },
    { id: 'financial-reports', label: 'Financial Reports', icon: TrendingUp }
  ];

  const renderGeneralLedger = () => (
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
        <h3 className="text-xl font-semibold mb-4">Chart of Accounts</h3>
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
                  <td className="px-4 py-3 text-sm">{account.code}</td>
                  <td className="px-4 py-3 text-sm font-medium">{account.name}</td>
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
                  <td className="px-4 py-3 text-sm text-right font-medium">${account.balance.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-xl font-semibold mb-4">Recent Journal Entries</h3>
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
                  <td className="px-4 py-3 text-sm font-medium text-blue-600">{entry.id}</td>
                  <td className="px-4 py-3 text-sm">{entry.date}</td>
                  <td className="px-4 py-3 text-sm">{entry.description}</td>
                  <td className="px-4 py-3 text-sm">{entry.debit}</td>
                  <td className="px-4 py-3 text-sm">{entry.credit}</td>
                  <td className="px-4 py-3 text-sm text-right font-medium">${entry.amount.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderAccountsPayable = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Accounts Payable</h2>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700">
          <Plus size={20} /> Record Invoice
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-orange-500">
          <h3 className="text-sm font-medium text-gray-600">Total Payable</h3>
          <p className="text-2xl font-bold mt-2">${accountsPayable.reduce((sum, ap) => sum + ap.amount, 0).toLocaleString()}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-yellow-500">
          <h3 className="text-sm font-medium text-gray-600">Pending</h3>
          <p className="text-2xl font-bold mt-2">{accountsPayable.filter(ap => ap.status === 'Pending').length}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500">
          <h3 className="text-sm font-medium text-gray-600">Approved</h3>
          <p className="text-2xl font-bold mt-2">{accountsPayable.filter(ap => ap.status === 'Approved').length}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-red-500">
          <h3 className="text-sm font-medium text-gray-600">Overdue</h3>
          <p className="text-2xl font-bold mt-2">{accountsPayable.filter(ap => ap.status === 'Overdue').length}</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold">Supplier Invoices</h3>
          <div className="flex gap-2">
            <button className="border border-gray-300 px-3 py-2 rounded-lg flex items-center gap-2 hover:bg-gray-50">
              <Filter size={18} /> Filter
            </button>
            <button className="border border-gray-300 px-3 py-2 rounded-lg flex items-center gap-2 hover:bg-gray-50">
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
                  <td className="px-4 py-3 text-sm font-medium">{ap.id}</td>
                  <td className="px-4 py-3 text-sm">{ap.vendor}</td>
                  <td className="px-4 py-3 text-sm text-blue-600">{ap.invoice}</td>
                  <td className="px-4 py-3 text-sm text-right font-medium">${ap.amount.toLocaleString()}</td>
                  <td className="px-4 py-3 text-sm">{ap.dueDate}</td>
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

  const renderAccountsReceivable = () => (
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
          <p className="text-2xl font-bold mt-2">${accountsReceivable.reduce((sum, ar) => sum + ar.amount, 0).toLocaleString()}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500">
          <h3 className="text-sm font-medium text-gray-600">Outstanding</h3>
          <p className="text-2xl font-bold mt-2">{accountsReceivable.filter(ar => ar.status === 'Outstanding').length}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-red-500">
          <h3 className="text-sm font-medium text-gray-600">Overdue</h3>
          <p className="text-2xl font-bold mt-2">{accountsReceivable.filter(ar => ar.status === 'Overdue').length}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-purple-500">
          <h3 className="text-sm font-medium text-gray-600">Avg Collection Days</h3>
          <p className="text-2xl font-bold mt-2">12</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold">Customer Invoices</h3>
          <div className="flex gap-2">
            <button className="border border-gray-300 px-3 py-2 rounded-lg flex items-center gap-2 hover:bg-gray-50">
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
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Aging</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {accountsReceivable.map(ar => (
                <tr key={ar.id} className="border-b hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm font-medium">{ar.id}</td>
                  <td className="px-4 py-3 text-sm">{ar.customer}</td>
                  <td className="px-4 py-3 text-sm text-blue-600">{ar.invoice}</td>
                  <td className="px-4 py-3 text-sm text-right font-medium">${ar.amount.toLocaleString()}</td>
                  <td className="px-4 py-3 text-sm">{ar.dueDate}</td>
                  <td className="px-4 py-3 text-sm">
                    <span className={`${ar.days < 0 ? 'text-red-600 font-semibold' : 'text-gray-600'}`}>
                      {ar.days > 0 ? `${ar.days} days` : `${Math.abs(ar.days)} days overdue`}
                    </span>
                  </td>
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

  const renderFinancialReports = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Financial Reports & Compliance</h2>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700">
          <Download size={20} /> Export All Reports
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold mb-4 text-gray-800">Income Statement</h3>
          <div className="space-y-3">
            <div className="flex justify-between pb-2 border-b">
              <span className="text-gray-600">Revenue</span>
              <span className="font-semibold">${financialReports.incomeStatement.revenue.toLocaleString()}</span>
            </div>
            <div className="flex justify-between pb-2 border-b">
              <span className="text-gray-600">Cost of Goods Sold</span>
              <span className="font-semibold text-red-600">-${financialReports.incomeStatement.cogs.toLocaleString()}</span>
            </div>
            <div className="flex justify-between pb-2 border-b bg-gray-50 p-2 rounded">
              <span className="font-medium">Gross Profit</span>
              <span className="font-bold">${financialReports.incomeStatement.grossProfit.toLocaleString()}</span>
            </div>
            <div className="flex justify-between pb-2 border-b">
              <span className="text-gray-600">Operating Expenses</span>
              <span className="font-semibold text-red-600">-${financialReports.incomeStatement.operatingExpenses.toLocaleString()}</span>
            </div>
            <div className="flex justify-between pt-2 bg-green-50 p-3 rounded">
              <span className="font-bold text-green-800">Net Income</span>
              <span className="font-bold text-green-800 text-xl">${financialReports.incomeStatement.netIncome.toLocaleString()}</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold mb-4 text-gray-800">Balance Sheet</h3>
          <div className="space-y-3">
            <div className="flex justify-between pb-2 border-b">
              <span className="text-gray-600">Total Assets</span>
              <span className="font-semibold">${financialReports.balanceSheet.assets.toLocaleString()}</span>
            </div>
            <div className="flex justify-between pb-2 border-b">
              <span className="text-gray-600">Total Liabilities</span>
              <span className="font-semibold">${financialReports.balanceSheet.liabilities.toLocaleString()}</span>
            </div>
            <div className="flex justify-between pt-2 bg-blue-50 p-3 rounded">
              <span className="font-bold text-blue-800">Total Equity</span>
              <span className="font-bold text-blue-800 text-xl">${financialReports.balanceSheet.equity.toLocaleString()}</span>
            </div>
            <div className="mt-4 p-3 bg-purple-50 rounded">
              <div className="text-sm text-gray-600 mb-1">Debt-to-Equity Ratio</div>
              <div className="text-2xl font-bold text-purple-800">
                {(financialReports.balanceSheet.liabilities / financialReports.balanceSheet.equity).toFixed(2)}
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold mb-4 text-gray-800">Cash Flow Statement</h3>
          <div className="space-y-3">
            <div className="flex justify-between pb-2 border-b">
              <span className="text-gray-600">Operating Activities</span>
              <span className="font-semibold text-green-600">${financialReports.cashFlow.operating.toLocaleString()}</span>
            </div>
            <div className="flex justify-between pb-2 border-b">
              <span className="text-gray-600">Investing Activities</span>
              <span className="font-semibold text-red-600">${financialReports.cashFlow.investing.toLocaleString()}</span>
            </div>
            <div className="flex justify-between pb-2 border-b">
              <span className="text-gray-600">Financing Activities</span>
              <span className="font-semibold text-green-600">${financialReports.cashFlow.financing.toLocaleString()}</span>
            </div>
            <div className="flex justify-between pt-2 bg-green-50 p-3 rounded">
              <span className="font-bold text-green-800">Net Cash Flow</span>
              <span className="font-bold text-green-800 text-xl">${financialReports.cashFlow.netCashFlow.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold mb-4 text-gray-800">Budget vs Actual</h3>
          <div className="space-y-4">
            {[
              { category: 'Revenue', budget: 100000, actual: 95000 },
              { category: 'COGS', budget: 35000, actual: 40000 },
              { category: 'Operating Expenses', budget: 22000, actual: 25000 },
              { category: 'Net Income', budget: 43000, actual: 30000 }
            ].map(item => {
              const variance = ((item.actual - item.budget) / item.budget * 100).toFixed(1);
              const isPositive = item.category === 'Revenue' || item.category === 'Net Income' 
                ? item.actual >= item.budget 
                : item.actual <= item.budget;
              
              return (
                <div key={item.category} className="border-b pb-3">
                  <div className="flex justify-between mb-2">
                    <span className="font-medium">{item.category}</span>
                    <span
                      className={`text-sm font-semibold ${
                        Number(variance) > 0 ? "text-green-600" : "text-red-600"
                      }`}
                    >
                      {Number(variance) > 0 ? "+" : ""}
                      {variance}%
                    </span>
                </div>
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Budget: ${item.budget.toLocaleString()}</span>
                    <span>Actual: ${item.actual.toLocaleString()}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                    <div 
                      className={`h-2 rounded-full ${isPositive ? 'bg-green-500' : 'bg-red-500'}`}
                      style={{ width: `${Math.min((item.actual / item.budget) * 100, 100)}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold mb-4 text-gray-800">Tax Summary & Compliance</h3>
          <div className="space-y-4">
            <div className="p-4 bg-blue-50 rounded-lg">
              <div className="text-sm text-gray-600 mb-1">Estimated Tax Liability</div>
              <div className="text-2xl font-bold text-blue-800">$9,000</div>
              <div className="text-xs text-gray-500 mt-1">Q3 2025</div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                <span className="text-sm">Sales Tax Collected</span>
                <span className="font-semibold">$7,600</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                <span className="text-sm">Payroll Tax</span>
                <span className="font-semibold">$4,200</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                <span className="text-sm">Income Tax Provision</span>
                <span className="font-semibold">$9,000</span>
              </div>
            </div>
            <button className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700">
              Generate Tax Report
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold mb-4 text-gray-800">Quick Actions</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button className="p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition">
            <FileText className="mx-auto mb-2 text-blue-600" size={32} />
            <div className="text-sm font-medium">Trial Balance</div>
          </button>
          <button className="p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition">
            <TrendingUp className="mx-auto mb-2 text-green-600" size={32} />
            <div className="text-sm font-medium">Profit & Loss</div>
          </button>
          <button className="p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition">
            <DollarSign className="mx-auto mb-2 text-purple-600" size={32} />
            <div className="text-sm font-medium">Aging Report</div>
          </button>
          <button className="p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition">
            <Download className="mx-auto mb-2 text-orange-600" size={32} />
            <div className="text-sm font-medium">Export to Excel</div>
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-6 shadow-lg">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold mb-2">ERP Finance & Accounting Module</h1>
          <p className="text-blue-100">Comprehensive financial management system</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        <div className="bg-white rounded-lg shadow-md mb-6">
          <div className="flex border-b overflow-x-auto">
            {tabs.map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-6 py-4 font-medium transition whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'border-b-2 border-blue-600 text-blue-600 bg-blue-50'
                      : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
                  }`}
                >
                  <Icon size={20} />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          {activeTab === 'general-ledger' && renderGeneralLedger()}
          {activeTab === 'accounts-payable' && renderAccountsPayable()}
          {activeTab === 'accounts-receivable' && renderAccountsReceivable()}
          {activeTab === 'financial-reports' && renderFinancialReports()}
        </div>
      </div>
    </div>
  );
};

export default ERPFinanceModule