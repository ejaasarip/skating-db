
import Link from "next/link"

export default function Navbar() {
  return (
    <nav style={{ padding: 20, borderBottom: "1px solid #ccc" }}>
      <Link href="/">Home</Link> |{" "}
      <Link href="/skaters">Skaters</Link> |{" "}
      <Link href="/competitions">Competitions</Link> |{" "}
      <Link href="/admin">Admin</Link>
    </nav>
  )
}
