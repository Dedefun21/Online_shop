"use client"

import { useState } from "react"
import { toast } from "sonner";
import { getcookie } from "@/lib/cookie"
import { useRouter } from "next/navigation" 

const Addbarang = () => {
    const [namaBarang, setNamaBarang] = useState("");
    const [deskripsi, setDeskripsi] = useState("");
    const [harga, setHarga] = useState(0);
    const [stok, setStok] = useState(0);
    const [gambar, setGambar] = useState<File | null>(null);
    const route = useRouter()

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        try {
            const formData = new FormData();
            formData.append("nama_barang", namaBarang);
            formData.append("deskripsi", deskripsi);
            formData.append("harga", harga.toString());
            formData.append("stok", stok.toString());
            if (gambar) {
                formData.append("image", gambar || new File([], ""));
            }

            const res = await fetch(`${process.env.NEXT_PUBLIC_Base_URL}/admin/insertbarang`, {
                method: `POST`,
                body: formData,
                headers: {
                    "authorization": `Bearer ${await getcookie("token")}`
                },
            });

            const data = await res.json();
            console.log(data);

            if (!data.status) {
                toast("Gagal menambahkan barang.", { className: "bg-red-500 text-black" });
            } else {
                toast("Barang berhasil ditambahkan!", { className: "bg-green-500 text-black" });
                route.push("/admin/product")
            }
        } catch (error) {
            console.error("Error menambahkan barang:", error);
            toast("Terjadi kesalahan.", { className: "bg-red-500 text-black" });
        }
    }

    return (
        <div className="p-4">
            <form onSubmit={handleSubmit} className="w-full md:w-1/2 mx-auto">
                {/* nama barang */}
                <div className="flex flex-col gap-2">
                    <label htmlFor="">nama barang</label>
                    <input type="text" name="nama barang" className="border border-gray-300 rounded-md p-2"
                        value={namaBarang} onChange={(e) => setNamaBarang(e.target.value)}
                    />
                </div>
                {/* deskripsi */}
                <div className="flex flex-col gap-2">
                    <label htmlFor="">deskripsi</label>
                    <input type="text" name="deskripsi" className="border border-gray-300 rounded-md p-2"
                        value={deskripsi} onChange={(e) => setDeskripsi(e.target.value)}
                    />
                </div>
                {/* harga */}
                <div className="flex flex-col gap-2">
                    <label htmlFor="">harga</label>
                    <input type="text" name="harga" className="border border-gray-300 rounded-md p-2"
                        value={harga} onChange={(e) => setHarga(Number(e.target.value))}
                    />
                </div>
                {/* stok */}
                <div className="flex flex-col gap-2">
                    <label htmlFor="">stok tersedia</label>
                    <input type="text" name="stok tersedia" className="border border-gray-300 rounded-md p-2"
                        value={stok} onChange={(e) => setStok(Number(e.target.value))}
                    />
                </div>
                {/* gambar */}
                <div className="flex flex-col gap-2">
                    <label htmlFor="">gambar:</label>
                    <input type="file" className="border border-gray-300 rounded-md p-2"
                        onChange={(e) => setGambar(e.target.files?.[0] || null)}
                    />
                </div>

                {/* Tombol kirim */}

                <button type="submit" className="bg-green-600 text-white py-2 px-4 mt-6 ">
                    Tambah barang
                </button>
            </form>

        </div>

    )
}

export default Addbarang