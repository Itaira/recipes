import Link from "next/link";
import Plate from "@/components/Plate";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-[1312px] flex-col items-start gap-8 px-5 py-16 md:flex-row md:items-center md:gap-16 md:px-10 md:py-24">
      <Plate alt="צלחת ריקה" caption="צלחת ריקה" pendingLabel={false} size="clamp(200px, 26vw, 320px)" sizes="320px" />
      <div>
        <h1 className="font-serif text-[clamp(2.4rem,5vw,4rem)] leading-tight font-bold text-cobalt">המתכון הזה לא נמצא</h1>
        <Link href="/" className="btn btn-primary mt-6">
          חזרה לכל המתכונים
        </Link>
      </div>
    </section>
  );
}
