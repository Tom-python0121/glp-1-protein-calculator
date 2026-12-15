import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy",
  alternates: { canonical: "/privacy" },
  openGraph: { url: "/privacy" },
  description:
    "What the GLP-1 Protein Calculator does with the weight and answers you enter, what the hosting provider records, and what this site does not do with data.",
};

export default function Privacy() {
  return (
    <>
      <h1 className="page-title">Privacy</h1>
      <p className="static-lede">
        The weight and answers you type into the calculator stay on your device.
        They are not sent to this site or saved by it. Loading the page itself
        does involve a network request, which is described below.
      </p>

      <section className="section" aria-labelledby="calc-heading">
        <h2 id="calc-heading">What you enter in the calculator</h2>
        <div className="prose">
          <p>
            Your weight, your answers to the six questions, and the reference
            are held only in the memory of the page while it is open. They are
            not saved on your device, not placed in the address, and not sent to
            a server.
          </p>
          <ul>
            <li>The calculator does not send your entries anywhere.</li>
            <li>
              The calculator itself does not write cookies, local storage,
              session storage, or the address bar.
            </li>
            <li>
              It does not include your entries in error reports or in usage
              statistics.
            </li>
            <li>
              When you reload or close the page, the entries are gone. A new
              visit starts empty.
            </li>
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="restore-heading">
        <h2 id="restore-heading">About your browser restoring form entries</h2>
        <div className="prose">
          <p>
            Your browser can keep typed form values on its own, for example to
            restore a tab you reopened. This site asks the browser not to do
            that, but it does not control what your browser does. If you share a
            device, check the weight field after reopening the page.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="host-heading">
        <h2 id="host-heading">What the hosting provider records</h2>
        <div className="prose">
          <p>
            The site is a set of static files. It has no server-side code and no
            database of its own. The pages are served by Cloudflare, and like
            any website, each visit produces a request that Cloudflare
            processes.
          </p>
          <p>
            A standard request of this kind includes the network address the
            request came from, the browser and device type, the page requested,
            the time, and often the page you arrived from. Cloudflare keeps such
            records for a period it sets, mainly to deliver the page, to protect
            the service, and to comply with law.
          </p>
          <p>
            These records belong to Cloudflare, not to this site, and they do
            not contain your weight or your answers. How Cloudflare handles
            personal data is described in its own privacy policy:{" "}
            <a
              href="https://www.cloudflare.com/privacypolicy/"
              rel="external"
            >
              www.cloudflare.com/privacypolicy
            </a>
            .
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="stats-heading">
        <h2 id="stats-heading">Visit statistics</h2>
        <div className="prose">
          <p>
            The pages on panvane.com load a small script from Cloudflare, the
            company that hosts this site. It is Cloudflare Web Analytics, and it
            lets the site owner see how many people visit and which pages they
            open. On each visit it records the address of the page, the time of
            the visit, the country the request came from, the type of device,
            the browser and operating system, and how long the page took to
            load. The script itself does not store anything in the browser and
            does not use cookies.
          </p>
          <p>
            Cloudflare, the hosting company, sets one cookie of its own on this
            site. It is named <code>_tccl_visitor</code>, lasts one year, and is
            not part of the visit statistics. It is set by Cloudflare{"'"}s
            network, not by the calculator and not by the statistics script.
            Blocking the statistics script does not remove it.
          </p>
          <p>
            This script never receives your weight or your answers. You cannot
            turn it off in the page, but you can block it with a browser
            extension, and the calculator works without it.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="not-heading">
        <h2 id="not-heading">What this site does not do</h2>
        <div className="prose">
          <p>
            This site does not use Google Analytics or any other analytics or
            advertising service apart from Cloudflare Web Analytics. It does not
            load third-party fonts, does not show ads, and does not set any
            cookie of its own. It does not ask for an email address and does not
            send newsletters.
          </p>
          <p>
            This is a description of what the site does today. If you write to
            the contact address, your email is handled by the mail provider
            behind that address, not by this site. Please do not include
            personal or health information in it. If what the site does
            changes, this page will be updated first.
          </p>
          <p>Last updated: 15 December 2026.</p>
        </div>
      </section>
    </>
  );
}
