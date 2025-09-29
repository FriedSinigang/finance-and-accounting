"use client";
import React, { useState } from "react";
import GeneralLedger from "./GeneralLedger";
import AccountsPayable from "./AccountsPayable";
import AccountsReceivable from "./AccountsReceivable";
import FinancialReporting from "./FinancialReports";

const tabs = [
  { name: "General Ledger", component: <GeneralLedger /> },
  { name: "Accounts Payable", component: <AccountsPayable /> },
  { name: "Accounts Receivable", component: <AccountsReceivable /> },
  { name: "Financial Reporting", component: <FinancialReporting /> },
];

export default function ERPFinanceAndAccountingModule() {
  const [activeTab, setActiveTab] = useState("General Ledger");

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">
        Finance & Accounting Module
      </h1>

      {/* Tabs */}
      <div className="flex space-x-4 border-b border-gray-200 mb-6">
        {tabs.map((tab) => (
          <button
            key={tab.name}
            onClick={() => setActiveTab(tab.name)}
            className={`pb-3 px-4 text-sm font-medium transition-colors ${
              activeTab === tab.name
                ? "border-b-2 border-indigo-500 text-indigo-600"
                : "text-gray-500 hover:text-indigo-500"
            }`}
          >
            {tab.name}
          </button>
        ))}
      </div>

      {/* Active Component */}
      <div className="bg-white p-6 rounded-lg shadow">
        {tabs.find((tab) => tab.name === activeTab)?.component}
      </div>
    </div>
  );
}
