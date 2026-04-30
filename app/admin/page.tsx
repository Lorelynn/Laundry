"use client";
import { useAppContext } from "../context/AppContext";
import Link from "next/link";

export default function AdminPage() {
  const { listLaundry, hapusCucian, editCucian } = useAppContext();

  return (
    <div style={{ padding: "20px", background: "#f0f0f0", minHeight: "100vh" }}>
      <h1>🛠️ Dashboard Admin</h1>
      <Link href="/">← Kembali ke Halaman Depan</Link>

      <table border={1} style={{ width: "100%", marginTop: "20px", background: "white" }}>
        <thead>
          <tr>
            <th>Nama Pelanggan</th>
            <th>Status</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {listLaundry.map((item) => (
            <tr key={item.id}>
              <td>{item.name}</td>
              <td>{item.status}</td>
              <td>
                <button onClick={() => editCucian(item.id, item.name + " (Selesai)")}>
                  Tandai Selesai
                </button>
                <button onClick={() => hapusCucian(item.id)} style={{ color: "red" }}>
                  Hapus
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}