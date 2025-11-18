import { useUsers } from "@/hooks/useUsers";
import { Link } from "@tanstack/react-router";
import { DoubleRightOutlined } from "@ant-design/icons";

interface LastActiveUsersProps {
  isLoading?: boolean;
}

export default function LastActiveUsers({ isLoading = false }: LastActiveUsersProps) {
  const { data, isLoading: usersLoading } = useUsers(1, 100, "all");

  const loading = isLoading || usersLoading;

  if (loading) {
    return (
      <div className="tw:bg-white tw:rounded-xl tw:shadow-sm">
        <div className="tw:flex tw:items-center tw:justify-between tw:p-5 tw:border-b tw:border-gray-200">
          <div className="tw:h-5 tw:bg-gray-200 tw:rounded tw:w-32 tw:animate-pulse"></div>
          <div className="tw:h-4 tw:bg-gray-200 tw:rounded tw:w-16 tw:animate-pulse"></div>
        </div>

        <div className="tw:p-5">
          {[1, 2, 3, 4, 5].map((item, index) => (
            <div key={item}>
              <div className="tw:flex tw:items-center tw:justify-between tw:py-4">
                <div className="tw:flex tw:items-center tw:gap-4">
                  <div className="tw:w-10 tw:h-10 tw:rounded-full tw:bg-gray-200 tw:animate-pulse"></div>
                  <div>
                    <div className="tw:h-4 tw:bg-gray-200 tw:rounded tw:w-24 tw:mb-2 tw:animate-pulse"></div>
                    <div className="tw:h-3 tw:bg-gray-200 tw:rounded tw:w-32 tw:animate-pulse"></div>
                  </div>
                </div>

                <div className="tw:h-3 tw:bg-gray-200 tw:rounded tw:w-16 tw:animate-pulse"></div>
              </div>

              {index < 4 && (
                <hr className="tw:border-gray-200" />
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  const users = data?.items ?? [];

  const activeUsers = users
    .filter((u) => u.status === "active")
    .sort((a, b) => {
      const da = new Date(a.updatedAt ?? a.createdAt).getTime();
      const db = new Date(b.updatedAt ?? b.createdAt).getTime();
      return db - da; 
    })
    .slice(0, 5);

  return (
    <div className="tw:bg-white tw:rounded-xl tw:shadow-sm">
      {/* Header */}
      <div className="tw:flex tw:items-center tw:justify-between tw:p-5 tw:border-b tw:border-gray-200">
        <h2 className="tw:text-gray-800 tw:font-medium">Last active users</h2>

        <Link
          to="/users/list"
          className="tw:text-sm tw:text-blue-500 tw:flex tw:items-center tw:gap-1"
        >
          All users <DoubleRightOutlined className="tw:w-4 tw:h-4" />
        </Link>
      </div>

      {/* List */}
      <div className="tw:p-5">
        {activeUsers.map((u, index) => {
          const initials = `${u.firstName[0]}${u.lastName[0]}`.toUpperCase();
          const date = new Date(u.updatedAt || u.createdAt).toLocaleDateString(
            "en-GB"
          );

          return (
            <div key={u.id}>
              <div className="tw:flex tw:items-center tw:justify-between tw:py-4">
                {/* Avatar + name/email */}
                <div className="tw:flex tw:items-center tw:gap-4">
                  <div className="tw:w-10 tw:h-10 tw:rounded-full tw:bg-orange-400 tw:flex tw:items-center tw:justify-center tw:text-white tw:font-semibold">
                    {initials}
                  </div>

                  <div>
                    <p className="tw:font-medium tw:text-gray-800">
                      {u.firstName} {u.lastName}
                    </p>
                    <p className="tw:text-gray-500 tw:text-sm">{u.email}</p>
                  </div>
                </div>

                {/* Date */}
                <p className="tw:text-gray-500 tw:text-sm">{date}</p>
              </div>

              {/* Divider except last row */}
              {index < activeUsers.length - 1 && (
                <hr className="tw:border-gray-200" />
              )}
            </div>
          );
        })}

        {/* Empty state */}
        {activeUsers.length === 0 && (
          <div className="tw:text-center tw:py-8 tw:text-gray-500">
            No active users found
          </div>
        )}
      </div>
    </div>
  );
}