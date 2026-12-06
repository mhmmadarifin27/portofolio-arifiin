import {
  HiOutlineHomeModern as HomeIcon,
  HiOutlineIdentification as AboutIcon,
  HiOutlineAcademicCap as CertificateIcon,
  HiOutlineRocketLaunch as ProjectIcon,
  HiOutlineChatBubbleLeftRight as ContactIcon,
} from "react-icons/hi2";

import { MenuItemProps } from "../types/menu";

const iconSize = 18;

export const MENU_ITEMS: MenuItemProps[] = [
  {
    title: "Home",
    href: "#home",
    icon: <HomeIcon size={iconSize} />,
    isShow: true,
    isExternal: false,
    eventName: "Section: Home",
  },
  {
    title: "About",
    href: "#about",
    icon: <AboutIcon size={iconSize} />,
    isShow: true,
    isExternal: false,
    eventName: "Section: About",
  },
  {
    title: "Achievements",
    href: "#certificates",
    icon: <CertificateIcon size={iconSize} />,
    isShow: true,
    isExternal: false,
    eventName: "Section: Certificates",
  },
  {
    title: "Projects",
    href: "#projects",
    icon: <ProjectIcon size={iconSize} />,
    isShow: true,
    isExternal: false,
    eventName: "Section: Projects",
  },
  {
    title: "Contact",
    href: "#contact",
    icon: <ContactIcon size={iconSize} />,
    isShow: true,
    isExternal: false,
    eventName: "Section: Contact",
  },
];
