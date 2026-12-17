import CollectionPage from "../components/CollectionPage";
import menFallback from "../assets/collectionsBurberryMen.webp";
import womenPreview from "../assets/collectionsVersace.avif";
import fragrancePreview from "../assets/blaze4.webp";

const Men = () => {
  return (
    <CollectionPage
      category="men"
      eyebrow="AUTUMN · WINTER MENSWEAR"
      title="Men's Collection"
      subtitle="Architectural wool coats, shower-resistant gabardine trenches, and statement Italian outerwear built for enduring presence."
      mediaType="video"
      mediaSrc="https://menscollection.s3.ap-south-1.amazonaws.com/MensMain.webm"
      fallbackMedia={menFallback}
      highlights={[
        {
          title: "Italian & British Craft",
          description:
            "Tailored from heavyweight cashmere, cavalry wool, and classic gabardine.",
        },
        {
          title: "Runway Silhouettes",
          description:
            "Relaxed blousons and slim tailored blazers finished with signature hardware.",
        },
        {
          title: "Insured Express Delivery",
          description:
            "Complimentary tracked courier delivery with 14-day size exchanges.",
        },
      ]}
      otherCollections={[
        {
          title: "Women's Collection",
          tag: "Tailored Outerwear",
          to: "/shop/women",
          image: womenPreview,
        },
        {
          title: "Signature Fragrances",
          tag: "Extrait De Parfum",
          to: "/fragrance",
          image: fragrancePreview,
        },
      ]}
    />
  );
};

export default Men;
