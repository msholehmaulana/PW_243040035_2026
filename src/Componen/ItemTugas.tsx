import React from 'react';

interface Transaksi {
  id: number;
  keterangan: string;
  nominal: number;
  jenis: 'Pemasukan' | 'Pengeluaran';
}

interface ItemTugasProps {
  transaksi: Transaksi[];
  onHapus: (id: number) => void;
}

export default function ItemTugas({ transaksi, onHapus }: ItemTugasProps) {
  // Ketentuan: Pesan khusus jika belum ada transaksi
  if (transaksi.length === 0) {
    return <p style={{ fontStyle: 'italic', color: '#666' }}>Belum ada transaksi tercatat.</p>;
  }

  return (
    <ul style={{ listStyleType: 'none', padding: 0, maxWidth: '500px' }}>
      {transaksi.map((item) => (
        <li
          key={item.id}
          style={{
            padding: '10px',
            margin: '8px 0',
            border: '1px solid #ccc',
            borderRadius: '4px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            // Ketentuan: Pemasukan berwarna hijau, pengeluaran berwarna merah
            color: item.jenis === 'Pemasukan' ? '#28a745' : '#dc3545',
            fontWeight: 'bold',
          }}
        >
          <span>
            {item.keterangan} - Rp {item.nominal.toLocaleString()} <span style={{ fontSize: '0.85em', opacity: 0.8 }}>({item.jenis})</span>
          </span>
          <button 
            onClick={() => onHapus(item.id)} 
            style={{ background: '#dc3545', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '3px', cursor: 'pointer' }}
          >
            Hapus
          </button>
        </li>
      ))}
    </ul>
  );
}