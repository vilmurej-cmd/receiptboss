"use client";
export interface Receipt{id:string;vendor:string;date:string;total:number;category:string;is_deductible:boolean;items:{name:string;price:number}[];notes:string;image?:string;created:string}
const CATS=["Food & Dining","Transportation","Business","Medical","Entertainment","Shopping","Utilities","Travel","Education","Office Supplies","Other"];
export { CATS };
export function getReceipts():Receipt[]{if(typeof window==="undefined")return[];try{return JSON.parse(localStorage.getItem("rb_receipts")||"[]")}catch{return[]}}
export function saveReceipt(r:Receipt){if(typeof window==="undefined")return;const rs=getReceipts();rs.unshift(r);localStorage.setItem("rb_receipts",JSON.stringify(rs.slice(0,200)))}
export function getMonthlyCount():number{if(typeof window==="undefined")return 0;const k=`rb_${new Date().getFullYear()}_${new Date().getMonth()}`;return parseInt(localStorage.getItem(k)||"0")}
export function incrementMonthly(){if(typeof window==="undefined")return;const k=`rb_${new Date().getFullYear()}_${new Date().getMonth()}`;localStorage.setItem(k,String(getMonthlyCount()+1))}
export function getMonthlyTotal():number{const now=new Date();return getReceipts().filter(r=>{const d=new Date(r.created);return d.getMonth()===now.getMonth()&&d.getFullYear()===now.getFullYear()}).reduce((a,r)=>a+r.total,0)}
export function getCategoryTotals():Record<string,number>{const rs=getReceipts();const t:Record<string,number>={};rs.forEach(r=>{t[r.category]=(t[r.category]||0)+r.total});return t}
export function getDeductibleTotal():number{return getReceipts().filter(r=>r.is_deductible).reduce((a,r)=>a+r.total,0)}
