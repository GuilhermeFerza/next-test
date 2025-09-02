import Link from "next/link";
import Header from "@/components/Global/Header";
export default function Blog() {
  return (
    <>
      <Header />
      blog first page
      <Link href="/blog/1">
        <p>&rarr;</p>
      </Link>
    </>
  );
}
