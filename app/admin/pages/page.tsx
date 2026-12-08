'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { FiFileText, FiEdit3, FiClock, FiActivity } from 'react-icons/fi';

export default function AdminDashboard() {
  const router = useRouter();
  const [stats, setStats] = useState({
    totalHalaman: 0,
    totalMenu: 0,
    lastUpdated: '-',
  });

  useEffect(() => {
    Promise.all([
      fetch('/api/pages').then(res => res.json()),
      fetch('/api/menu').then(res => res.json())
    ]).then(([pagesData, menuData]) => {
      setStats({
        totalHalaman: Object.keys(pagesData).length,
        totalMenu: Array.isArray(menuData) ? menuData.length : 0,
        lastUpdated: new Date().toLocaleTimeString('id-ID'),
      });
    }).catch(err => console.error("Gagal memuat statistik:", err));
  }, []);

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-800">Dashboard Admin PPID</h1>
        <p className="text-slate-500">Selamat datang! Berikut adalah ringkasan website Anda hari ini.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200 text-center">
          <div className="flex justify-center mb-3 text-blue-500">
            <FiFileText size={32} />
          </div>
          <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1">Total Halaman</h3>
          <p className="text-3xl font-bold text-slate-800">{stats.totalHalaman}</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200 text-center">
          <div className="flex justify-center mb-3 text-green-500">
            <FiActivity size={32} />
          </div>
          <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1">Menu Navigasi</h3>
          <p className="text-3xl font-bold text-slate-800">{stats.totalMenu}</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200 text-center">
          <div className="flex justify-center mb-3 text-orange-500">
            <FiClock size={32} />
          </div>
          <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1">Waktu Akses</h3>
          <p className="text-xl font-bold text-slate-800 mt-2">{stats.lastUpdated}</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
        <h2 className="text-lg font-bold text-slate-800 mb-4">Akses Cepat</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          <Link 
            href="/admin/profil" 
            className="flex items-center gap-4 p-4 rounded-lg border border-slate-200 hover:border-blue-400 hover:bg-blue-50 transition group"
          >
            <div className="bg-blue-100 text-blue-600 p-3 rounded-full group-hover:bg-blue-600 group-hover:text-white transition">
              <FiEdit3 size={24} />
            </div>
            <div>
              <h3 className="font-bold text-slate-800">Pengaturan Halaman</h3>
              <p className="text-sm text-slate-500">Ubah Halaman</p>
            </div>
          </Link>

          <Link 
            href="/" 
            target="_blank"
            className="flex items-center gap-4 p-4 rounded-lg border border-slate-200 hover:border-green-400 hover:bg-green-50 transition group"
          >
            <div className="bg-green-100 text-green-600 p-3 rounded-full group-hover:bg-green-600 group-hover:text-white transition">
              <FiActivity size={24} />
            </div>
            <div>
              <h3 className="font-bold text-slate-800">Lihat Website Publik</h3>
              <p className="text-sm text-slate-500">Buka tampilan website seperti yang dilihat pengunjung.</p>
            </div>
          </Link>

        </div>
      </div>
    </div>
  );
}