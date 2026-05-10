import React from 'react'
import { CheckCircle2 } from 'lucide-react'

interface DetailedServiceCardProps {
  icon: React.ReactNode
  title: string
  description: string
  features: string[]
}

const DetailedServiceCard: React.FC<DetailedServiceCardProps> = ({
  icon,
  title,
  description,
  features,
}) => {
  return (
    <div className="rounded-sm border border-[#e4e8f3] bg-white p-8 text-foreground shadow-[0_10px_35px_rgba(16,24,40,0.06)]">
      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-sm bg-[#ffaf0a] text-black">
        {icon}
      </div>
      <h3 className="mb-3 text-[2rem] leading-[1.12] font-bold text-slate-900">{title}</h3>
      <p className="mb-6 text-slate-600">{description}</p>
      <ul className="space-y-3">
        {features.map((feature, index) => (
          <li key={index} className="flex items-center gap-2.5 text-slate-700">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#ffaf0a]" />
            {feature}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default DetailedServiceCard
