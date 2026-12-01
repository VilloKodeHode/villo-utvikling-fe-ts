interface ThemedTextProps {
  children: React.ReactNode;
  className?: string;
  reversedColors?: boolean;
  // Render a different element with the same look, to keep heading levels in order
  as?: "h2" | "h3" | "h4" | "h5" | "p";
}

export const ThemedH1 = ({ children, className }: ThemedTextProps) => {
  return (
    <h1
      className={`text-light-obsidian font-bold
       dark:text-dark-ice md:text-h1  sm:text-h2 ml:text-h3 text-h4 md:leading-h1 sm:leading-h2 ml:leading-h3 leading-h4 ${className}`}>
      {children}
    </h1>
  );
};

export const ThemedH2 = ({ children, className }: ThemedTextProps) => {
  return (
    <h2
      className={`text-light-obsidian
       dark:text-dark-ice sm:text-h2 text-h4 leading-h4 sm:leading-h2  ${className}`}>
      {children}
    </h2>
  );
};

export const ThemedH3 = ({
  children,
  className,
  as: Tag = "h3",
}: ThemedTextProps) => {
  return (
    <Tag
      className={`text-light-obsidian
       dark:text-dark-ice sm:text-h3 text-h5 leading-h5 sm:leading-h3  ${className}`}>
      {children}
    </Tag>
  );
};

export const ThemedP = ({
  reversedColors = false,
  children,
  className,
}: ThemedTextProps) => {
  return (
    //TODO: legg til reversedColors på alt!
    <p
      className={`${
        reversedColors
          ? "text-light-snow dark:text-dark-onyx"
          : "text-light-obsidian dark:text-dark-ice"
      } ${className}`}>
      {children}
    </p>
  );
};

export const CTOThemedP = ({ children, className }: ThemedTextProps) => {
  return (
    <p
      className={`text-light-snow
         dark:text-dark-ice ${className}`}>
      {children}
    </p>
  );
};

export const ShrinkingThemedP = ({ children, className }: ThemedTextProps) => {
  return (
    <p
      className={`text-light-obsidian md:text-base text-p0 leading-p0
         dark:text-dark-ice ${className}`}>
      {children}
    </p>
  );
};

export const ThemedPLarge = ({ children, className }: ThemedTextProps) => {
  return (
    <p
      className={`text-light-obsidian md:text-h5 md:leading-h5 text-p leading-p
         dark:text-dark-ice ${className}`}>
      {children}
    </p>
  );
};

export const ThemedSmall = ({ children, className }: ThemedTextProps) => {
  return (
    <p
      className={`text-light-obsidian  dark:text-dark-ice
      text-p0 leading-p0 ${className}`}>
      {children}
    </p>
  );
};

export const ShowCaseHeaderText = ({
  children,
  className,
}: ThemedTextProps) => {
  return (
    <h2
      className={`text-light-obsidian
       dark:text-dark-ice md:text-h2 ml:text-h4 text-h5 ml:leading-h4 leading-h5 md:leading-h2  ${className}`}>
      {children}
    </h2>
  );
};

export const ThemedH4 = ({
  children,
  className,
  as: Tag = "h4",
}: ThemedTextProps) => {
  return (
    <Tag
      className={`text-light-obsidian
     dark:text-dark-ice md:text-xl text-lg ${className}`}>
      {children}
    </Tag>
  );
};

export const ThemedH5 = ({
  children,
  className,
  as: Tag = "h5",
}: ThemedTextProps) => {
  return (
    <Tag
      className={`text-light-obsidian
     dark:text-dark-ice md:text-lg text-md ${className}`}>
      {children}
    </Tag>
  );
};
