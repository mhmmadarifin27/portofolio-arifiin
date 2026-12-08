"use client";

import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { FiArrowLeftCircle as BackButtonIcon } from "react-icons/fi";

interface BackButtonProps {
  url?: string;
}

const BackButton = ({ url }: BackButtonProps) => {
  const router = useRouter();
  const t = useTranslations("ProjectsPage");

  const className =
    "flex gap-2 w-max hover:gap-3 items-center pb-5 transition-all duration-300 font-medium text-neutral-600 dark:text-neutral-400 cursor-pointer";

  const buttonContent = (
    <>
      <BackButtonIcon size={20} />
      <span>{t("back_button")}</span>
    </>
  );

  return (
    <div className="w-fit">
      {url ? (
        <Link href={url} className={className}>
          {buttonContent}
        </Link>
      ) : (
        <button
          type="button"
          className={className}
          onClick={() => router.back()}
        >
          {buttonContent}
        </button>
      )}
    </div>
  );
};

export default BackButton;
