import Header from "@/components/Global/Header.tsx";
import Footer from "@/components/Global/Footer.tsx";
import Banner from "../../public/assets/banner.jpg";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <Header />
      <div className="h-96 w-full relative after:bg-gray-900/50 after:absolute after:inset-0 after:content-['']">
        <Image className="object-cover h-full " src={Banner} alt="Banner" />
      </div>
      <section id="start" className="flex justify-center flex-col p-8">
        <div>
          <h1 className="text-7xl text-cyan-300">A New Place</h1>
          <h2 className="text-5xl">a new history</h2>
        </div>
      </section>
      <hr />
      <section id="bsn" className="flex flex-col p-8 gap-8">
        <h1 className="text-3xl text-cyan-200 font-bold">
          Uma Primeira Sessao interessante
        </h1>
        <div className="flex justify-around gap-40">
          <div className="w-[50%]">
            <h3 className="text-2xl">The Beggining of Something New</h3>
            <p className="mt-2">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Dicta
              voluptas, totam, veritatis ullam aperiam nobis quibusdam in,
              obcaecati expedita unde fuga eum. Ad earum cupiditate, adipisci
              recusandae esse corrupti magnam! Lorem ipsum dolor sit amet
              consectetur adipisicing elit. Animi distinctio suscipit sit ullam
              quasi, magnam optio omnis laboriosam doloribus, quas voluptates
              labore, nam explicabo quam iure ipsa fugit possimus sed!
            </p>
          </div>
          <div className="w-[50%]">
            <h3 className="text-2xl">
              Even When We Can&apos;t Find Someone Special
            </h3>
            <p className="mt-2">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Dicta
              voluptas, totam, veritatis ullam aperiam nobis quibusdam in,
              obcaecati expedita unde fuga eum. Ad earum cupiditate, adipisci
              recusandae esse corrupti magnam! Lorem, ipsum dolor sit amet
              consectetur adipisicing elit. Excepturi laudantium hic earum
              consectetur dignissimos suscipit laboriosam, molestias dolorem
              repellendus sint aut deserunt ad repudiandae dolore saepe
              nesciunt, soluta laborum. Quas?
            </p>
          </div>
        </div>
      </section>
      <section id="start">
        <div></div>
      </section>
      <Footer />
    </div>
  );
}
