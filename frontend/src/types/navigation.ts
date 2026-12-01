export type NavigationLink = {
  label: string;
  url: string;
  openInNewTab: boolean;
};

export type HeaderData = {
  mainNavigation: NavigationLink[];
  showThemeToggle: boolean;
  showLanguageSwitcher: boolean;
};
