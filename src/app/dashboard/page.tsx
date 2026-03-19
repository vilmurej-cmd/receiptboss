"use client";import { motion } from "framer-motion";import { ArrowLeft } from "lucide-react";import Link from "next/link";import { useEffect, useState } from "react";import { getCategoryTotals, getDeductibleTotal, getMonthlyTotal, getReceipts } from "@/lib/store";
export default function DashboardPage(){
  const[monthTotal,setMonthTotal]=useState(0);const[deductible,setDeductible]=useState(0);const[cats,setCats]=useState<Record<string,number>>({});const[count,setCount]=useState(0);
  useEffect(()=>{setMonthTotal(getMonthlyTotal());setDeductible(getDeductibleTotal());setCats(getCategoryTotals());setCount(getReceipts().length)},[]);
  const sorted=Object.entries(cats).sort((a,b)=>b[1]-a[1]);
  return(<div className="min-h-screen bg-[#0F0F0F]"><div className="max-w-lg mx-auto px-4 py-6">
    <Link href="/" className="flex items-center gap-2 text-gray-500 hover:text-white text-sm mb-6"><ArrowLeft size={16}/>Back</Link>
    <h1 className="text-2xl font-black mb-6">Dashboard</h1>
    <div className="grid grid-cols-2 gap-3 mb-6">
      <div className="glass rounded-xl p-4 text-center"><p className="text-2xl font-black tabular" style={{color:"#10B981"}}>${monthTotal.toFixed(2)}</p><p className="text-[10px] text-gray-500 uppercase">This Month</p></div>
      <div className="glass rounded-xl p-4 text-center"><p className="text-2xl font-black tabular text-green-400">${deductible.toFixed(2)}</p><p className="text-[10px] text-gray-500 uppercase">Tax Deductible</p></div>
      <div className="glass rounded-xl p-4 text-center"><p className="text-2xl font-black" style={{color:"#10B981"}}>{count}</p><p className="text-[10px] text-gray-500 uppercase">Receipts</p></div>
      <div className="glass rounded-xl p-4 text-center"><p className="text-2xl font-black text-gray-400">{Object.keys(cats).length}</p><p className="text-[10px] text-gray-500 uppercase">Categories</p></div>
    </div>
    {sorted.length>0&&<div className="glass rounded-xl p-4"><p className="text-xs text-gray-400 uppercase tracking-wider mb-3">By Category</p>{sorted.map(([c,t])=>(<div key={c} className="flex items-center justify-between mb-2"><span className="text-sm">{c}</span><span className="text-sm font-bold tabular" style={{color:"#10B981"}}>${t.toFixed(2)}</span></div>))}</div>}
  </div></div>);
}
