export interface box {
  status: boolean
  message: string
  data: Barang[]
}

export interface Barang {
  id: number
  nama_barang: string
  deskripsi: string
  stok: number
  harga: number
  image: string
}
