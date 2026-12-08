"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

type Child = { id: string; label: string; href: string };
type MenuItem = { id: string; label: string; href: string; children?: Child[] };

export default function EditMenuPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [menu, setMenu] = useState<MenuItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch("/api/menu", { cache: "no-store" })
      .then((r) => r.json())
      .then((list: MenuItem[]) => {
        setMenu(list.find((m) => m.id === id) ?? null);
      })
      .finally(() => setLoading(false));
  }, [id]);

  const updateChild = (ci: number, field: "label" | "href", value: string) => {
    if (!menu?.children) return;
    const next = [...menu.children];
    next[ci] = { ...next[ci], [field]: value };
    setMenu({ ...menu, children: next });
  };

  const addChild = () => {
    if (!menu) return;
    setMenu({
      ...menu,
      children: [
        ...(menu.children ?? []),
        { id: `sub-${Date.now()}`, label: "Submenu Baru", href: "/" },
      ],
    });
  };

  const removeChild = (ci: number) => {
    if (!menu?.children) return;
    setMenu({ ...menu, children: menu.children.filter((_, i) => i !== ci) });
  };

  const save = async () => {
    if (!menu) return;
    setSaving(true);
    try {
      const res = await fetch("/api/menu");
      const list: MenuItem[] = await res.json();
      const updated = list.map((m) => (m.id === menu.id ? menu : m));
      await fetch("/api/menu", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updated),
      });
      router.push("/admin/menu");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p>Memuat...</p>;
  if (!menu) return <p>Menu tidak ditemukan.</p>;

  return (
    <div className="max-w-2xl">
      <h1 className="mb-4 text-2xl font-bold">Edit Menu</h1>
      <div className="space-y-4">
        <input value={menu.label} onChange={(e) => setMenu({ ...menu, label: e.target.value })}
          className="w-full rounded border px-3 py-2 text-sm" placeholder="Label" />
        <input value={menu.href} onChange={(e) => setMenu({ ...menu, href: e.target.value })}
          className="w-full rounded border px-3 py-2 text-sm" placeholder="Link" />

        <div className="rounded border p-3">
          <div className="mb-2 flex items-center justify-between">
            <p className="text-sm font-semibold">Submenu</p>
            <button onClick={addChild} className="rounded bg-slate-200 px-3 py-1 text-xs">+ Tambah</button>
          </div>
          {(menu.children ?? []).map((c, ci) => (
            <div key={c.id} className="mb-2 flex gap-2">
              <input value={c.label} onChange={(e) => updateChild(ci, "label", e.target.value)}
                className="flex-1 rounded border px-2 py-1 text-sm" />
              <input value={c.href} onChange={(e) => updateChild(ci, "href", e.target.value)}
                className="flex-1 rounded border px-2 py-1 text-sm" />
              <button onClick={() => removeChild(ci)} className="rounded bg-red-100 px-2 py-1 text-xs text-red-700">Hapus</button>
            </div>
          ))}
        </div>

        <button onClick={save} disabled={saving}
          className="rounded bg-blue-700 px-4 py-2 text-sm text-white hover:bg-blue-800 disabled:opacity-50">
          {saving ? "Menyimpan..." : "Simpan"}
        </button>
      </div>
    </div>
  );
}