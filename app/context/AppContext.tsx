"use client";
import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface LaundryItem {
  id: number;
  name: string;
  status: string;
}

interface AppContextType {
  listLaundry: LaundryItem[];
  tambahCucian: (nama: string) => void;
  hapusCucian: (id: number) => void;
  editCucian: (id: number, namaBaru: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppWrapper({ children }: { children: ReactNode }) {
  const [listLaundry, setListLaundry] = useState<LaundryItem[]>([]);

  useEffect(() => {
    const dataTersimpan = localStorage.getItem("laundry_db");
    if (dataTersimpan) setListLaundry(JSON.parse(dataTersimpan));
  }, []);

  useEffect(() => {
    localStorage.setItem("laundry_db", JSON.stringify(listLaundry));
  }, [listLaundry]);

  const tambahCucian = (nama: string) => {
    const dataBaru = { id: Date.now(), name: nama, status: "Proses" };
    setListLaundry([...listLaundry, dataBaru]);
  };

  const hapusCucian = (id: number) => {
    setListLaundry(listLaundry.filter((item) => item.id !== id));
  };

  const editCucian = (id: number, namaBaru: string) => {
    setListLaundry(listLaundry.map((item) => 
      item.id === id ? { ...item, name: namaBaru } : item
    ));
  };

  return (
    <AppContext.Provider value={{ listLaundry, tambahCucian, hapusCucian, editCucian }}>
      {children}
    </AppContext.Provider>
  );
}

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useAppContext must be used within AppWrapper");
  return context;
};