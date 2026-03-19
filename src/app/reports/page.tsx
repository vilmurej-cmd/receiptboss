"use client";import { ArrowLeft, Copy, Check } from "lucide-react";import Link from "next/link";import { useState } from "react";import { getCategoryTotals, getDeductibleTotal, getReceipts } from "@/lib/store";
export default function ReportsPage(){
  const[copied,setCopied]=useState(false);
  const receipts=getReceipts();const cats=getCategoryTotals();const deductible=getDeductibleTotal();const total=receipts.reduce((a,r)=>a+r.total,0);
  const copyReport=()=>{const lines=[`Expense Report — ${new Date().toLocaleDateString()}`,"",`Total: $${total.toFixed(2)}`,`Tax Deductible: $${deductible.toFixed(2)}`,`Receipts: ${receipts.length}`,"","By Category:",...Object.entries(cats).sort((a,b)=>b[1]-a[1]).map(([c,t])=>`  ${c}: $${t.toFixed(2)}`)];navigator.clipboard.writeText(lines.join("\n"));setCopied(true);setTimeout(()=>setCopied(false),2000)};
  return(<div className="min-h-screen bg-[#0F0F0F]"><div className="max-w-lg mx-auto px-4 py-6">
    <Link href="/" className="flex items-center gap-2 text-gray-500 hover:text-white text-sm mb-6"><ArrowLeft size={16}/>Back</Link>
    <h1 className="text-2xl font-black mb-6">Reports</h1>
    <div className="glass rounded-xl p-5 space-y-3 mb-4">
      <div className="flex justify-between"><span className="text-gray-400">Total Expenses</span><span className="font-black tabular" style={{color:"#10B981"}}>${total.toFixed(2)}</span></div>
      <div className="flex justify-between"><span className="text-gray-400">Tax Deductible</span><span className="font-bold tabular text-green-400">${deductible.toFixed(2)}</span></div>
      <div className="flex justify-between"><span className="text-gray-400">Total Receipts</span><span className="font-bold">{receipts.length}</span></div>
    </div>
    <button onClick={copyReport} className="w-full glass rounded-xl py-3 text-sm font-medium flex items-center justify-center gap-1.5">{copied?<><Check size={14}/>Copied!</>:<><Copy size={14}/>Copy Report</>}</button>
  </div></div>);
}
