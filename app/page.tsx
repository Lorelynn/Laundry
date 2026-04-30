"use client";
import { useState } from "react";
import { useAppContext } from "./context/AppContext";
import Link from "next/link";

export default function PelangganPage() {
  const { listLaundry, tambahCucian } = useAppContext();
  const [nama, setNama] = useState("");

  return (
    <div style={{ padding: "20px" }}>
      <h1>🧺 Mau Laundry?</h1>
      <Link href="/admin">Pergi ke Dashboard Admin →</Link>

      <form onSubmit={(e) => { e.preventDefault(); tambahCucian(nama); setNama(""); }}>
        <input 
          placeholder="Nama kamu..." 
          value={nama} 
          onChange={(e) => setNama(e.target.value)} 
        />
        <button type="submit">Kirim Cucian</button>
      </form>

      <h3>Status Cucian Saat Ini:</h3>
      {listLaundry.map(item => (
        <p key={item.id}>{item.name}: <b>{item.status}</b></p>
      ))}
    </div>
  );
}