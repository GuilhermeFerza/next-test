import Link from "next/link";
import Header from "@/components/Global/Header";
export default function Blog() {
  return (
    <>
      <Header />
      blog second page
      <Link href="/blog">
        <p>&larr;</p>
      </Link>
    </>
  );
}
