export const SectionHeading = ({ eyebrow, title, description, align = "left", id }) => (
  <div className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}>
    {eyebrow && (
      <p className="text-xs font-medium uppercase tracking-[0.18em] text-maroon">
        {eyebrow}
      </p>
    )}
    <h2
      id={id}
      className="mt-3 text-2xl font-semibold leading-snug tracking-tight text-ink md:text-3xl lg:text-[2.25rem]"
    >
      {title}
    </h2>
    {description && (
      <p className="mt-4 text-base leading-relaxed text-ink-soft">{description}</p>
    )}
  </div>
);

export const Container = ({ className = "", children }) => (
  <div className={`mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8 ${className}`}>
    {children}
  </div>
);
