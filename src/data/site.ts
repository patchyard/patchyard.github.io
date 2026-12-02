/** Addresses used across the site. */
export const site = {
  name: "Patchyard",
  tagline: "Open-source software nobody has to pay for, built in the open.",
  url: "https://patchyard.github.io",
  github: "https://github.com/patchyard",
  x: "https://x.com/patchyard_dev",
  source: "https://github.com/patchyard/patchyard.github.io",
};

const kindwallRepo = "https://github.com/patchyard/kindwall";

export const kindwall = {
  repo: kindwallRepo,
  docs: `${kindwallRepo}/tree/main/docs`,
  doc: (file: string, anchor = "") => `${kindwallRepo}/blob/main/docs/${file}${anchor}`,
  releases: `${kindwallRepo}/releases`,
  changelog: `${kindwallRepo}/blob/main/CHANGELOG.md`,
  issues: `${kindwallRepo}/issues/new/choose`,
  security: `${kindwallRepo}/blob/main/SECURITY.md`,
  contributing: `${kindwallRepo}/blob/main/CONTRIBUTING.md`,
};

/**
 * Kindwall's free hosted server. Leave `url` as null until the server is live: the hosted page
 * then says it is being set up instead of linking anywhere.
 */
export const kindwallHosted: {
  url: string | null;
  maxImageMb: number;
  maxVideoMb: number;
} = {
  url: null,
  maxImageMb: 2,
  maxVideoMb: 15,
};
