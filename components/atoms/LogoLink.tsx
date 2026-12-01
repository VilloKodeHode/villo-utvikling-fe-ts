import { Link } from "@i18n/routing";
import { useTranslations } from "next-intl";

export const GithubLogoLink = () => {
  const t = useTranslations("ui");
  return (
    <a
      aria-label={t("github")}
      title={t("github")}
      href="https://github.com/VilloKodeHode"
      target="_blank"
      rel="noopener noreferrer"
      className={`transition-all z-40`}>
      <svg
        aria-hidden="true"
        className={`w-7 h-7 fill-dark-onyx dark:fill-dark-glacier hover:fill-light-violet dark:hover:fill-dark-lavender mx-auto duration-200 ease-linear hover:scale-105 flex transition-all`}
        width="200"
        height="201"
        viewBox="0 0 200 201"
        fill="none"
        xmlns="http://www.w3.org/2000/svg">
        <path d="M100 0C86.8678 0 73.8642 2.65079 61.7317 7.80103C49.5991 12.9513 38.5752 20.5001 29.2893 30.0165C10.5357 49.2357 0 75.3026 0 102.483C0 147.78 28.7 186.211 68.4 199.841C73.4 200.661 75 197.484 75 194.717V177.398C47.3 183.547 41.4 163.665 41.4 163.665C36.8 151.777 30.3 148.6 30.3 148.6C21.2 142.246 31 142.451 31 142.451C41 143.168 46.3 153.007 46.3 153.007C55 168.584 69.7 163.972 75.4 161.513C76.3 154.851 78.9 150.342 81.7 147.78C59.5 145.218 36.2 136.404 36.2 97.3586C36.2 85.983 40 76.862 46.5 69.5858C45.5 67.0237 42 56.3655 47.5 42.5303C47.5 42.5303 55.9 39.7633 75 52.9836C82.9 50.7289 91.5 49.6016 100 49.6016C108.5 49.6016 117.1 50.7289 125 52.9836C144.1 39.7633 152.5 42.5303 152.5 42.5303C158 56.3655 154.5 67.0237 153.5 69.5858C160 76.862 163.8 85.983 163.8 97.3586C163.8 136.507 140.4 145.116 118.1 147.678C121.7 150.855 125 157.106 125 166.637V194.717C125 197.484 126.6 200.764 131.7 199.841C171.4 186.109 200 147.78 200 102.483C200 89.0245 197.413 75.698 192.388 63.2643C187.362 50.8305 179.997 39.5329 170.711 30.0165C161.425 20.5001 150.401 12.9513 138.268 7.80103C126.136 2.65079 113.132 0 100 0Z" />
      </svg>
    </a>
  );
};

export const LinkedInLogoLink = () => {
  const t = useTranslations("ui");
  return (
    <a
      aria-label={t("linkedin")}
      title={t("linkedin")}
      href="https://www.linkedin.com/in/joakim-villo-71b814a1/"
      target="_blank"
      rel="noopener noreferrer"
      className={`transition-all z-40`}>
      <svg
        aria-hidden="true"
        className={`w-7 h-7 fill-dark-onyx dark:fill-dark-glacier hover:fill-light-violet dark:hover:fill-dark-lavender mx-auto duration-200 ease-linear hover:scale-105 flex transition-all`}
        width="200"
        height="200"
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg">
        <path d="M177.778 0C183.671 0 189.324 2.34126 193.491 6.50874C197.659 10.6762 200 16.3285 200 22.2222V177.778C200 183.671 197.659 189.324 193.491 193.491C189.324 197.659 183.671 200 177.778 200H22.2222C16.3285 200 10.6762 197.659 6.50874 193.491C2.34126 189.324 0 183.671 0 177.778V22.2222C0 16.3285 2.34126 10.6762 6.50874 6.50874C10.6762 2.34126 16.3285 0 22.2222 0H177.778ZM172.222 172.222V113.333C172.222 103.727 168.406 94.5133 161.613 87.7203C154.82 80.9274 145.607 77.1111 136 77.1111C126.556 77.1111 115.556 82.8889 110.222 91.5555V79.2222H79.2222V172.222H110.222V117.444C110.222 108.889 117.111 101.889 125.667 101.889C129.792 101.889 133.749 103.528 136.666 106.445C139.583 109.362 141.222 113.319 141.222 117.444V172.222H172.222ZM43.1111 61.7778C48.0618 61.7778 52.8098 59.8111 56.3104 56.3104C59.8111 52.8098 61.7778 48.0618 61.7778 43.1111C61.7778 32.7778 53.4444 24.3333 43.1111 24.3333C38.1309 24.3333 33.3547 26.3117 29.8332 29.8332C26.3117 33.3547 24.3333 38.1309 24.3333 43.1111C24.3333 53.4444 32.7778 61.7778 43.1111 61.7778ZM58.5556 172.222V79.2222H27.7778V172.222H58.5556Z" />
      </svg>
    </a>
  );
};

export const FacebookLogoLink = () => {
  const t = useTranslations("ui");
  return (
    <a
      aria-label={t("facebook")}
      title={t("facebook")}
      href="https://www.facebook.com/profile.php?id=61565977223570"
      target="_blank"
      rel="noopener noreferrer"
      className={`transition-all z-40`}>
      <svg
        aria-hidden="true"
        className={`w-7 h-7 fill-dark-onyx dark:fill-dark-glacier hover:fill-light-violet dark:hover:fill-dark-lavender mx-auto duration-200 ease-linear hover:scale-105 flex transition-all`}
        width="200"
        height="200"
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg">
        <path d="M189 0H11C8.08262 0 5.28473 1.15893 3.22183 3.22183C1.15893 5.28473 0 8.08262 0 11V189C0 191.917 1.15893 194.715 3.22183 196.778C5.28473 198.841 8.08262 200 11 200H106.8V122.5H80.8V92.5H106.8V70C106.261 64.7176 106.885 59.3813 108.627 54.3654C110.369 49.3495 113.188 44.7755 116.885 40.9641C120.582 37.1528 125.068 34.1964 130.028 32.3024C134.989 30.4083 140.304 29.6225 145.6 30C153.383 29.9463 161.163 30.3469 168.9 31.2V58.2H153C140.4 58.2 138 64.2 138 72.9V92.2H168L164.1 122.2H138V200H189C190.445 200 191.875 199.715 193.21 199.163C194.544 198.61 195.757 197.8 196.778 196.778C197.8 195.757 198.61 194.544 199.163 193.21C199.715 191.875 200 190.445 200 189V11C200 9.55546 199.715 8.12506 199.163 6.79048C198.61 5.4559 197.8 4.24327 196.778 3.22183C195.757 2.20038 194.544 1.39013 193.21 0.837326C191.875 0.284524 190.445 0 189 0Z" />
      </svg>
    </a>
  );
};

export const ContactLogoLink = () => {
  const t = useTranslations("ui");
  return (
    <Link
      aria-label={t("contactPage")}
      title={t("contactPage")}
      className="w-fit"
      href="/contact">
      <svg
        aria-hidden="true"
        className={`w-7 h-7 fill-dark-onyx dark:fill-dark-glacier hover:fill-light-violet dark:hover:fill-dark-lavender mx-auto duration-200 ease-linear hover:scale-105 flex transition-all`}
        width="267"
        height="200"
        viewBox="0 0 267 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg">
        <path d="M253.65 0.0877447C252.513 -0.0292482 251.367 -0.0292482 250.229 0.0877447H16.6042C15.1069 0.110777 13.6195 0.334914 12.182 0.754118L132.749 120.618L253.65 0.0877447Z" />
        <path d="M265.999 11.666L144.514 132.446C141.387 135.549 137.158 137.291 132.749 137.291C128.34 137.291 124.111 135.549 120.984 132.446L0.584063 12.5823C0.213929 13.9404 0.0176778 15.3398 0 16.7471V183.341C0 187.759 1.75814 191.996 4.88766 195.121C8.01717 198.245 12.2617 200 16.6875 200H250.312C254.738 200 258.983 198.245 262.112 195.121C265.242 191.996 267 187.759 267 183.341V16.7471C266.934 15.0117 266.596 13.2973 265.999 11.666ZM28.1184 183.341H16.5206V171.429L77.1797 111.372L88.9444 123.117L28.1184 183.341ZM250.146 183.341H238.464L177.638 123.117L189.403 111.372L250.062 171.429L250.146 183.341Z" />
      </svg>
    </Link>
  );
};
