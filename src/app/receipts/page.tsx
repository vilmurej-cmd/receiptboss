"use client";import { motion } from "framer-motion";import { ArrowLeft, Receipt } from "lucide-react";import Link from "next/link";import { useEffect, useState } from "react";import { getReceipts, type Receipt as R } from "@/lib/store";
export default function ReceiptsPage(){
  const[receipts,setReceipts]=useState<R[]>([]);useEffect(()=>{setReceipts(getReceipts())},[]);
  return(<div className="min-h-screen bg-[#0F0F0F]"><div className="max-w-lg mx-auto px-4 py-6">
    <Link href="/" className="flex items-center gap-2 text-gray-500 hover:text-white text-sm mb-6"><ArrowLeft size={16}/>Back</Link>
    <h1 className="text-2xl font-black mb-6">All Receipts</h1>
    {receipts.length===0?<div className="text-center py-20"><Receipt size={32} className="text-gray-600 mx-auto mb-3"/><p className="text-gray-500">No receipts yet.</p></div>:
    <div className="space-y-2">{receipts.map((r,i)=>(<motion.div key={r.id} initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:i*0.02}} className="glass rounded-xl p-4 flex items-center justify-between">
      <div><p className="font-bold text-sm">{r.vendor||"Receipt"}</p><p className="text-xs text-gray-500">{r.date} · {r.category}{r.is_deductible?" · 💚 Deductible":""}</p></div>
      <span className="font-black tabular" style={{color:"#10B981"}}>${r.total.toFixed(2)}</span>
    </motion.div>))}</div>}
  </div></div>);
}
