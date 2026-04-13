import React from 'react';

const LedgerTable = () => {
  const transactions = [
    { id: 'TXN-902144', desc: 'Equity Disbursement B-2', category: 'Distributions', date: 'Oct 24, 2024', amount: 450000.00, status: 'SETTLED', type: 'credit' },
    { id: 'TXN-902145', desc: 'Op-Ex Service Retainer', category: 'Operations', date: 'Oct 22, 2024', amount: -12400.00, status: 'PENDING', type: 'debit' },
    { id: 'TXN-902146', desc: 'Quarterly Yield Accrual', category: 'Interest Income', date: 'Oct 20, 2024', amount: 89230.15, status: 'SETTLED', type: 'credit' },
    { id: 'TXN-902147', desc: 'Commercial Lease - HQ', category: 'Fixed Assets', date: 'Oct 19, 2024', amount: -34500.00, status: 'SETTLED', type: 'debit' },
  ];

  const formatCurrency = (val) => {
    const formatted = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(Math.abs(val));
    return val < 0 ? `(${formatted})` : formatted;
  };

  return (
    <div className="bg-surface-container-low rounded-xl shadow-2xl shadow-black/30 overflow-hidden border border-outline-variant mt-12">
      <div className="px-8 py-6 flex items-center justify-between border-b border-outline-variant/30">
        <h3 className="font-manrope font-bold text-xl text-white">Detail Ledger Table</h3>
        <div className="flex gap-2">
          <button className="px-3 py-1.5 border border-outline-variant rounded text-xs font-semibold text-slate-400 hover:bg-surface-container-high hover:text-white transition-colors">Export PDF</button>
          <button className="px-3 py-1.5 border border-outline-variant rounded text-xs font-semibold text-slate-400 hover:bg-surface-container-high hover:text-white transition-colors">Filter</button>
        </div>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left font-body">
          <thead>
            <tr className="bg-surface-container-high/50">
              <th className="px-8 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Transaction ID</th>
              <th className="px-8 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Description</th>
              <th className="px-8 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Category</th>
              <th className="px-8 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Date</th>
              <th className="px-8 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest text-right">Amount</th>
              <th className="px-8 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest text-center">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant/20">
            {transactions.map((txn) => (
              <tr key={txn.id} className="hover:bg-surface-container-high/40 transition-colors">
                <td className="px-8 py-4 font-mono text-xs text-slate-500">{txn.id}</td>
                <td className="px-8 py-4 text-sm font-semibold text-white">{txn.desc}</td>
                <td className="px-8 py-4 text-xs text-slate-500 italic">{txn.category}</td>
                <td className="px-8 py-4 text-xs text-slate-500">{txn.date}</td>
                <td className={`px-8 py-4 text-sm font-bold text-right ${txn.type === 'credit' ? 'text-primary' : 'text-error'}`}>
                  {formatCurrency(txn.amount)}
                </td>
                <td className="px-8 py-4 text-center">
                  <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${
                    txn.status === 'SETTLED' 
                      ? 'bg-tertiary-container/30 text-tertiary-fixed' 
                      : 'bg-slate-800 text-slate-500'
                  }`}>
                    {txn.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="px-8 py-4 bg-surface-container-high/30 text-center">
        <button className="text-xs font-bold text-primary hover:text-white transition-colors uppercase tracking-widest">
          Load More Transactions
        </button>
      </div>
    </div>
  );
};

export default LedgerTable;
