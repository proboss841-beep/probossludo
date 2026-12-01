import { useState } from "react";

export function useAdminUserSearch(resetPage = () => {}) {
  const [q, setQ] = useState("");
  const [search, setSearch] = useState("");

  function submitSearch(event) {
    event.preventDefault();
    resetPage();
    setSearch(q.trim());
  }

  function clearSearch() {
    setQ("");
    setSearch("");
    resetPage();
  }

  return { q, setQ, search, submitSearch, clearSearch };
}
