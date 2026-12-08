declare namespace ComponentsPropsNamespace {
  type BaseComponentLayout = React.HTMLAttributes<React.ReactHTMLElement>;

  type BaseNewTabLink = React.HTMLAttributes<HTMLLinkElement> & {
    siteUrl: string;
    style?: string;
  };

  type ProjectCardProps = React.HTMLAttributes<HTMLDivElement> & {
    imgSrc?: string | import('next/image').StaticImageData;
    images?: { src: string | import('next/image').StaticImageData; alt: string }[];
    title: string;
    description: string;
    stacks?: string[];
    siteUrl?: string | null;
    githubUrl?: string;
    tutorialUrl?: string;
    highlights?: string[];
    featured?: boolean;
    video?: string;
  };

  type ExperienceCardProps = React.HTMLAttributes<HTMLDivElement> & {
    workPeriod: string;
    title: string;
    description: string;
    stacks?: string[];
    siteUrl?: string;
    githubUrl?: string;
  };

  type DividerProps = React.HTMLAttributes<HTMLDivElement> & {
    label: string;
  };
}
