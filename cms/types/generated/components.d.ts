import type { Schema, Struct } from '@strapi/strapi';

export interface AboutAboutContent extends Struct.ComponentSchema {
  collectionName: 'components_about_about_contents';
  info: {
    displayName: 'AboutContent';
  };
  attributes: {
    list: Schema.Attribute.Component<'blocks.list', true>;
    mainText: Schema.Attribute.Component<'blocks.text-section', true> &
      Schema.Attribute.Required;
    sidebar: Schema.Attribute.Component<'blocks.text-section', true>;
  };
}

export interface BlocksHeroImage extends Struct.ComponentSchema {
  collectionName: 'components_blocks_hero_images';
  info: {
    displayName: 'HeroImage';
  };
  attributes: {
    button: Schema.Attribute.Component<'elements.button', false>;
    heading: Schema.Attribute.Component<'elements.heading', false>;
    image: Schema.Attribute.Component<'elements.image', false> &
      Schema.Attribute.Required;
  };
}

export interface BlocksList extends Struct.ComponentSchema {
  collectionName: 'components_blocks_lists';
  info: {
    displayName: 'List';
  };
  attributes: {
    heading: Schema.Attribute.Component<'elements.heading', false>;
    items: Schema.Attribute.Component<'elements.list-item', true> &
      Schema.Attribute.Required;
  };
}

export interface BlocksTextSection extends Struct.ComponentSchema {
  collectionName: 'components_blocks_text_sections';
  info: {
    displayName: 'TextSection';
  };
  attributes: {
    alignment: Schema.Attribute.Enumeration<
      ['left', 'center', 'right', 'justify']
    >;
    content: Schema.Attribute.Blocks & Schema.Attribute.Required;
    heading: Schema.Attribute.Component<'elements.heading', false>;
  };
}

export interface ContactContactForm extends Struct.ComponentSchema {
  collectionName: 'components_contact_contact_forms';
  info: {
    displayName: 'ContactForm';
  };
  attributes: {
    description: Schema.Attribute.String;
    emailLabel: Schema.Attribute.String & Schema.Attribute.Required;
    errorMessage: Schema.Attribute.String;
    heading: Schema.Attribute.String;
    invalidEmailMessage: Schema.Attribute.String;
    messageLabel: Schema.Attribute.String & Schema.Attribute.Required;
    messagePlaceholder: Schema.Attribute.String;
    nameLabel: Schema.Attribute.String & Schema.Attribute.Required;
    requiredFieldMessage: Schema.Attribute.String;
    subjectLabel: Schema.Attribute.String & Schema.Attribute.Required;
    submitButtonLabel: Schema.Attribute.String & Schema.Attribute.Required;
    successMessage: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ElementsButton extends Struct.ComponentSchema {
  collectionName: 'components_elements_buttons';
  info: {
    displayName: 'Link';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
    openInNewTab: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    url: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ElementsHeading extends Struct.ComponentSchema {
  collectionName: 'components_elements_headings';
  info: {
    displayName: 'Heading';
  };
  attributes: {
    alignment: Schema.Attribute.Enumeration<['left', 'center', 'right']>;
    level: Schema.Attribute.Enumeration<['h1', 'h2', 'h3', 'h4']> &
      Schema.Attribute.Required;
    size: Schema.Attribute.Enumeration<['small', 'medium', 'large']>;
    subtitle: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ElementsImage extends Struct.ComponentSchema {
  collectionName: 'components_elements_images';
  info: {
    displayName: 'Image';
  };
  attributes: {
    altText: Schema.Attribute.String & Schema.Attribute.Required;
    caption: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images' | 'videos'> &
      Schema.Attribute.Required;
    imagePosition: Schema.Attribute.Enumeration<['left', 'center', 'right']>;
  };
}

export interface ElementsListItem extends Struct.ComponentSchema {
  collectionName: 'components_elements_list_items';
  info: {
    displayName: 'ListItem';
  };
  attributes: {
    text: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

export interface ElementsSocialLink extends Struct.ComponentSchema {
  collectionName: 'components_elements_social_links';
  info: {
    displayName: 'SocialLink';
  };
  attributes: {
    ariaLabel: Schema.Attribute.String;
    platform: Schema.Attribute.Enumeration<
      ['instagram', 'facebook', 'linkedin']
    > &
      Schema.Attribute.Required;
    url: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface GlobalFooter extends Struct.ComponentSchema {
  collectionName: 'components_global_footers';
  info: {
    displayName: 'Footer';
  };
  attributes: {
    copyrightText: Schema.Attribute.String & Schema.Attribute.Required;
    description: Schema.Attribute.Text;
    footerNavigation: Schema.Attribute.Component<'elements.button', true>;
    showCopyrightYear: Schema.Attribute.Boolean;
    socialLinks: Schema.Attribute.Component<'elements.social-link', true>;
  };
}

export interface GlobalHeader extends Struct.ComponentSchema {
  collectionName: 'components_global_headers';
  info: {
    displayName: 'Header';
  };
  attributes: {
    mainNavigation: Schema.Attribute.Component<'elements.button', true> &
      Schema.Attribute.Required;
    showLanguageSwitcher: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<true>;
    showThemeToggle: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<true>;
  };
}

export interface GlobalSeo extends Struct.ComponentSchema {
  collectionName: 'components_global_seos';
  info: {
    displayName: 'SEO';
  };
  attributes: {
    metaDescription: Schema.Attribute.String;
    metaTitle: Schema.Attribute.String;
    shareImage: Schema.Attribute.Media<'images'>;
  };
}

export interface HomeHeroSlider extends Struct.ComponentSchema {
  collectionName: 'components_home_hero_sliders';
  info: {
    displayName: 'HeroSlider';
  };
  attributes: {
    slides: Schema.Attribute.Component<'home.slides', true>;
  };
}

export interface HomeHomeGallery extends Struct.ComponentSchema {
  collectionName: 'components_home_home_galleries';
  info: {
    displayName: 'HomeGallery';
  };
  attributes: {
    button: Schema.Attribute.Component<'elements.button', false>;
    heading: Schema.Attribute.Component<'elements.heading', false>;
    images: Schema.Attribute.Component<'elements.image', true> &
      Schema.Attribute.Required;
  };
}

export interface HomeSlides extends Struct.ComponentSchema {
  collectionName: 'components_home_slides';
  info: {
    displayName: 'Slide';
  };
  attributes: {
    button: Schema.Attribute.Component<'elements.button', false>;
    heading: Schema.Attribute.Component<'elements.heading', false>;
    image: Schema.Attribute.Component<'elements.image', false> &
      Schema.Attribute.Required;
  };
}

export interface ProjectsProjectCard extends Struct.ComponentSchema {
  collectionName: 'components_projects_project_cards';
  info: {
    displayName: 'ProjectCard';
  };
  attributes: {
    project: Schema.Attribute.Relation<'oneToOne', 'api::project.project'> &
      Schema.Attribute.Required;
    showCategory: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    showDate: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    showSubtitle: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
  };
}

export interface ProjectsProjectGallery extends Struct.ComponentSchema {
  collectionName: 'components_projects_project_galleries';
  info: {
    displayName: 'ProjectGallery';
  };
  attributes: {
    columns: Schema.Attribute.Enumeration<
      ['columns-2', 'columns-3', 'columns-4']
    >;
    gap: Schema.Attribute.Enumeration<['small', 'medium', 'large']>;
    heading: Schema.Attribute.Component<'elements.heading', false>;
    images: Schema.Attribute.Component<'elements.image', true> &
      Schema.Attribute.Required;
    layout: Schema.Attribute.Enumeration<['grid', 'masonry']>;
  };
}

export interface ProjectsProjectGrid extends Struct.ComponentSchema {
  collectionName: 'components_projects_project_grids';
  info: {
    displayName: 'ProjectGrid';
  };
  attributes: {
    columns: Schema.Attribute.Enumeration<
      ['columns-2', 'columns-3', 'columns-4']
    >;
    gap: Schema.Attribute.Enumeration<['small', 'medium ', 'large']>;
    heading: Schema.Attribute.Component<'elements.heading', false>;
    projects: Schema.Attribute.Component<'projects.project-card', true> &
      Schema.Attribute.Required;
  };
}

declare module '@strapi/strapi' {
  export namespace Public {
    export interface ComponentSchemas {
      'about.about-content': AboutAboutContent;
      'blocks.hero-image': BlocksHeroImage;
      'blocks.list': BlocksList;
      'blocks.text-section': BlocksTextSection;
      'contact.contact-form': ContactContactForm;
      'elements.button': ElementsButton;
      'elements.heading': ElementsHeading;
      'elements.image': ElementsImage;
      'elements.list-item': ElementsListItem;
      'elements.social-link': ElementsSocialLink;
      'global.footer': GlobalFooter;
      'global.header': GlobalHeader;
      'global.seo': GlobalSeo;
      'home.hero-slider': HomeHeroSlider;
      'home.home-gallery': HomeHomeGallery;
      'home.slides': HomeSlides;
      'projects.project-card': ProjectsProjectCard;
      'projects.project-gallery': ProjectsProjectGallery;
      'projects.project-grid': ProjectsProjectGrid;
    }
  }
}
