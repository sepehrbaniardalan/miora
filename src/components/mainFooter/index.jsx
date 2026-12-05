import React from 'react'
import { User,Search,ChartBarBig,Jacket } from "lucide-react";

export default function MainFooter() {
  return (
    <div className='flex'>
        <div><User size={36}/></div>
        <div><Search size={36} /></div>
        <div><ChartBarBig size={36} /></div>
        <div><Jacket size={36} /></div>
        <div></div>
    </div>
  )
}
