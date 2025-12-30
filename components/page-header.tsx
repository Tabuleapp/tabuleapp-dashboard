import type { LucideIcon } from "lucide-react"

interface PageHeaderProps {
  icon: LucideIcon
  title: string
  description: string
  children?: React.ReactNode
}

export function PageHeader({ icon: Icon, title, description, children }: PageHeaderProps) {
  return (
    <div className="px-4 pb-6 pt-20 sm:px-6 lg:pt-6 border-b border-[#00FFE5]/10 bg-[#030a14]/20 backdrop-blur-md sticky top-0 z-30">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="p-2 lg:p-3 rounded-xl bg-[#00FFE5]/10 glow-teal">
            <Icon className="w-5 h-5 lg:w-6 lg:h-6 text-[#00FFE5]" />
          </div>
          <div>
            <h1 className="text-xl lg:text-2xl font-bold text-[#e8eef5]">{title}</h1>
            <p className="text-xs lg:text-sm text-[#7D8A99]">{description}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">{children}</div>
      </div>
    </div>
  )
}
