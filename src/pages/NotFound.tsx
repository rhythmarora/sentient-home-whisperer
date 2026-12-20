import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowUpRight, Film, MapPin, MessageCircle, Speaker } from "lucide-react";
import Layout from "@/components/layout/Layout";

const destinations = [
  { name: "Home Theatre", to: "/home-theatre", description: "Discover home theatres designed, installed and calibrated around you.", icon: Film },
  { name: "Brands", to: "/brands", description: "Explore the audio, picture and control brands we trust.", icon: Speaker },
  { name: "Experience Center", to: "/experience-center", description: "Experience extraordinary sound and picture on Museum Road, Bangalore.", icon: MapPin },
  { name: "Contact", to: "/contact", description: "Tell us what you have in mind. Our team will help you find the right direction.", icon: MessageCircle },
];

const NotFound = () => {
  return (
    <Layout>
      <Helmet>
        <title>Page not found | Qubix</title>
        <meta name="robots" content="noindex, follow" />
      </Helmet>
      <section className="px-6 pt-36 pb-20 md:pt-44 md:pb-28">
        <div className="max-w-5xl mx-auto">
          <p className="font-body text-xs tracking-[0.3em] uppercase text-primary mb-5">Qubix · Page not found · 404</p>
          <h1 className="font-display text-4xl md:text-6xl font-medium max-w-3xl leading-tight mb-6">A new direction for an old link.</h1>
          <p className="font-body text-muted-foreground leading-relaxed max-w-2xl mb-10">
            This address may belong to our earlier website, or the page may no longer exist.
            Explore Qubix below, or get in touch and we’ll help you find what you’re looking for.
          </p>
          <nav aria-label="Explore Qubix" className="grid sm:grid-cols-2 gap-4 mb-10">
            {destinations.map(({ name, to, description, icon: Icon }) => (
              <Link key={to} to={to} className="group border border-border bg-secondary/40 p-6 md:p-8 transition-colors hover:border-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-4">
                <div className="flex items-center justify-between mb-6">
                  <Icon className="h-6 w-6 text-primary" aria-hidden="true" />
                  <ArrowUpRight className="h-5 w-5 text-muted-foreground group-hover:text-primary" aria-hidden="true" />
                </div>
                <h2 className="font-display text-2xl md:text-3xl mb-3">{name}</h2>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">{description}</p>
              </Link>
            ))}
          </nav>
          <Link to="/" className="inline-flex items-center justify-center bg-foreground text-background px-7 py-3 font-body text-sm font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-4">Return to Home</Link>
        </div>
      </section>
    </Layout>
  );
};

export default NotFound;
