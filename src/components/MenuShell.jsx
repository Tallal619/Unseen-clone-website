"use client";

import StaggeredMenu from "@/components/StaggeredMenu";

const menuItems = [
  { label: "Home", ariaLabel: "Go to home page", link: "/" },
  { label: "Projects", ariaLabel: "See projects", link: "/projects" },
  { label: "World", ariaLabel: "Explore our world", link: "/world" },
  { label: "Contact", ariaLabel: "Get in touch", link: "/contact" },
];

const socialItems = [
  { label: "Instagram", link: "https://instagram.com/yourstudio" },
  { label: "Dribbble", link: "https://dribbble.com/yourstudio" },
  { label: "Vimeo", link: "https://vimeo.com/yourstudio" },
];

export default function MenuShell() {
  const handleOpen = () => console.log("Menu opened");
  const handleClose = () => console.log("Menu closed");

  return (
    <StaggeredMenu
      position="right"
      items={menuItems}
      socialItems={socialItems}
      displaySocials
      displayItemNumbering
      menuButtonColor="#fff"
      openMenuButtonColor="#fff"
      changeMenuColorOnOpen
      colors={["#B19EEF", "#5227FF"]}
      logoUrl="/logo.svg"
      accentColor="#ff6b6b"
      onMenuOpen={handleOpen}
      onMenuClose={handleClose}
    />
  );
}
