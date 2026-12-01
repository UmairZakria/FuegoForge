import { notFound } from "next/navigation";
import Link from "next/link";
import { getAllProducts, getProductBySlug } from "@/lib/products";
import ProductGallery from "@/components/ProductGallery";
import ProductCard from "@/components/ProductCard";
import ProductReviewsSection from "@/components/ProductReviewsSection";
import ProductDescription from "@/components/ProductDescription";
import WishlistButton from "@/components/WishlistButton";
import ProductPageReveal from "@/components/ProductPageReveal";
import {
  Star,
  ArrowRight,
  ChevronRight,
  ChevronDown,
  Truck,
  ShieldCheck,
  RotateCcw,
  BadgeCheck,
  Award,
  Check,
} from "lucide-react";

const ORDER_GUARANTEES = [
  "30-Day Free Returns",
  "Etsy Purchase Protection",
  "Full Refund if Damaged",
  "Handcrafted Quality Check",
];

function PaymentBrandLogos() {
  return (
    <div className="flex flex-wrap items-center gap-2 pt-1">
      {/* Visa */}
      <span
        aria-label="Visa"
        className="inline-flex items-center justify-center h-7 px-2.5 rounded-[5px] bg-white border border-[#171515]/10 shadow-2xs"
      >
        <svg viewBox="0 0 48 16" className="h-3 w-auto" aria-hidden="true">
          <text
            x="2"
            y="13"
            fill="#1A1F71"
            fontFamily="Arial, sans-serif"
            fontWeight="900"
            fontStyle="italic"
            fontSize="14"
            letterSpacing="-0.5"
          >
            VISA
          </text>
        </svg>
      </span>

      {/* Mastercard */}
      <span
        aria-label="Mastercard"
        className="inline-flex items-center justify-center h-7 px-2.5 rounded-[5px] bg-white border border-[#171515]/10 shadow-2xs"
      >
        <svg viewBox="0 0 36 22" className="h-4 w-auto" aria-hidden="true">
          <circle cx="13" cy="11" r="8" fill="#EB001B" />
          <circle cx="23" cy="11" r="8" fill="#F79E1B" fillOpacity="0.9" />
        </svg>
      </span>

      {/* PayPal */}
      <span
        aria-label="PayPal"
        className="inline-flex items-center justify-center h-7 px-2.5 rounded-[5px] bg-white border border-[#171515]/10 shadow-2xs"
      >
        <svg viewBox="0 0 64 18" className="h-3.5 w-auto" aria-hidden="true">
          <text
            x="1"
            y="14"
            fill="#003087"
            fontFamily="Arial, sans-serif"
            fontWeight="800"
            fontStyle="italic"
            fontSize="13.5"
          >
            Pay
          </text>
          <text
            x="27"
            y="14"
            fill="#009CDE"
            fontFamily="Arial, sans-serif"
            fontWeight="800"
            fontStyle="italic"
            fontSize="13.5"
          >
            Pal
          </text>
        </svg>
      </span>

      {/* Apple Pay */}
      <span
        aria-label="Apple Pay"
        className="inline-flex items-center justify-center h-7 px-2.5 rounded-[5px] bg-[#171515] text-white shadow-2xs"
      >
        <svg
          viewBox="0 0 58 18"
          className="h-3.5 w-auto fill-current"
          aria-hidden="true"
        >
          <path d="M10.4 4.2c.6-.7 1-1.7.9-2.7-.9 0-1.9.6-2.5 1.3-.5.6-1 1.6-.9 2.6 1 .1 1.9-.5 2.5-1.2zm.9 1.4c-1.4-.1-2.6.8-3.3.8-.7 0-1.7-.8-2.8-.7-1.4 0-2.8.8-3.5 2.1-1.5 2.6-.4 6.5 1.1 8.6.7 1 1.6 2.2 2.7 2.1 1.1 0 1.5-.7 2.8-.7 1.3 0 1.7.7 2.8.7 1.2 0 1.9-1 2.6-2.1.8-1.2 1.2-2.4 1.2-2.4 0 0-2.3-.9-2.3-3.5 0-2.2 1.8-3.2 1.9-3.3-1-1.5-2.6-1.6-3.2-1.6z" />
          <text
            x="18"
            y="14.5"
            fontFamily="Arial, sans-serif"
            fontWeight="600"
            fontSize="12.5"
          >
            Pay
          </text>
        </svg>
      </span>

      {/* Klarna */}
      <span
        aria-label="Klarna"
        className="inline-flex items-center justify-center h-7 px-2.5 rounded-[5px] bg-[#FFB3C7] text-[#171515] shadow-2xs"
      >
        <span className="font-poppins font-bold text-[11px] tracking-tight leading-none">
          Klarna.
        </span>
      </span>
    </div>
  );
}

function CourierLogos() {
  return (
    <span className="inline-flex flex-wrap items-center gap-2 ml-1.5 align-middle">
      <span className="inline-flex items-center px-1.5 py-0.5 rounded-[3px] bg-[#FFCC00] text-[#D40511] font-sans font-black italic text-[10px] tracking-tight leading-none">
        DHL
      </span>
      <span className="inline-flex items-center px-1.5 py-0.5 rounded-[3px] bg-[#333366] text-white font-sans font-bold italic text-[10px] tracking-tight leading-none">
        USPS
      </span>
      <span className="inline-flex items-center px-1.5 py-0.5 rounded-[3px] bg-[#4D148C] text-white font-sans font-extrabold text-[10px] tracking-tight leading-none">
        Fed<span className="text-[#FF6600]">Ex</span>
      </span>
    </span>
  );
}

function StarRow({ rating = 5, size = "w-3.5 h-3.5" }) {
  return (
    <span className="inline-flex items-center gap-0.5" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => {
        const fill = Math.max(0, Math.min(1, rating - i));
        return (
          <span key={i} className="relative inline-block">
            <Star className={`${size} block text-yellow-400 fill-yellow-400`} />
            <span
              className="absolute top-0 left-0 h-full overflow-hidden"
              style={{ width: `${fill * 100}%` }}
            >
              <Star
                className={`${size} block max-w-none text-yellow-500 fill-yellow-400`}
              />
            </span>
          </span>
        );
      })}
    </span>
  );
}

// SSG: Pre-render all product pages statically at build time
export async function generateStaticParams() {
  const products = getAllProducts();
  return products.map((product) => ({
    slug: product.slug,
  }));
}

// Dynamic SEO Metadata for every single product
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return { title: "Product Not Found | FUEGO FORGE" };
  }

  const title = `${product.title} | FUEGO FORGE`;
  const ratingText = Number(product.rating || 4.9).toFixed(1);
  const description = `${product.title}. Handcrafted luxury fine jewelry by Fuego Forge. Get 50% off on Etsy with free shipping. Rated ${ratingText} stars.`;
  const canonicalUrl = `https://fuegoforge.vercel.app/product/${product.slug}`;

  return {
    title,
    description,
    keywords: [
      ...(product.tags || []),
      product.categoryName,
      product.materials,
      "Fuego Forge",
      "Handcrafted Jewelry",
    ].filter(Boolean),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      type: "article",
      images: [
        {
          url: product.mainImage,
          width: 1000,
          height: 1000,
          alt: product.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [product.mainImage],
    },
  };
}

export default async function ProductDetailPage({ params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) notFound();

  const allProducts = getAllProducts();
  const relatedProducts = allProducts
    .filter((p) => p.category === product.category && p.slug !== product.slug)
    .slice(0, 6);

  // Pricing, savings & social-proof figures for the purchase panel
  const price = Number(product.price) || 0;
  const originalPrice = Number(product.originalPrice) || 0;
  const hasDiscount = originalPrice > price;
  const discountPct = hasDiscount
    ? Math.round((1 - price / originalPrice) * 100)
    : 0;
  const savings = hasDiscount ? (originalPrice - price).toFixed(2) : null;
  const rating = Number(product.rating || 4.9);
  const reviewsCount = Number(product.reviewsCount || 48);
  const soldCount = reviewsCount * 17 + 120;
  const soldLabel =
    soldCount >= 1000
      ? `${(soldCount / 1000).toFixed(1).replace(/\.0$/, "")}K+`
      : `${Math.floor(soldCount / 10) * 10}+`;

  // Complete Schema.org Product Rich Snippet for Google & Bing
  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    sku: product.id,
    name: product.title,
    image: product.images,
    description: product.description,
    material: product.materials,
    brand: {
      "@type": "Brand",
      name: "FUEGO FORGE",
    },
    category: product.categoryName,
    ...(product.tags?.length ? { keywords: product.tags.join(", ") } : {}),
    ...(product.videoUrl
      ? {
          subjectOf: {
            "@type": "VideoObject",
            name: `${product.title} — Product Film`,
            description: product.description,
            thumbnailUrl: [product.mainImage],
            contentUrl: product.videoUrl,
            uploadDate: product.createdAt || "2026-11-16T00:00:00.000Z",
          },
        }
      : {}),
    offers: {
      "@type": "Offer",
      url: product.etsyUrl,
      priceCurrency: "USD",
      price: product.price,
      priceValidUntil: "2027-12-31",
      itemCondition: "https://schema.org/NewCondition",
      availability: "https://schema.org/InStock",
      seller: {
        "@type": "Organization",
        name: "FUEGO FORGE on Etsy",
      },
      shippingDetails: {
        "@type": "OfferShippingDetails",
        shippingRate: {
          "@type": "MonetaryAmount",
          value: "0.00",
          currency: "USD",
        },
        shippingDestination: {
          "@type": "DefinedRegion",
          addressCountry: "US",
        },
      },
      hasMerchantReturnPolicy: {
        "@type": "MerchantReturnPolicy",
        applicableCountry: "US",
        returnPolicyCategory:
          "https://schema.org/MerchantReturnFiniteReturnWindow",
        merchantReturnDays: 30,
        returnMethod: "https://schema.org/ReturnByMail",
        returnFees: "https://schema.org/FreeReturn",
      },
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: Number(product.rating || 4.9).toFixed(1),
      reviewCount: String(product.reviewsCount || 48),
    },
    ...(Array.isArray(product.reviews) && product.reviews.length > 0
      ? {
          review: product.reviews.slice(0, 10).map((rev) => ({
            "@type": "Review",
            author: {
              "@type": "Person",
              name: rev.author || "Verified Buyer",
            },
            reviewRating: {
              "@type": "Rating",
              ratingValue: String(rev.rating || 5),
              bestRating: "5",
            },
            reviewBody: rev.text || "",
          })),
        }
      : {}),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://fuegoforge.vercel.app",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: product.categoryName,
        item: `https://fuegoforge.vercel.app/category/${product.category}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: product.title,
        item: `https://fuegoforge.vercel.app/product/${product.slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <ProductPageReveal slug={product.slug}>
        <div className="layout-shell pt-[clamp(84px,8vw,116px)] pb-[clamp(36px,4vw,64px)] space-y-[var(--section-gap)]">
          {/* Breadcrumb Bar */}
          <nav
            data-product-breadcrumb="true"
            className="flex items-center gap-2 text-[length:var(--text-xs)] font-sans uppercase tracking-luxury text-[var(--text-muted)]"
          >
            <Link
              href="/"
              className="hover:text-[var(--text-primary)] transition-colors"
            >
              Home
            </Link>
            <span>/</span>
            <Link
              href={`/category/${product.category}`}
              className="hover:text-[var(--text-primary)] transition-colors"
            >
              {product.categoryName}
            </Link>
            <span>/</span>
            <span className="text-[var(--text-primary)] truncate max-w-md">
              {product.title}
            </span>
          </nav>

          {/* Product Showcase: Left Column (Gallery + Verified Reviews) & Right Sticky Purchase Panel */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-[var(--block-gap)] items-start">
            {/* Left Column: Gallery + Customer Reviews directly underneath (Temu-style layout) */}
            <div
              data-product-gallery="true"
              className="lg:col-span-7 space-y-8"
            >
              <ProductGallery
                images={product.images}
                videoUrl={product.videoUrl}
                title={product.title}
              />

              {/* Verified Customer Reviews & Photos right below Gallery on desktop */}
              <div className="hidden lg:block">
                <ProductReviewsSection
                  reviews={product.reviews || []}
                  rating={product.rating}
                  reviewsCount={product.reviewsCount}
                  categoryName={product.categoryName}
                />
              </div>
            </div>

            {/* Right Column: Clean, Borderless Editorial Purchase Column */}
            <div
              data-product-panel="true"
              className="lg:col-span-5  lg:sticky lg:top-[calc(var(--header-height)+24px)] space-y-6"
            >
              {/* Title + Save + Social Proof */}
              <div data-product-stagger="true" className="space-y-3">
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <h1 className="font-raleway text-[1.25rem] sm:text-[1.6rem] lg:text-[clamp(1.85rem,2.3vw,2.5rem)] leading-[1.22] lg:leading-[1.08] font-medium text-[#171515]">
                      {product.title}
                    </h1>
                  </div>
                  {/* <WishlistButton product={product} /> */}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-xs font-poppins text-[var(--text-secondary)]">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-[#171515]">
                      {soldLabel} sold
                    </span>
                  </div>

                  <a
                    href="#customer-reviews"
                    className="inline-flex items-center gap-1.5 hover:opacity-80 transition-opacity"
                  >
                    <span className="font-bold text-[#171515] text-sm">
                      {rating.toFixed(1)}
                    </span>
                    <StarRow rating={rating} size="w-4 h-4" />
                    <span className="text-[var(--text-muted)]  underline-offset-2">
                      ({reviewsCount})
                    </span>
                  </a>
                </div>
              </div>

              {/* Clean Bold Price + Subtle Perks Line */}
              <div data-product-stagger="true" className="space-y-3 pt-1">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="font-raleway text-4xl font-medium text-[#171515] leading-none tracking-tight">
                    ${price.toFixed(2)}
                  </span>
                  {hasDiscount && (
                    <>
                      <span className="font-poppins text-md text-[var(--text-muted)] line-through font-light">
                        ${originalPrice.toFixed(2)}
                      </span>
                    </>
                  )}
                </div>

                {/* <div className="flex flex-wrap items-center gap-x-6 gap-y-1.5 text-sm font-poppins text-[var(--text-secondary)]">
                  <span className="inline-flex items-center gap-1.5">
                    <Check className="size-4 text-green-400" />
                    Free tracked shipping
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Check className="size-4 text-green-400" />
                     Gift box included
                  </span>
                  {product.materials && (
                    <span className="inline-flex items-center gap-1.5">
                      <Check className="size-4 text-green-400" />
                      {product.materials}
                    </span>
                  )}
                </div> */}
              </div>

              {/* Bold Architectural CTA Stack */}
              <div data-product-stagger="true" className="space-y-2.5 pt-1">
                {/* Primary Buy Now Button */}
                <a
                  href={product.etsyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full h-13 px-6 rounded-full bg-[#171515] hover:bg-[#9E2A30] text-white flex items-center justify-center gap-2 font-poppins text-[15px] font-medium tracking-normal transition-all duration-300 active:scale-[0.98] cursor-pointer"
                >
                  <span>Buy Now — ${price.toFixed(2)}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                {/* Official Etsy Brand Button (Authentic Etsy Vector Wordmark) */}
                <a
                  href={product.etsyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Buy on Etsy"
                  className="w-full h-13 px-6 rounded-full bg-[#F1641E] hover:bg-[#D75413] text-white flex items-center justify-center gap-2 font-poppins text-[15px] font-medium tracking-normal transition-all duration-300 active:scale-[0.98] cursor-pointer"
                >
                  <span>Buy on</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 48 24"
                    aria-hidden="true"
                    className="h-5 w-auto fill-current translate-y-[1px]"
                  >
                    <path d="M6.547,3.125v6.008c0,0,2.117,0,3.25-0.086c0.891-0.156,1.055-0.242,1.219-1.133l0.328-1.305h0.969l-0.164,2.852 l0.086,2.922h-0.977l-0.242-1.141c-0.242-0.812-0.57-0.977-1.219-1.055c-0.812-0.086-3.25-0.086-3.25-0.086v5.039 c0,0.969,0.492,1.383,1.625,1.383h3.414c1.055,0,2.109-0.086,2.766-1.625l0.883-1.953h0.82c-0.086,0.406-0.492,3.984-0.57,4.789 c0,0-3.086-0.078-4.383-0.078H5.25l-3.492,0.078v-0.883l1.133-0.25c0.82-0.164,1.062-0.406,1.062-1.055 c0,0,0.086-2.195,0.086-5.852c0-3.648-0.086-5.844-0.086-5.844c0-0.727-0.242-0.891-1.062-1.055L1.758,2.555V1.664l3.414,0.07h6.5 c1.297,0,3.484-0.234,3.484-0.234s-0.078,1.375-0.164,4.625h-0.891l-0.328-1.141c-0.32-1.461-0.805-2.188-1.703-2.188H6.961 C6.547,2.797,6.547,2.875,6.547,3.125z M19.703,3.766h0.977V7.18l3.336-0.164l-0.164,1.547l-3.25-0.25v6.016 c0,1.703,0.57,2.359,1.547,2.359c0.883,0,1.539-0.492,1.781-0.898l0.484,0.57c-0.484,1.133-1.859,1.703-3.164,1.703 c-1.617,0-2.93-0.969-2.93-2.836V8.398h-1.938V7.586C18.008,7.422,19.219,6.445,19.703,3.766z M26.695,14.242l0.648,1.547 c0.242,0.648,0.812,1.305,2.109,1.305c1.383,0,1.953-0.734,1.953-1.625c0-2.766-5.445-1.953-5.445-5.688c0-2.109,1.703-3.094,3.898-3.094c0.977,0,2.438,0.164,3.172,0.492c-0.164,0.812-0.25,1.867-0.25,2.68l-0.805,0.078l-0.57-1.625 c-0.164-0.398-0.82-0.727-1.625-0.727c-0.977,0-1.953,0.406-1.953,1.461c0,2.516,5.609,1.953,5.609,5.688c0,2.117-1.867,3.25-4.148,3.25c-1.703,0-3.414-0.656-3.414-0.656c0.164-0.969,0.086-2.023,0-3.086H26.695z M33.031,22.039 c0.242-0.891,0.406-2.023,0.57-3.086l0.891-0.078l0.328,1.703c0.078,0.406,0.32,0.734,0.969,0.734c1.055,0,2.438-0.648,3.742-2.922 c-0.578-1.383-2.281-5.844-3.828-9.258c-0.406-0.898-0.484-0.977-1.047-1.141l-0.414-0.156v-0.82l2.445,0.086l3-0.164V7.75 l-0.734,0.164c-0.57,0.078-0.805,0.398-0.805,0.727c0,0.086,0,0.164,0.078,0.328c0.156,0.492,1.461,4.141,2.438,6.578c0.805-1.703,2.352-5.523,2.594-6.172c0.086-0.328,0.164-0.406,0.164-0.648c0-0.414-0.242-0.656-0.805-0.812L42.039,7.75V6.938 l2.281,0.078l2.109-0.078V7.75l-0.406,0.32c-0.812,0.328-0.898,0.406-1.219,1.062l-3.57,8.359 c-2.117,4.797-4.312,5.203-5.852,5.203C34.406,22.695,33.672,22.445,33.031,22.039z" />
                  </svg>
                </a>
              </div>

              {/* Bold, Generously Spaced Trust & Guarantee Section with Official Brand Marks */}
              <div
                data-product-stagger="true"
                className=" border-[#171515]/10 pt-16 space-y-10 font-poppins"
              >
                {/* Shipping + Official Courier Marks */}
                <div className="space-y-2.5">
                  <p className="flex items-center gap-2.5 text-[15px] font- text-[#171515]">
                    <Truck className="w-5 h-5 text-[#9E2A30] shrink-0" />
                    <span>Free shipping on all orders</span>
                    <ChevronRight className="w-4 h-4 text-[#171515]/40" />
                  </p>
                  {/* <p className="pl-7.5 text-[13px] text-[var(--text-secondary)]">
                  Delivery:{" "}
                  <span className="font-semibold text-[#171515]">5–12 business days</span> · Ships
                  within 1–3 days
                </p> */}
                  <div className="pl-7.5 text-[13px] text-[var(--text-secondary)] flex flex-wrap items-center gap-y-1">
                    <span>Tracked couriers:</span>
                    <CourierLogos />
                  </div>
                </div>

                {/* Safe Payments + Official Payment Logos */}
                <div className="space-y-2">
                  <p className="flex items-center gap-2.5 text-[15px] font text-[#171515]">
                    <ShieldCheck className="w-5 h-5 text-[#9E2A30] shrink-0" />
                    <span>Safe payments · Secure privacy</span>
                    <ChevronRight className="w-4 h-4 text-[#171515]/40" />
                  </p>
                  <div className="pl-7.5">
                    <PaymentBrandLogos />
                  </div>
                </div>

                {/* Order Guarantee */}
                <div className="space-y-2.5">
                  <p className="flex items-center gap-2.5 text-[15px] font text-[#171515]">
                    <RotateCcw className="w-5 h-5 text-[#9E2A30] shrink-0" />
                    <span>Order guarantee</span>
                    <ChevronRight className="w-4 h-4 text-[#171515]/40" />
                  </p>
                  <div className="pl-7.5 flex flex-wrap gap-2">
                    {ORDER_GUARANTEES.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center gap-1.5 px-3 py-3 rounded-full bg-[#FAF7F2] border border-[#171515]/12 text-[#171515] text-xs font-medium shadow-2xs"
                      >
                        <Check className="size-4 text-green-500" />
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Highlights, Clean Accordion Description & Style Tags */}
              <div
                data-product-stagger="true"
                className=" border-t pt-16 border-[#171515]/10  space-y-5"
              >
                {(product.details || []).length > 0 && (
                  <div className="space-y-2.5">
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2">
                      {product.details.map((detail, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-md font-poppins text-[var(--text-secondary)] "
                        >
                          <Check className="size-4 mt-0.5 shrink-0 text-green-400" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <ProductDescription description={product.description} />

                {product.tags?.length > 0 && (
                  <div className=" border-[#171515]/10 pt-12 border-t flex flex-wrap gap-1.5">
                    {product.tags.map((tag) => (
                      <Link
                        key={tag}
                        href={`/?q=${encodeURIComponent(tag)}#creations`}
                        className="px-3.5 py-2 rounded-full bg-[#EAE2D6]/60 hover:bg-[#171515] hover:text-white text-sm font-medium font-poppins text-[var(--text-secondary)] capitalize transition-colors"
                      >
                        {tag}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Verified Customer Reviews on Mobile/Tablet (< lg) */}
          <div className="lg:hidden">
            <ProductReviewsSection
              reviews={product.reviews || []}
              rating={product.rating}
              reviewsCount={product.reviewsCount}
              categoryName={product.categoryName}
            />
          </div>

          {/* Related Creations Grid — Left-Aligned Header */}
          {relatedProducts.length > 0 && (
            <section className="border-t border-[var(--border-light)] pt-[var(--block-gap)] space-y-[var(--block-gap)]">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="space-y-1">
                  <span className="text-xs font-poppins text-[#9E2A30] font-medium block">
                    Complementary Pieces
                  </span>
                  <h2 className="font-editorial type-h2 text-[var(--text-primary)] font-light">
                    You May Also Admire
                  </h2>
                </div>
                <Link
                  href={`/category/${product.category}`}
                  className="text-xs font-poppins font-medium text-[var(--text-primary)] hover:text-[#9E2A30] transition-colors"
                >
                  View All {product.categoryName} →
                </Link>
              </div>
              <div className="fluid-product-grid">
                {relatedProducts.map((rel) => (
                  <ProductCard key={rel.id} product={rel} />
                ))}
              </div>
            </section>
          )}
        </div>
      </ProductPageReveal>

      {/* Mobile Sticky Buy Bar */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-md border-t border-[var(--border-light)] px-4 py-3 flex items-center gap-3 shadow-[0_-8px_24px_rgba(23,21,21,0.08)]">
        <div className="flex flex-col leading-tight">
          <span className="font-poppins text-lg font-bold text-[#9E2A30]">
            ${price.toFixed(2)}
          </span>
          {hasDiscount && (
            <span className="font-poppins text-[11px] text-[var(--text-muted)] line-through">
              ${originalPrice.toFixed(2)}
            </span>
          )}
        </div>
        <a
          href={product.etsyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 h-11 rounded-full bg-[#9E2A30] hover:bg-[#171515] text-white flex items-center justify-center gap-2 font-poppins text-sm font-semibold transition-colors active:scale-[0.98]"
        >
          {hasDiscount ? `-${discountPct}% · ` : ""}Buy Now
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>
      <div className="h-20 lg:hidden" aria-hidden="true" />
    </>
  );
}
