"use client";

import { useState } from "react";

export default function LoginPage() {
  const [note, setNote] = useState("");

  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col px-4 pt-32 pb-24">
      <h1 className="text-center text-4xl font-black tracking-[-0.03em]">Log in</h1>
      <p className="mt-4 text-center text-gray-600">
        This form is visual only. It does not check a password or contact Button Down.
      </p>
      <form
        className="mt-8 space-y-4 rounded-xl border border-border bg-card p-6"
        onSubmit={(event) => {
          event.preventDefault();
          setNote("Nothing was sent. There is no account on this demo.");
        }}
      >
        <label className="block text-sm font-semibold" htmlFor="email">
          Email
        </label>
        <input id="email" type="email" autoComplete="username" className="w-full rounded-lg border border-border bg-white px-4 py-3" />
        <label className="block text-sm font-semibold" htmlFor="password">
          Password
        </label>
        <input id="password" type="password" autoComplete="current-password" className="w-full rounded-lg border border-border bg-white px-4 py-3" />
        <button type="submit" className="w-full rounded-full bg-brand py-3 font-bold text-white hover:bg-brand-hover">
          Log in
        </button>
        {note ? <p role="status">{note}</p> : null}
      </form>
    </main>
  );
}
