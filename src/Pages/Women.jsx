import CollectionPage from "../components/CollectionPage";
import womenFallback from "../assets/collectionsVersace.avif";
import menPreview from "../assets/collectionsBurberryMen.webp";
import fragrancePreview from "../assets/blaze4.webp";

const Women = () => {
  return (
    <CollectionPage
      category="women"
      eyebrow="AUTUMN · WINTER WOMENSWEAR"
      title="Women's Collection"
      subtitle="Double-breasted cashmere overcoats, silk-blend cropped blazers, and heritage trenches sculpted with refined tailoring."
      mediaType="video"
      mediaSrc="https://womenscollection.s3.ap-south-1.amazonaws.com/WomensMain.mp4"
      fallbackMedia={womenFallback}
      highlights={[
        {
          title: "Sculpted Drape",
          description:
            "Virgin wool, malfilé silk-blend yarns, and buttery smooth leather outerwear.",
        },
        {
          title: "Heritage & Evening",
          description:
            "From storm-ready heritage trenches to statement runway evening jackets.",
        },
        {
          title: "Complimentary Care",
          description:
            "Protected garment packaging and seamless 14-day exchanges across India.",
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
          title: "Signature Fragrances",
          tag: "Extrait De Parfum",
          to: "/fragrance",
          image: fragrancePreview,
        },
      ]}
    />
  );
};

export default Women;
