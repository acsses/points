"use client"
import * as SimpleIcons from '@icons-pack/react-simple-icons';
import * as LucideIcons from 'lucide-react'; // 1. Lucideをインポート

function Icon({ name,size }: { name: string,size?: number}) {
  const IconComponent = Object.entries(SimpleIcons).filter(([key]) => key === name)[0]?.[1] || Object.entries(LucideIcons).filter(([key]) => key === name)[0]?.[1]
  const Component = IconComponent as React.ComponentType<{
              size?: number | string;
              color?: string;
            }>;
  return (
    <div>
      {Component ? <Component size={size} color="black" /> : name}
    </div>
  )
}

export default Icon