import type { Metadata } from "next";

const TARGET = "/";

export const metadata: Metadata = {
  alternates: { canonical: TARGET },
  robots: { index: false },
};

/**
 * The Work index moved to the homepage; keep old /work links working. A static redirect
 * (meta refresh + script) works in both the server build and the static export, where
 * `redirect()` is unsupported. Apache also 301s /work/ via .htaccess.
 */
export default function WorkRedirect() {
  return (
    <>
      <meta httpEquiv="refresh" content={`0;url=${TARGET}`} />
      <script dangerouslySetInnerHTML={{ __html: `location.replace(${JSON.stringify(TARGET)})` }} />
      <p className="p-6 font-sans">
        <a href={TARGET}>Continue to Work →</a>
      </p>
    </>
  );
}
