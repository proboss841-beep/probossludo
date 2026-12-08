import React from "react";
import { Button, Input } from "./ui.jsx";

export default function NameMobileSearch({ q, setQ, search, submitSearch, clearSearch }) {
  return (
    <form role="search" onSubmit={submitSearch} className="mb-3 flex flex-wrap items-end gap-2">
      <Input
        value={q}
        onChange={(event) => setQ(event.target.value)}
        type="search"
        aria-label="Name or mobile number"
        placeholder="Name or mobile number"
      />
      <Button type="submit">Search</Button>
      {(q || search) && <Button type="button" variant="subtle" onClick={clearSearch}>Clear</Button>}
    </form>
  );
}
