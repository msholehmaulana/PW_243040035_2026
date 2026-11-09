import React, { useState } from 'react';

interface TransaksiBaru {
  id: number;
  keterangan: string;
  nominal: number;
  jenis: 'Pemasukan' | 'Pengeluaran';
}

interface FormTugasProps {
  onTambahTransaksi: (item: TransaksiBaru) => void;
}

export default function FormTugas({ onTambahTransaksi }: FormTugasProps) {
  const [keterangan, setKeterangan] = useState('');
  const [nominal, setNominal] = useState('');
  const [jenis, setJenis] = useState<'Pemasukan' | 'Pengeluaran'>('Pemasukan');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!keterangan || !nominal) return;

    onTambahTransaksi({
      id: Date.now(),
      keterangan,
      nominal: Number(nominal), // Mengubah string menjadi angka sesuai petunjuk tugas
      jenis,
    });

    setKeterangan('');
    setNominal('');
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '20px', display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '350px' }}>
      <div>
        <label style={{ display: 'block', marginBottom: '5px' }}>Keterangan: </label>
        <input
          type="text"
          value={keterangan}
          onChange={(e) => setKeterangan(e.target.value)}
          placeholder="Contoh: Gaji / Belanja"
          required
          style={{ width: '100%', padding: '8px' }}
        />
      </div>
      <div>
        <label style={{ display: 'block', marginBottom: '5px' }}>Nominal: </label>
        <input
          type="number"
          value={nominal}
          onChange={(e) => setNominal(e.target.value)}
          placeholder="Contoh: 50000"
          required
          style={{ width: '100%', padding: '8px' }}
        />
      </div>
      <div>
        <label style={{ display: 'block', marginBottom: '5px' }}>Jenis Transaksi: </label>
        <select 
          value={jenis} 
          onChange={(e) => setJenis(e.target.value as 'Pemasukan' | 'Pengeluaran')}
          style={{ width: '100%', padding: '8px' }}
        >
          <option value="Pemasukan">Pemasukan</option>
          <option value="Pengeluaran">Pengeluaran</option>
        </select>
      </div>
      <button type="submit" style={{ padding: '10px', background: '#007bff', color: 'white', border: 'none', cursor: 'pointer' }}>
        Tambah Transaksi
      </button>
    </form>
  );
}