import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page-body">
      <div className="wrap prose">
        <p className="kicker">The Property Project</p>
        <h1>We cannot find that page</h1>
        <p>
          <Link href="/">Back to the home page</Link>
        </p>
      </div>
    </div>
  );
}
