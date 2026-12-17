import CollectionPage from "../components/CollectionPage";
import fragranceFallback from "../assets/blaze4-sec.webp";
import menPreview from "../assets/collectionsBurberryMen.webp";
import womenPreview from "../assets/collectionsVersace.avif";

const Fragrance = () => {
  return (
    <CollectionPage
      category="fragrance"
      eyebrow="MOONLIT SCENTS ATELIER"
      title="Signature Fragrances"
      subtitle="Intimate, long-wearing compositions layered with rare woods, warm amber, and crisp floral botanicals."
      mediaType="image"
      mediaSrc="https://fragrance1.s3.ap-south-1.amazonaws.com/FragranceMain"
      fallbackMedia={fragranceFallback}
      showSizes={false}
      highlights={[
        {
          title: "High Concentration",
          description:
            "Crafted for rich projection and lingering skin sillage from dusk till dawn.",
        },
        {
          title: "Rare Botanicals",
          description:
            "Small-batch blends balancing spiced woods, velvet florals, and ambergris.",
        },
        {
          title: "Gift-Ready Presentation",
          description:
            "Delivered sealed in protective Moonlit Threads atelier presentation boxes.",
        },
      ]}
      otherCollections={[
        {
          title: "Men's Collection",
          tag: "Luxury Outerwear",
          to: "/shop/men",
          image: menPreview,
        },
        {
          title: "Women's Collection",
          tag: "Tailored Outerwear",
          to: "/shop/women",
          image: womenPreview,
        },
      ]}
    />
  );
};

export default Fragrance;
