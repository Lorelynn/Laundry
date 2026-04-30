import { useState } from "react";
import { useAppContext } from "../context/AppContext";
import styles from "../styles/Laundry.module.css";

export default function Home() {
  const { listLaundry, tambahCucian, hapusCucian, editCucian } = useAppContext();

  const [inputNama, setInputNama] = useState("");
  const [idEdit, setIdEdit] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputNama.trim() === "") return;

    if (idEdit) {
      editCucian(idEdit, inputNama);
      setIdEdit(null);
    } else {
      tambahCucian(inputNama);
    }
    
    setInputNama("");
  };

  const pilihEdit = (item) => {
    setIdEdit(item.id);
    setInputNama(item.name);
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>🧺 Laundry List</h1>

      <form onSubmit={handleSubmit} className={styles.form}>
        <input
          type="text"
          placeholder="Nama Pelanggan..."
          value={inputNama}
          onChange={(e) => setInputNama(e.target.value)}
          className={styles.input}
        />
        <button type="submit" className={styles.btnSubmit}>
          {idEdit ? "Simpan Perubahan" : "Tambah Antrean"}
        </button>
      </form>

      <div className={styles.listContainer}>
        {listLaundry.length === 0 ? (
          <p style={{ textAlign: "center", color: "#888" }}>Belum ada antrean.</p>
        ) : (
          listLaundry.map((item) => (
            <div key={item.id} className={styles.card}>
              <div className={styles.info}>
                <span className={styles.customerName}>{item.name}</span>
                <span className={styles.statusBadge}>{item.status}</span>
              </div>
              
              <div className={styles.actions}>
                <button 
                  onClick={() => pilihEdit(item)} 
                  className={styles.btnEdit}
                >
                  ✏️ Edit
                </button>
                <button 
                  onClick={() => hapusCucian(item.id)} 
                  className={styles.btnDelete}
                >
                  🗑️ Hapus
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}