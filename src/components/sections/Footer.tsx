import { contactEmail, waLinkWithMessage } from "@/lib/content";

const links = [
  { label: contactEmail, href: `mailto:${contactEmail}` },
  {
    label: "WhatsApp",
    href: waLinkWithMessage("Vim do site e quero contratar seu serviço"),
    external: true,
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-neutral-100 px-6 py-8 pb-[120px]">
      <div className="mx-auto flex max-w-[960px] flex-wrap items-center justify-between gap-4">
        <p className="m-0 text-sm text-ink-400">
          © {new Date().getFullYear()} Excellere Digital. Todos os direitos reservados.
        </p>
        <nav className="flex flex-wrap items-center gap-x-8 gap-y-2 text-sm">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              {...(link.external ? { target: "_blank", rel: "noreferrer" } : {})}
              className="text-ink-400 hover:text-ink-900"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
