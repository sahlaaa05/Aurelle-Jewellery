import type { ComponentProps, ReactNode } from "react";

/**
 * Labelled text field used by every form (contact, account, checkout).
 * Underline style to match the search field; error text sits below.
 */
export function Field({
  label,
  error,
  hint,
  className = "",
  as = "input",
  children,
  ...props
}: Omit<ComponentProps<"input">, "children"> & {
  label: string;
  error?: string;
  hint?: string;
  className?: string;
  as?: "input" | "textarea" | "select";
  children?: ReactNode;
}) {
  const id = props.id ?? props.name;
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined;
  const control =
    "w-full border-b bg-transparent pb-2.5 pt-1 text-base text-ink placeholder:text-stone/60 transition-colors duration-300 focus:outline-none " +
    (error ? "border-bronze" : "border-ink/25 focus:border-ink");

  return (
    <div className={className}>
      <label htmlFor={id} className="block text-sm text-stone">
        {label}
      </label>
      {as === "textarea" ? (
        <textarea
          id={id}
          name={props.name}
          required={props.required}
          rows={5}
          defaultValue={props.defaultValue as string | undefined}
          placeholder={props.placeholder}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={describedBy}
          className={`${control} mt-2 resize-none`}
        />
      ) : as === "select" ? (
        <select
          id={id}
          name={props.name}
          required={props.required}
          defaultValue={props.defaultValue as string | undefined}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={describedBy}
          className={`${control} mt-2 cursor-pointer`}
        >
          {children}
        </select>
      ) : (
        <input
          {...props}
          id={id}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={describedBy}
          className={`${control} mt-2`}
        />
      )}
      {error ? (
        <p id={`${id}-error`} className="mt-2 text-sm text-bronze">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="mt-2 text-sm text-stone">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

/** Small round notice used after a form is submitted. */
export function FormNotice({ children, tone = "info" }: { children: ReactNode; tone?: "info" | "success" }) {
  return (
    <div
      role="status"
      className={`rounded-tile px-5 py-4 text-[15px] leading-relaxed ${tone === "success" ? "bg-sage" : "bg-cream"}`}
    >
      {children}
    </div>
  );
}
