import React from 'react'

interface FeatureCardProps {
  icon: React.ReactNode
  title: string
  description: string
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description }) => {
  return (
    <div className="rounded-sm border border-[#e4e8f3] bg-white p-9 text-center text-foreground shadow-[0_10px_30px_rgba(16,24,40,0.06)] transition-all hover:-translate-y-0.5 hover:border-[#ffaf0a] hover:shadow-[0_16px_34px_rgba(255,175,10,0.14)]">
      <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-sm bg-[#ffaf0a] text-black">
        {icon}
      </div>
      <div className="mx-auto mb-5 h-1 w-16 bg-[#ffaf0a]" />
      <h3 className="mb-3 text-3xl font-bold text-slate-900">{title}</h3>
      <p className="text-slate-600">{description}</p>
    </div>
  )
}

export default FeatureCard
