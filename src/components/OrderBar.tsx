import Link from "next/link";
import { site } from "@/data/site";

/**
 * Persistent action bar on mobile, where most restaurant traffic lands: the
 * two things people came for, calling and the menu. It used to turn into a
 * "View order" bar once there was a nut order in the cart. There is no cart
 * now, so it is the same bar on every page.
 */
export default function OrderBar() {
  return (
    <nav
      aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-ink/10 bg-cream/95 backdrop-blur-md md:hidden"
    >
      <div className="flex items-center gap-3 px-4 py-3">
        <a href={site.phoneHref} className="btn-primary flex-1 px-4">
          <svg aria-hidden viewBox="0 0 24 24" fill="none" className="h-5 w-5">
            <path
              d="M6.5 3.5h3l1.5 4-2 1.5a12 12 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4.5 5.7 2 2 0 0 1 6.5 3.5Z"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
          </svg>
          Call to Order
        </a>
        <Link href="/menu" className="btn-secondary px-5">
          Menu
        </Link>
      </div>
    </nav>
  );
}
