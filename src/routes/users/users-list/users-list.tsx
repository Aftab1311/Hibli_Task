import { createFileRoute, useSearch } from "@tanstack/react-router";
import React from "react";
import { useUsers } from "../../../hooks/useUsers";
import UserStatusFilter from "../../../components/UserStatusFilter";
import UsersTable from "../../../components/UsersTable";
import TablePagination from "../../../components/TablePagination";

const UsersList: React.FunctionComponent = () => {
  const search = useSearch({ from: "/users/list" });

  const page = Number(search.page || 1);
  const status = search.status || "all";
  const pageSize = 10;

  const { data, isLoading, error } = useUsers(page, pageSize, status);

  const users = data?.items ?? [];

  return (
    <div className="tw:px-20 tw:py-10 tw-bg-gray-100 tw-min-h-[calc(100vh-64px)]">
      {/* Loading Overlay - Small indicator that doesn't hide the table */}
      {isLoading && (
        <div className="tw-fixed tw-top-4 tw-right-4 tw-z-50">
          <div className="tw-bg-blue-500 tw-text-white tw-px-4 tw-py-2 tw-rounded-lg tw-shadow-lg tw-flex tw-items-center tw-gap-2">
            <div className="tw-w-4 tw-h-4 tw-border-2 tw-border-white tw-border-t-transparent tw-rounded-full tw-animate-spin"></div>
          </div>
        </div>
      )}

      {/* Error - Small indicator */}
      {error && (
        <div className="tw-fixed tw-top-4 tw-right-4 tw-z-50">
          <div className="tw-bg-red-500 tw-text-white tw-px-4 tw-py-2 tw-rounded-lg tw-shadow-lg">
            <span className="tw-text-sm">Failed to load users</span>
          </div>
        </div>
      )}

      {/* Users Table - Always visible, shows empty state when loading/error */}
      <UsersTable users={users} />

      {/* Pagination - Only show when we have data and not loading */}
      {data && data.pagination && !isLoading && (
        <TablePagination pagination={data.pagination} />
      )}
    </div>
  );
};

export const Route = createFileRoute("/users/list")({
  component: UsersList,
});