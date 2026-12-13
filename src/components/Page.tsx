import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import { ListenButton } from "./ListenButton";

/**
 * One thing per screen: a way back, a title, a short written line and,
 * when there is something to hear, the Listen option right at the top.
 */
export function Page({
  back,
  backLabel,
  title,
  text,
  listen,
  children,
}: {
  back: "/" | "/calm" | "/cards";
  backLabel: string;
  title: string;
  text?: string;
  listen?: { id: string; lines: string[]; label?: string };
  children?: ReactNode;
}) {
  return (
    <main className="mx-auto flex min-h-0 w-full max-w-xl flex-1 flex-col gap-4 px-4 pt-4 pb-5">
      <Link
        to={back}
        className="inline-flex min-h-11 items-center gap-2 self-start rounded-xl pr-3 text-base text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-5 shrink-0" aria-hidden />
        {backLabel}
      </Link>
      <header>
        <h1 className="text-3xl leading-tight font-semibold text-balance">{title}</h1>
        {text && <p className="mt-2 text-lg text-muted-foreground">{text}</p>}
      </header>
      {listen && <ListenButton id={listen.id} lines={listen.lines} label={listen.label ?? "Listen"} />}
      {children}
    </main>
  );
}
