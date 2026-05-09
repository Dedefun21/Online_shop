import { getcookie } from "@/lib/cookie";
import { Barang } from "@/lib/data/admin";
import CardBarang from "@/components/card";


// memanggil loading data product

async function getbarang(): Promise<Barang[]> {
   try{
     const url = `${process.env.NEXT_PUBLIC_Base_URL}/admin/getbarang`
     const response = await fetch(url,
        {
            method: `GET`,
            headers: {
                "content-type": `application/json`,
                'Authorization': `Bearer ${await getcookie('token')}`
            }
        }
     )
     const responData = await response.json()
     if(!response.ok) {
        return []
     }
     return responData?.data as Barang[]
    
   } catch (error) {
     console.log(error)
     return[]
   }
}

export default async function productPage() {
    const produk = await getbarang()
    return (
        <>
        <div className="w-full p-3">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
                {
                    produk.map(item => (
                        <CardBarang
                            key={item.id}
                            name={item.nama_barang}
                            deskripsi={item.deskripsi}
                            harga={item.harga}
                            stok={item.stok}
                            image={item.image}
                        />
                    ))
                }
            </div>
        </div>
        </>
    )
}