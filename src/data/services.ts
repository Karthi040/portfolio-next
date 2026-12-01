import type { Service } from "@/types/portfolio";

export const services: Service[] = [
  {
    id: "wordpress-development",
    title: "WordPress Website Development",
    description:
      "WordPress website creation, theme customisation, responsive layouts, plugin integrations and maintenance.",
    isCreativeService: false,
  },
  {
    id: "frontend-development",
    title: "Frontend Development",
    description:
      "Responsive website interfaces using HTML, CSS, JavaScript and React components.",
    isCreativeService: false,
  },
  {
    id: "website-redesign",
    title: "Website Redesign",
    description:
      "Improving existing website layouts, responsiveness, navigation and user experience.",
    isCreativeService: false,
  },
  {
    id: "website-maintenance",
    title: "Website Maintenance",
    description:
      "Content updates, bug fixes, plugin troubleshooting and technical website support.",
    isCreativeService: false,
  },
  {
    id: "woocommerce-support",
    title: "E-commerce Website Support",
    description:
      "WooCommerce setup, product presentation, layout customisation and integration support.",
    isCreativeService: false,
  },
  {
    id: "creative-digital-services",
    title: "Creative Digital Services",
    description:
      "AI-assisted video production, social media designs and digital promotional creatives.",
    isCreativeService: true,
  },
];
