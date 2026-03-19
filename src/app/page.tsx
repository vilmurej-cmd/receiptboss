"use client";import { motion } from "framer-motion";import { ArrowRight, Camera, Receipt } from "lucide-react";import Link from "next/link";
export default function HomePage(){return(<div className="min-h-screen bg-[#0F0F0F]">
  <section className="relative min-h-screen flex flex-col items-center justify-center px-4">
    <div className="absolute inset-0"><div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[400px] h-[400px] rounded-full blur-[120px]" style={{backgroundColor:"rgba(16,185,129,0.06)"}}/></div>
    <motion.div initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} className="relative z-10 text-center max-w-lg">
      <motion.div className="w-20 h-20 rounded-2xl green-gradient flex items-center justify-center mx-auto mb-8" whileHover={{scale:1.05}}><Receipt size={36} className="text-white"/></motion.div>
      <h1 className="text-5xl sm:text-7xl font-black tracking-tight mb-4"><span style={{color:"#10B981"}}>RECEIPT</span> BOSS</h1>
      <p className="text-xl text-gray-400 mb-3">Snap it. Categorize it. Forget it.</p><p className="text-sm text-gray-500 mb-10">Tax time handled.</p>
      <Link href="/scan" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl green-gradient text-white font-bold text-lg hover:opacity-90 transition-all group">Snap a Receipt <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform"/></Link>
    </motion.div>
  </section>
  <footer className="border-t border-[#2A2A2A] py-8 px-4 text-center"><p className="text-xs text-gray-500">A <a href="https://vilmureventures.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#10B981] transition-colors">Vilmure Ventures</a> App</p>
    <div className="flex items-center justify-center gap-4 mt-3"><Link href="/dashboard" className="text-xs text-gray-500 hover:text-white">Dashboard</Link><Link href="/receipts" className="text-xs text-gray-500 hover:text-white">Receipts</Link><Link href="/reports" className="text-xs text-gray-500 hover:text-white">Reports</Link></div></footer>
</div>);}
