import { createFileRoute } from '@tanstack/react-router'
import StatCard from "../../components/StatCard";
import CloudOutlined from '@ant-design/icons/lib/icons/CloudOutlined';
import BulbOutlined from '@ant-design/icons/lib/icons/BulbOutlined';
import PoweroffOutlined from '@ant-design/icons/lib/icons/PoweroffOutlined';
import LastActiveUsers from '@/components/LastActiveUsers';
import { useDashboardStats } from '../../hooks/useDashboardStats';

const Dashboard: React.FunctionComponent = () => {
  const { data: stats, isLoading, error } = useDashboardStats();

  if (error) {
    return (
      <div className="tw:px-20 tw:py-10">
        <div className='tw:p-6 tw:bg-[#ffffff] tw:flex tw:flex-col tw:gap-4 tw:rounded-xl tw:shadow-sm'>
          <h1 className='tw:text-[#8c8c8c] tw:text-base'>Home</h1>
          <p className='tw:text-3xl tw:font-semibold'>Welcome to UserManager</p>
        </div>
        <div className="tw:p-6 tw:bg-red-50 tw:border tw:border-red-200 tw:rounded-xl tw:my-6">
          <p className="tw:text-red-600">Error loading dashboard statistics</p>
        </div>
      </div>
    );
  }

  return (
    <div className="tw:px-20 tw:py-10">
      <div className='tw:p-6 tw:bg-[#ffffff] tw:flex tw:flex-col tw:gap-4 tw:rounded-xl tw:shadow-sm'>
        <h1 className='tw:text-[#8c8c8c] tw:text-base'>Home</h1>
        <p className='tw:text-3xl tw:font-semibold'>Welcome to UserManager</p>
      </div>
      
      {/* Stats Cards Section */}
      <div className="tw:grid tw:grid-cols-3 md:tw:grid-cols-3 tw:gap-4 tw:my-6">
        {isLoading ? (
          [1, 2, 3].map((item) => (
            <div key={item} className="tw:bg-white tw:border tw:border-gray-200 tw:rounded-xl tw:w-full tw:flex tw:flex-col tw:gap-2 tw:shadow-sm tw:animate-pulse">
              <div className='tw:flex tw:flex-col'>
                <div className="tw:flex tw:items-center tw:justify-between tw:px-5 tw:py-2">
                  <div className="tw:h-4 tw:bg-gray-200 tw:rounded tw:w-20"></div>
                  <div className="tw:h-5 tw:bg-gray-200 tw:rounded tw:w-5"></div>
                </div>
                <span className='tw:border-b-2 tw:border-gray-200'></span>
              </div>
              <div className='tw:flex tw:flex-col tw:py-5 tw:gap-2'>
                <div className="tw:h-8 tw:bg-gray-200 tw:rounded tw:w-16 tw:mx-5"></div>
                <div className="tw:h-3 tw:bg-gray-200 tw:rounded tw:w-24 tw:mx-5"></div>
              </div>
            </div>
          ))
        ) : (
          // Actual StatCards when data is loaded
          <>
            <StatCard
              title="Total users"
              value={stats?.totalUsers || 0}
              description="Total registered accounts"
              icon={<CloudOutlined className="tw:w-4 tw:h-4" />}
            />

            <StatCard
              title="Active users"
              value={stats?.activeUsers || 0}
              description="Total active accounts"
              icon={<BulbOutlined className="tw:w-4 tw:h-4" />}
            />

            <StatCard
              title="Inactive users"
              value={stats?.inactiveUsers || 0}
              description="Total inactive accounts"
              icon={<PoweroffOutlined className="tw:w-4 tw:h-4" />}
            />
          </>
        )}
      </div>

      {/* Last Active Users Section */}
      <div>
        <LastActiveUsers isLoading={isLoading} />
      </div>
    </div>
  )
}

export const Route = createFileRoute('/')({
  component: Dashboard,
})