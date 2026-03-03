
"use client"
import { useState } from "react"
import { supabase } from "../../lib/supabase"
import Navbar from "../../components/Navbar"

export default function Admin() {
  const [name, setName] = useState("")

  async function addSkater() {
    await supabase.from("skaters").insert({ full_name: name })
    alert("Skater added")
  }

  return (
    <>
      <Navbar />
      <div style={{ padding: 40 }}>
        <h1>Admin</h1>
        <input
          placeholder="Skater Name"
          onChange={(e) => setName(e.target.value)}
        />
        <button onClick={addSkater}>Add</button>
      </div>
    </>
  )
}
