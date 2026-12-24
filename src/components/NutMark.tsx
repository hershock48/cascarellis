import Image from "next/image";

/**
 * The peanut chef. On Cascarelli's printed menu he stands beside every dish
 * that contains nuts, and the foot of the menu says so; this is the same
 * mark doing the same job.
 *
 * With `label` he carries his words beside him, which is how every dish and
 * topping on the menu shows him. He is an allergy warning, and the legend
 * that explains him sits once at the top of a menu that runs twenty-four
 * screens on a phone, where there is no hover to ask him what he means
 * (December 2026). Without `label` he is the bare mark, for the legend
 * itself, with the words still there for a screen reader.
 */
export default function NutMark({
  className = "",
  label = false,
}: {
  className?: string;
  /** Show "Contains nuts" beside the mark. */
  label?: boolean;
}) {
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 ${className}`}
      title={label ? undefined : "Contains nuts"}
    >
      <Image
        src="/brand/chef.png"
        alt=""
        width={647}
        height={900}
        sizes="24px"
        className={label ? "h-6 w-auto" : "h-7 w-auto"}
      />
      <span className={label ? "whitespace-nowrap text-[0.8rem] font-semibold text-red" : "sr-only"}>
        Contains nuts
      </span>
    </span>
  );
}
