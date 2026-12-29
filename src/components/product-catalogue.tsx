import { catalogue } from "@/lib/catalogue";

export function ProductCatalogue() {
  return (
    <main className="catalogue-page container">
      <p className="home-showcase-eyebrow">Energy System products</p>
      <h1>Product catalogue</h1>
      <p>Explore products listed by Energy System on IndiaMART. Prices shown are indicative. Contact us to confirm availability and a current quote.</p>
      {(["Domestic RO", "Commercial RO", "Industrial RO", "Spare Parts"] as const).map((category) => (
        <section key={category} className="catalogue-section">
          <h2>{category}</h2>
          <div className="catalogue-grid">
            {catalogue.filter((product) => product.category === category).map((product) => (
              <article key={product.name} className="catalogue-card">
                <img
                  className="catalogue-image"
                  src={`${import.meta.env.BASE_URL}catalogue/${product.image}`}
                  alt={product.name}
                  loading="lazy"
                  width={500}
                  height={350}
                />
                <h3>{product.name}</h3>
                <ul>{product.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
                <p className="catalogue-price">{product.listedPrice || "Price on enquiry"}</p>
                <div className="catalogue-actions">
                  <a className="btn btn-primary" href={`contact.html?product=${encodeURIComponent(product.name)}`}>Enquire</a>
                  <a href={product.source} target="_blank" rel="noreferrer">IndiaMART listing</a>
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
