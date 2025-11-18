import { useSearch } from "@tanstack/react-router";

export default function UserStatusFilter() {
  const search = useSearch({ from: "/users/list" });
  const current = search.status || "all";

  function updateStatus(s: string) {
    const params = new URLSearchParams(window.location.search);
    params.set("status", s);
    params.set("page", "1");
    window.history.replaceState({}, "", `?${params.toString()}`);
    window.dispatchEvent(new Event("popstate"));
  }

  return (
    <select
      className="tw:border tw:rounded-lg tw:px-3 tw:py-2 tw:text-sm tw:bg-white"
      value={current}
      onChange={(e) => updateStatus(e.target.value)}
    >
      <option value="all">All</option>
      <option value="active">Active</option>
      <option value="inactive">Inactive</option>
      <option value="pending">Pending</option>
    </select>
  );
}
