
"use client"
import { useEffect, useState } from "react"
import { supabase } from "../../lib/supabase"
import Link from "next/link"
import Navbar from "../../components/Navbar"

export default function Skaters() {
  const [skaters, setSkaters] = useState([])

  useEffect(() => {
    supabase.from("skaters").select("*").then(({ data }) => {
      setSkaters(data || [])
    })
  }, [])

  return (
    <>
      <Navbar />
      <div style={{ padding: 40 }}>
        <h1>Skaters</h1>
        {skaters.map((s) => (
          <div key={s.id}>
            <Link href={`/skaters/${s.id}`}>{s.full_name}</Link>
          </div>
        ))}
      </div>
    </>
  )
}
