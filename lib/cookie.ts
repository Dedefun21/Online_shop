"use server"

import { cookies } from "next/headers"

export async function setcookie(
    label: string,
    value: string,

) {
    (await cookies(

    )).set(label, value, { httpOnly: true, maxAge: 60 * 60 * 24 * 30 })
}

export async function getcookie(label: string){

    return (await cookies()).get(label)?.value || ""
}

export async function deletecookie(label: string) {
    (await cookies()).delete(label)
}

export async function parseResponseMessage (msg: any) {
    if (!msg) return "";
    return typeof msg === "string" 
    ? msg: Object.values(msg).join(",")
}