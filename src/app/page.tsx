import Link from "next/link";

export default function Home() {
  return (
    <main>
      <center><h1>PMF Store</h1></center>
      <br></br>
      <center><h2>Welcome to PMF Store!</h2></center>
    <br></br>
      {/* Navigation */}
      <nav>
        <ul className="list1">
          <center><li><Link href="/shop">Shop</Link></li></center>
          <center><li><Link href="/about">About</Link></li></center>
          <center><li><Link href="/other">Other pages</Link></li></center>
        </ul>
      </nav>
    </main>
  );
}
