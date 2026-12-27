import { notFound } from "next/navigation";

/** Catches unknown URLs inside a language so they get the localized 404 page. */
export default function CatchAll() {
  notFound();
}
