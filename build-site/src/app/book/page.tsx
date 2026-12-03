import { Suspense } from "react";
import { BookForm } from "@/components/book-form";

export const metadata={title:"Book a Website Project",description:"Enquire about a website, booking page or e-commerce launch. Confirm scope and payment details before you start."};
export default function BookPage(){return <Suspense fallback={<div className="container py-20">Loading booking form…</div>}><BookForm/></Suspense>}
