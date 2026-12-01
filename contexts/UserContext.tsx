"use client";

import { AddScrollToElement } from "@utils/handleScroll";
import { ThemeProvider } from "next-themes";

export const AppUserProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  AddScrollToElement();

  return <ThemeProvider>{children}</ThemeProvider>;
};
