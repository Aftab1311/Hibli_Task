import type { User } from "@/hooks/useUsers";
import UserStatusFilter from "./UserStatusFilter";

interface Props {
  users: User[];
}

export default function UsersTable({ users }: Props) {  
  const displayId = (id: any) => {
    if (typeof id === 'string') {
      return id.slice(0, 8) ;
    }
    if (typeof id === 'number') {
      return id.toString().slice(0, 8);
    }
    return 'N/A';
  };

  const isEmailVerified = (user: User) => {
    return user.hasOwnProperty('emailVerified') ? user.emailVerified : true;
  };

  const getAccountType = (user: User) => {
    return user.account?.type || 'Standard';
  };

  return (
    <div className="tw:bg-white tw:rounded-xl tw:shadow-lg tw:border tw:border-gray-100 tw:overflow-hidden">
      <div className="tw:px-6 tw:py-4 tw:border-b tw:border-gray-100 tw:flex tw:justify-between tw:items-center">
        <div>
          <h2 className="tw:text-xl tw:font-semibold tw:text-gray-800">Users</h2>
          <p className="tw:text-sm tw:text-gray-600 tw:mt-1">
            {users.length} user{users.length !== 1 ? 's' : ''} found
          </p>
        </div>
        <div className="tw:flex tw:items-center tw:gap-4">
          <UserStatusFilter />
        </div>
      </div>

      <div className="tw:overflow-x-auto">
        <table className="tw:w-full">
          <thead className="tw:bg-gradient-to-r tw:from-gray-50 tw:to-gray-75">
            <tr>
              <th className="tw:px-6 tw:py-4 tw:text-left tw:text-xs tw:font-semibold tw:text-gray-600 tw:tracking-wide tw:uppercase">
                User
              </th>
              <th className="tw:px-6 tw:py-4 tw:text-left tw:text-xs tw:font-semibold tw:text-gray-600 tw:tracking-wide tw:uppercase">
                Contact
              </th>
              <th className="tw:px-6 tw:py-4 tw:text-left tw:text-xs tw:font-semibold tw:text-gray-600 tw:tracking-wide tw:uppercase">
                Status
              </th>
              <th className="tw:px-6 tw:py-4 tw:text-left tw:text-xs tw:font-semibold tw:text-gray-600 tw:tracking-wide tw:uppercase">
                Location
              </th>
              <th className="tw:px-6 tw:py-4 tw:text-left tw:text-xs tw:font-semibold tw:text-gray-600 tw:tracking-wide tw:uppercase">
                Balance
              </th>
              <th className="tw:px-6 tw:py-4 tw:text-left tw:text-xs tw:font-semibold tw:text-gray-600 tw:tracking-wide tw:uppercase">
                Member Since
              </th>
            </tr>
          </thead>

          <tbody className="tw:divide-y tw:divide-gray-100">
            {users?.map((u) => (
              <tr 
                key={u.id} 
                className="tw:transition-all tw:duration-200 hover:tw:bg-gray-50 tw:group"
              >
                {/* User Info */}
                <td className="tw:px-6 tw:py-4">
                  <div className="tw:flex tw:items-center">
                    <div className="tw:flex-shrink-0 tw:w-10 tw:h-10 tw:bg-gradient-to-br tw:from-blue-500 tw:to-purple-600 tw:rounded-full tw:flex tw:items-center tw:justify-center tw:text-white tw:font-semibold tw:text-sm tw:shadow-md">
                      {u.firstName?.[0]}{u.lastName?.[0]}
                    </div>
                    <div className="tw:ml-4">
                      <div className="tw:text-sm tw:font-medium tw:text-gray-900 tw:group-hover:tw:text-blue-600 tw:transition-colors">
                        {u.firstName} {u.lastName}
                      </div>
                      <div className="tw:text-xs tw:text-gray-500">
                        ID: {displayId(u.id)}
                      </div>
                    </div>
                  </div>
                </td>

                {/* Email */}
                <td className="tw:px-6 tw:py-4">
                  <div className="tw:text-sm tw:text-gray-900">{u.email}</div>
                  <div className="tw:text-xs tw:text-gray-500 tw:mt-1">
                    {isEmailVerified(u) ? 'Verified' : 'Unverified'}
                  </div>
                </td>

                {/* Status Pill */}
                <td className="tw:px-6 tw:py-4">
                  <span
                    className={`tw:inline-flex tw:items-center tw:px-2.5 tw:py-1 tw:rounded-full tw:text-xs tw:font-medium tw:shadow-sm tw:transition-all ${
                      u.status === "active"
                        ? "tw:bg-green-100 tw:text-green-800 tw:ring-1 tw:ring-green-300"
                        : u.status === "inactive"
                        ? "tw:bg-gray-100 tw:text-gray-800 tw:ring-1 tw:ring-gray-300"
                        : u.status === "pending"
                        ? "tw:bg-yellow-100 tw:text-yellow-800 tw:ring-1 tw:ring-yellow-300"
                        : "tw:bg-red-100 tw:text-red-800 tw:ring-1 tw:ring-red-300"
                    }`}
                  >
                    <span 
                      className={`tw:w-1.5 tw:h-1.5 tw:rounded-full tw:mr-1.5 ${
                        u.status === "active" ? "tw:bg-green-500" :
                        u.status === "inactive" ? "tw:bg-gray-500" :
                        u.status === "pending" ? "tw:bg-yellow-500" : "tw:bg-red-500"
                      }`}
                    ></span>
                    {u.status ? u.status.charAt(0).toUpperCase() + u.status.slice(1) : 'Unknown'}
                  </span>
                </td>

                {/* Address */}
                <td className="tw:px-6 tw:py-4">
                  <div className="tw:text-sm tw:text-gray-900 tw:font-medium">
                    {u.address?.city || 'N/A'}
                  </div>
                  <div className="tw:text-xs tw:text-gray-500 tw:mt-1">
                    {u.address?.street || 'No address'}, {u.address?.country || 'N/A'}
                  </div>
                </td>

                {/* Balance */}
                <td className="tw:px-6 tw:py-4">
                  <div className={`tw:text-sm tw:font-semibold ${
                    u.account?.balance >= 0 
                      ? 'tw:text-green-700' 
                      : 'tw:text-red-700'
                  }`}>
                    {u.account?.balance >= 0 ? '+' : ''}{u.account?.balance?.toFixed(2) || '0.00'} 
                    <span className="tw:text-gray-600 tw:text-xs tw:ml-1">
                      {u.account?.currency || 'USD'}
                    </span>
                  </div>
                  <div className="tw:text-xs tw:text-gray-500 tw:mt-1">
                    Account • {getAccountType(u)}
                  </div>
                </td>

                {/* Created Date */}
                <td className="tw:px-6 tw:py-4">
                  <div className="tw:text-sm tw:text-gray-900 tw:font-medium">
                    {u.createdAt ? new Date(u.createdAt).toLocaleDateString("en-GB", {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric'
                    }) : 'N/A'}
                  </div>
                  <div className="tw:text-xs tw:text-gray-500 tw:mt-1">
                    {u.createdAt ? new Date(u.createdAt).toLocaleTimeString("en-GB", {
                      hour: '2-digit',
                      minute: '2-digit'
                    }) : ''}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Empty State */}
      {users.length === 0 && (
        <div className="tw:text-center tw:py-12">
          <div className="tw:text-gray-400 tw:mb-4">
            <svg className="tw:w-16 tw:h-16 tw:mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
            </svg>
          </div>
          <h3 className="tw:text-lg tw:font-medium tw:text-gray-900 tw:mb-2">Loading Users</h3>
          <p className="tw:text-gray-500">Wait while Loading</p>
        </div>
      )}
    </div>
  );
}