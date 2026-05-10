import React from 'react'

interface ServiceCardProps {
  icon: React.ReactNode
  title: string
  description: string
}

const ServiceCard: React.FC<ServiceCardProps> = ({ icon, title, description }) => {
  return (
    <div className="group rounded-sm border border-[#2e3650] bg-[linear-gradient(145deg,#0f1832_0%,#090d18_100%)] p-6 transition-all hover:-translate-y-1 hover:border-[#3d4a6e] hover:shadow-[0_16px_32px_rgba(0,0,0,0.28)]">
      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-sm bg-[#ffaf0a] text-black">
        {icon}
      </div>
      <h3 className="mb-1 text-xl font-bold text-white">{title}</h3>
      <p className="text-sm text-slate-400">{description}</p>
    </div>
  )
}

export default ServiceCard
