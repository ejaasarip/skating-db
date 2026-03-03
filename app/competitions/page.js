
"use client"
import { useEffect, useState } from "react"
import { supabase } from "../../lib/supabase"
import Link from "next/link"
import Navbar from "../../components/Navbar"

export default function Competitions() {
  const [competitions, setCompetitions] = useState([])

  useEffect(() => {
    supabase.from("competitions").select("*").then(({ data }) => {
      setCompetitions(data || [])
    })
  }, [])

  return (
    <>
      <Navbar />
      <div style={{ padding: 40 }}>
        <h1>Competitions</h1>
        {competitions.map((c) => (
          <div key={c.id}>
            <Link href={`/competitions/${c.id}`}>{c.name}</Link>
          </div>
        ))}
      </div>
    </>
  )
}
