
"use client"
import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import { supabase } from "../../../lib/supabase"
import Navbar from "../../../components/Navbar"

export default function SkaterProfile() {
  const { id } = useParams()
  const [skater, setSkater] = useState(null)

  useEffect(() => {
    if (id) {
      supabase.from("skaters")
        .select("*")
        .eq("id", id)
        .single()
        .then(({ data }) => setSkater(data))
    }
  }, [id])

  if (!skater) return <p>Loading...</p>

  return (
    <>
      <Navbar />
      <div style={{ padding: 40 }}>
        <h1>{skater.full_name}</h1>
        <p>Country: {skater.country}</p>
        <p>Coach: {skater.coach}</p>
        <p>{skater.bio}</p>
      </div>
    </>
  )
}
