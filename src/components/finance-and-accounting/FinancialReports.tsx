import React from "react";
import { financialReports } from "@/src/data/financialReports";
import { Download, FileText, TrendingUp, DollarSign } from 'lucide-react';
const FinancialReports = () => {
  return (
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
              <span className="font-semibold text-black">${financialReports.incomeStatement.revenue.toLocaleString()}</span>
            </div>
            <div className="flex justify-between pb-2 border-b">
              <span className="text-gray-600">Cost of Goods Sold</span>
              <span className="font-semibold text-red-600">-${financialReports.incomeStatement.cogs.toLocaleString()}</span>
            </div>
            <div className="flex justify-between pb-2 border-b">
              <span className="font-medium text-gray-600">Gross Profit</span>
              <span className="font-bold text-black">${financialReports.incomeStatement.grossProfit.toLocaleString()}</span>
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
              <span className="font-semibold text-black">${financialReports.balanceSheet.assets.toLocaleString()}</span>
            </div>
            <div className="flex justify-between pb-2 border-b">
              <span className="text-gray-600">Total Liabilities</span>
              <span className="font-semibold text-black">${financialReports.balanceSheet.liabilities.toLocaleString()}</span>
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

      <div className="grid grid-cols-1 md:grid-cols-1 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold mb-4 text-gray-800">Budget vs Actual</h3>
          <div className="space-y-4 text-black">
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

      </div>

      <div className="bg-white rounded-lg shadow-md p-6 text-black">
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
};

export default FinancialReports;
