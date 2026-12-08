"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CreateMenuPage() {
  const router = useRouter();
  const [label, setLabel] = useState("");
  const [href, setHref] = useState("/");
  const [saving, setSaving] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/menu");
      const list = await res.json();
      const newItem = { id: `menu-${Date.now()}`, label, href, children: [] };
      const updated = Array.isArray(list) ? [...list, newItem] : [newItem];
      const save = await fetch("/api/menu", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updated),
      });
      if (save.ok) router.push("/admin/menu");
      else alert("Gagal menyimpan menu.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-lg">
      <h1 className="mb-4 text-2xl font-bold">Tambah Menu</h1>
      <form onSubmit={submit} className="space-y-4">
        <input value={label} onChange={(e) => setLabel(e.target.value)} required placeholder="Label menu"
          className="w-full rounded border border-slate-300 px-3 py-2 text-sm" />
        <input value={href} onChange={(e) => setHref(e.target.value)} required placeholder="Link (mis. /profil)"
          className="w-full rounded border border-slate-300 px-3 py-2 text-sm" />
        <button disabled={saving} className="rounded bg-blue-700 px-4 py-2 text-sm text-white hover:bg-blue-800 disabled:opacity-50">
          {saving ? "Menyimpan..." : "Simpan"}
        </button>
      </form>
    </div>
  );
}