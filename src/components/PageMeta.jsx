import { Helmet } from 'react-helmet-async';

export default function PageMeta({ title, description }) {
  const fullTitle = title
    ? `${title} | Thulasi Residency`
    : 'Thulasi Residency | Peaceful Village Stay in Mannargudi';

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
    </Helmet>
  );
}

