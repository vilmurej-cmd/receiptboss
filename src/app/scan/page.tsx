"use client";import { motion, AnimatePresence } from "framer-motion";import { ArrowLeft, Camera, Check, Save, X } from "lucide-react";import Link from "next/link";import { useRef, useState } from "react";import { CATS, getMonthlyCount, incrementMonthly, saveReceipt, type Receipt } from "@/lib/store";
type Phase="capture"|"scanning"|"review"|"saved"|"paywall";
export default function ScanPage(){
  const[phase,setPhase]=useState<Phase>(getMonthlyCount()>=20?"paywall":"capture");
  const[image,setImage]=useState<string|null>(null);
  const[vendor,setVendor]=useState("");const[date,setDate]=useState(new Date().toISOString().split("T")[0]);const[total,setTotal]=useState(0);const[category,setCategory]=useState("Other");const[deductible,setDeductible]=useState(false);const[notes,setNotes]=useState("");
  const fileRef=useRef<HTMLInputElement>(null);
  const handleUpload=(e:React.ChangeEvent<HTMLInputElement>)=>{const f=e.target.files?.[0];if(!f)return;const r=new FileReader();r.onload=(ev)=>{setImage(ev.target?.result as string);scan(ev.target?.result as string)};r.readAsDataURL(f)};
  const scan=async(img:string)=>{setPhase("scanning");try{const res=await fetch("/api/scan-receipt",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({image:img})});const data=await res.json();setVendor(data.vendor||"");setDate(data.date||new Date().toISOString().split("T")[0]);setTotal(data.total||0);setCategory(data.suggested_category||"Other");setDeductible(data.is_likely_deductible||false);setPhase("review")}catch{setPhase("capture")}};
  const save=()=>{const r:Receipt={id:`r-${Date.now()}`,vendor,date,total,category,is_deductible:deductible,items:[],notes,created:new Date().toISOString()};saveReceipt(r);incrementMonthly();setPhase("saved")};
  const reset=()=>{setPhase("capture");setImage(null);setVendor("");setTotal(0)};
  return(<div className="min-h-screen bg-[#0F0F0F]">
    <div className="flex items-center justify-between px-4 py-4"><Link href="/" className="flex items-center gap-2 text-gray-500 hover:text-white text-sm"><ArrowLeft size={16}/>Back</Link><span className="text-xs text-gray-500">{20-getMonthlyCount()} scans left</span></div>
    <div className="max-w-lg mx-auto px-4 pb-20"><AnimatePresence mode="wait">
      {phase==="capture"&&<motion.div key="c" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} exit={{opacity:0}} className="mt-8 text-center space-y-6">
        <h1 className="text-2xl font-black">Snap a Receipt</h1>
        <button onClick={()=>fileRef.current?.click()} className="w-full glass rounded-2xl p-12 flex flex-col items-center gap-4 hover:border-[#10B98130] transition-all group"><Camera size={32} style={{color:"#10B981"}} className="group-hover:scale-110 transition-transform"/><p className="text-sm">Photo or upload receipt</p></button>
        <input ref={fileRef} type="file" accept="image/*" onChange={handleUpload} className="hidden"/>
      </motion.div>}
      {phase==="scanning"&&<motion.div key="s" initial={{opacity:0}} animate={{opacity:1}} className="flex flex-col items-center justify-center min-h-[50vh] gap-6"><div className="relative w-48 h-64 rounded-xl overflow-hidden border border-[#2A2A2A]">{image&&<img src={image} alt="Receipt" className="w-full h-full object-cover opacity-50"/>}<div className="absolute left-0 right-0 h-0.5 bg-[#10B981]" style={{animation:"scanLine 2s ease-in-out infinite",boxShadow:"0 0 20px #10B981"}}/></div><p className="text-sm text-gray-400">Scanning...</p></motion.div>}
      {phase==="review"&&<motion.div key="r" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="mt-4 space-y-4">
        <h2 className="text-xl font-black text-center">Review Receipt</h2>
        <div className="space-y-3">
          <div><p className="text-xs text-gray-400 mb-1">Vendor</p><input value={vendor} onChange={e=>setVendor(e.target.value)} className="w-full px-4 py-2 rounded-xl bg-[#1A1A1A] border border-[#2A2A2A] text-sm focus:outline-none focus:border-[#10B981]"/></div>
          <div className="grid grid-cols-2 gap-3"><div><p className="text-xs text-gray-400 mb-1">Date</p><input type="date" value={date} onChange={e=>setDate(e.target.value)} className="w-full px-4 py-2 rounded-xl bg-[#1A1A1A] border border-[#2A2A2A] text-sm focus:outline-none focus:border-[#10B981]"/></div><div><p className="text-xs text-gray-400 mb-1">Total</p><input type="number" step="0.01" value={total||""} onChange={e=>setTotal(parseFloat(e.target.value)||0)} className="w-full px-4 py-2 rounded-xl bg-[#1A1A1A] border border-[#2A2A2A] text-sm text-right tabular focus:outline-none focus:border-[#10B981]"/></div></div>
          <div><p className="text-xs text-gray-400 mb-1">Category</p><div className="flex flex-wrap gap-1.5">{CATS.map(c=>(<button key={c} onClick={()=>setCategory(c)} className={`px-2.5 py-1 rounded-lg text-[10px] font-medium transition-all ${category===c?"green-gradient text-white":"glass text-gray-400"}`}>{c}</button>))}</div></div>
          <label className="flex items-center gap-3 cursor-pointer glass rounded-xl px-4 py-3"><input type="checkbox" checked={deductible} onChange={e=>setDeductible(e.target.checked)} className="w-4 h-4 accent-[#10B981]"/><span className="text-sm">Tax Deductible</span></label>
          <input value={notes} onChange={e=>setNotes(e.target.value)} placeholder="Notes (optional)" className="w-full px-4 py-2 rounded-xl bg-[#1A1A1A] border border-[#2A2A2A] text-sm focus:outline-none focus:border-[#10B981]"/>
        </div>
        <button onClick={save} className="w-full py-3.5 rounded-xl green-gradient text-white font-bold text-lg">Save Receipt</button>
      </motion.div>}
      {phase==="saved"&&<motion.div key="d" initial={{opacity:0,scale:0.9}} animate={{opacity:1,scale:1}} className="flex flex-col items-center justify-center min-h-[50vh] gap-4"><Check size={48} style={{color:"#10B981"}}/><h2 className="text-xl font-black">Saved!</h2><p className="text-gray-400 text-sm">${total.toFixed(2)} at {vendor}</p><div className="grid grid-cols-2 gap-3 w-full max-w-xs"><button onClick={reset} className="glass rounded-xl py-3 text-sm font-medium">Scan Another</button><Link href="/dashboard" className="green-gradient rounded-xl py-3 text-sm font-bold text-white text-center">Dashboard</Link></div></motion.div>}
      {phase==="paywall"&&<motion.div key="p" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="flex flex-col items-center justify-center min-h-[60vh] text-center gap-6"><span className="text-5xl">🧾</span><h2 className="text-2xl font-black">Monthly limit reached</h2><p className="text-gray-400">20 free receipts/month.</p><div className="glass rounded-xl p-6 w-full max-w-xs"><p className="font-bold mb-1">Go Pro — $3.99/mo</p><button className="w-full py-2.5 rounded-lg green-gradient text-white font-bold text-sm opacity-60 cursor-not-allowed mt-3">Coming Soon</button></div></motion.div>}
    </AnimatePresence></div>
  </div>);
}
