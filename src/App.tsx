import { useState, useEffect } from 'react';
import FormTugas from './Componen/FormTugas';
import ItemTugas from './Componen/ItemTugas';

interface Transaksi {
  id: number;
  keterangan: string;
  nominal: number;
  jenis: 'Pemasukan' | 'Pengeluaran';
  selesai?: boolean;
}

export default function App() {
  // Ketentuan Tugas 3: Data tersimpan di localStorage menggunakan useState initializer
  const [transaksi, setTransaksi] = useState<Transaksi[]>(() => {
    const saved = localStorage.getItem('catatan_keuangan_mini');
    return saved ? JSON.parse(saved) : [];
  });

  // Ketentuan Tugas 1: State untuk filter
  const [filter, setFilter] = useState<'semua' | 'Pemasukan' | 'Pengeluaran'>('semua');

  // Ketentuan Tugas 3: useEffect untuk menyimpan otomatis ke localStorage
  useEffect(() => {
    localStorage.setItem('catatan_keuangan_mini', JSON.stringify(transaksi));
  }, [transaksi]);

  const tambahTransaksi = (itemBaru: Transaksi) => {
    setTransaksi([...transaksi, { ...itemBaru, selesai: false }]);
  };

  const hapusTransaksi = (id: number) => {
    setTransaksi(transaksi.filter((item) => item.id !== id));
  };

  // Ketentuan Tugas 2: Tombol hapus semua/reset ketika ada data
  const resetTransaksi = () => {
    setTransaksi([]);
  };

  // Filter data sebelum map()
  const transaksiTampil = transaksi.filter((item) => {
    if (filter === 'Pemasukan') return item.jenis === 'Pemasukan';
    if (filter === 'Pengeluaran') return item.jenis === 'Pengeluaran';
    return true;
  });

  // Ketentuan Tugas 3: Total saldo dihitung otomatis dari state
  const totalSaldo = transaksi.reduce((acc, curr) => {
    return curr.jenis === 'Pemasukan' ? acc + curr.nominal : acc - curr.nominal;
  }, 0);

  return (
    <div style={{ padding: '30px', fontFamily: 'Arial, sans-serif' }}>
      <h2>Catatan Keuangan Mini</h2>

      {/* Informasi Total Saldo */}
      <div style={{ padding: '15px', background: '#f8f9fa', border: '1px solid #ddd', marginBottom: '20px', maxWidth: '350px', borderRadius: '5px' }}>
        <h3 style={{ margin: 0 }}>Total Saldo: Rp {totalSaldo.toLocaleString()}</h3>
      </div>

      {/* Komponen Formulir */}
      <FormTugas onTambahTransaksi={tambahTransaksi} />

      <hr style={{ margin: '20px 0', maxWidth: '500px' }} />

      {/* Tugas 1: Tombol Filter */}
      <div style={{ marginBottom: '15px', display: 'flex', gap: '8px' }}>
        <button
          onClick={() => setFilter('semua')}
          style={{ padding: '6px 12px', background: filter === 'semua' ? '#007bff' : '#e4e4e4', color: filter === 'semua' ? 'white' : 'black', border: 'none', cursor: 'pointer' }}
        >
          Semua
        </button>
        <button
          onClick={() => setFilter('Pemasukan')}
          style={{ padding: '6px 12px', background: filter === 'Pemasukan' ? '#007bff' : '#e4e4e4', color: filter === 'Pemasukan' ? 'white' : 'black', border: 'none', cursor: 'pointer' }}
        >
          Pemasukan
        </button>
        <button
          onClick={() => setFilter('Pengeluaran')}
          style={{ padding: '6px 12px', background: filter === 'Pengeluaran' ? '#007bff' : '#e4e4e4', color: filter === 'Pengeluaran' ? 'white' : 'black', border: 'none', cursor: 'pointer' }}
        >
          Pengeluaran
        </button>
      </div>

      {/* Tugas 2: Conditional Rendering tombol Hapus (hanya muncul jika ada minimal 1 data) */}
      {transaksi.length > 0 && (
        <button
          onClick={resetTransaksi}
          style={{ marginBottom: '15px', padding: '6px 12px', background: '#dc3545', color: 'white', border: 'none', cursor: 'pointer', borderRadius: '4px' }}
        >
          Hapus Semua Transaksi
        </button>
      )}

      {/* Komponen Daftar Transaksi */}
      <h4>Daftar Transaksi</h4>
      <ItemTugas transaksi={transaksiTampil} onHapus={hapusTransaksi} />
    </div>
  );
}