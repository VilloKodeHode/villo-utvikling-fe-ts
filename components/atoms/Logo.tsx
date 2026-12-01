import { Link } from "@i18n/routing";
import { useTranslations } from "next-intl";
import { LogoIconLeft, LogoIconRight, LogoText } from "./logo/LogoParts";

const LogoComponent = () => {
  const t = useTranslations("ui");

  return (
    <Link
      aria-label={t("homeLink")}
      href="/"
      className="relative hover:scale-105 duration-1000 group mt-4">
      <LogoText />
      <LogoIconLeft className="h-20 -right-1 -top-5" />
      <LogoIconRight className="h-20 -right-7.5 -top-5" />
    </Link>
  );
};

export default LogoComponent;
