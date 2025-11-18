import { ReactNode, useEffect, useState } from 'react';

interface StatCardProps {
  title: string;
  value: number;
  description: string;
  icon?: ReactNode;
  duration?: number;
}

export default function StatCard({ title, value, description, icon, duration = 2000 }: StatCardProps) {
  const [animatedValue, setAnimatedValue] = useState(0);

  useEffect(() => {
    let start = 0;
    const increment = value / (duration / 16); // 60fps
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setAnimatedValue(value);
        clearInterval(timer);
      } else {
        setAnimatedValue(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [value, duration]);

  return (
    <div className="tw:bg-white tw:border tw:border-gray-200 tw:rounded-xl tw:w-full tw:flex tw:flex-col tw:gap-2 tw:shadow-sm">
      <div className='tw:flex tw:flex-col'>
        <div className="tw:flex tw:items-center tw:justify-between tw:px-5 tw:py-2">
          <h3 className="tw:text-gray-800 tw:font-medium tw:text-sm">{title}</h3>
          {icon && <span className="tw:text-gray-400 tw:text-lg">{icon}</span>}
        </div>
        <span className='tw:border-b-2 tw:border-gray-200'></span>
      </div>

      <div className='tw:flex tw:flex-col tw:py-5 tw:gap-2'>
        <div className="tw:text-3xl tw:px-5 tw:text-gray-900">
          {animatedValue.toLocaleString()}
        </div>
        <p className="tw:text-xs tw:px-5 tw:text-gray-500">{description}</p>
      </div>
    </div>
  );
}