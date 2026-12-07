import { site } from './site'

const escapeHtml = (text: string) =>
  text
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')

/** Fills the %SITE_*% placeholders in index.html from the site configuration. */
export function fillSiteMetadata(html: string) {
  const values = {
    '%SITE_NAME%': site.name,
    '%SITE_AUTHOR%': site.author.name,
    '%SITE_DESCRIPTION%': site.description,
    '%SITE_SHARE_DESCRIPTION%': site.shareDescription,
    // Link previews need an absolute URL; the image is public/og.png.
    '%SITE_OG_IMAGE%': `${site.siteUrl.replace(/\/?$/, '/')}og.png`,
  }
  return Object.entries(values).reduce(
    (result, [placeholder, value]) =>
      result.replaceAll(placeholder, () => escapeHtml(value)),
    html,
  )
}
