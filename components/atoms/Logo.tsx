import { Link } from "@i18n/routing";
import { useTranslations } from "next-intl";
import { LogoIconLeft, LogoIconRight, LogoText } from "./logo/LogoParts";

const LogoComponent = () => {
  const t = useTranslations("ui");

  return (
    <Link
      aria-label={t("homeLink")}
      href="/"
      className="relative block w-fit mr-6 shrink-0 group">
      <LogoText />
      <LogoIconLeft className="h-13 -right-0.5 -top-3" />
      <LogoIconRight className="h-13 -right-5 -top-3" />
    </Link>
  );
};

export default LogoComponent;
