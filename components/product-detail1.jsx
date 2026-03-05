"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { CircleCheck, Star, StarHalf, Heart } from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import z from "zod";

import { cn } from "@/lib/utils";

import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Field, FieldLabel } from "@/components/ui/field";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useCart } from "../context/CartContext";

const MAX_STARS = 5;

const PRODUCT_DETAILS = {
  name: "Urban Chill Jacket",
  color: "navy",
  size: "m",
  reviews: {
    rate: 3.5,
    totalReviewers: "5.8k",
  },
  description:
    "This denim puffer jacket blends warmth and street style, featuring tonal blue shades for a distinctive look that's both bold and versatile. Designed for comfort in any season.",
  price: {
    regular: 80.0,
    sale: 69.0,
    currency: "USD",
  },
  hinges: {
    size: {
      label: "Select size",
      id: "size",
      name: "size",
      options: [
        { id: "xs", label: "XS", value: "xs", stockInfo: { stockStatusCode: "OUT_OF_STOCK" } },
        { id: "s", label: "S", value: "s", stockInfo: { stockStatusCode: "OUT_OF_STOCK" } },
        { id: "m", label: "M", value: "m", stockInfo: { stockStatusCode: "IN_STOCK" } },
        { id: "l", label: "L", value: "l", stockInfo: { stockStatusCode: "IN_STOCK" } },
        { id: "xl", label: "XL", value: "xl", stockInfo: { stockStatusCode: "IN_STOCK" } },
      ],
    },
    color: {
      label: "Select color",
      id: "color",
      name: "color",
      options: [
        { id: "black", label: "Black", value: "black", hex: "#1a1a1a" },
        { id: "white", label: "White", value: "white", hex: "#f5f5f5" },
        { id: "navy", label: "Navy", value: "navy", hex: "#1e3a5f" },
        { id: "gray", label: "Gray", value: "gray", hex: "#6b7280" },
      ],
    },
  },
  images: [
    {
      srcset:
        "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/ecommerce/clothes/pexels-cottonbro-6764033-3.jpg 1920w, https://deifkwefumgah.cloudfront.net/shadcnblocks/block/ecommerce/clothes/pexels-cottonbro-6764033-2.jpg 1280w, https://deifkwefumgah.cloudfront.net/shadcnblocks/block/ecommerce/clothes/pexels-cottonbro-6764033-1.jpg 640w",
      src: "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/ecommerce/clothes/pexels-cottonbro-6764033-3.jpg",
      alt: "",
      width: 1920,
      height: 2880,
      sizes: "(min-width: 1920px) 1920px, (min-width: 1280px) 1280px, 100vw",
    },
    {
      srcset:
        "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/ecommerce/clothes/pexels-cottonbro-6764699-3.jpg 1920w, https://deifkwefumgah.cloudfront.net/shadcnblocks/block/ecommerce/clothes/pexels-cottonbro-6764699-2.jpg 1280w, https://deifkwefumgah.cloudfront.net/shadcnblocks/block/ecommerce/clothes/pexels-cottonbro-6764699-2.jpg 640w",
      src: "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/ecommerce/clothes/pexels-cottonbro-6764699-3.jpg",
      alt: "",
      width: 1920,
      height: 2880,
      sizes: "(min-width: 1920px) 1920px, (min-width: 1280px) 1280px, 100vw",
    },
    {
      srcset:
        "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/ecommerce/clothes/pexels-cottonbro-6764036-3.jpg 1920w, https://deifkwefumgah.cloudfront.net/shadcnblocks/block/ecommerce/clothes/pexels-cottonbro-6764036-2.jpg 1280w, https://deifkwefumgah.cloudfront.net/shadcnblocks/block/ecommerce/clothes/pexels-cottonbro-6764036-1.jpg 640w",
      src: "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/ecommerce/clothes/pexels-cottonbro-6764036-3.jpg",
      alt: "",
      width: 1920,
      height: 2880,
      sizes: "(min-width: 1920px) 1920px, (min-width: 1280px) 1280px, 100vw",
    },
    {
      srcset:
        "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/ecommerce/clothes/pexels-cottonbro-6764040-3.jpg 1920w, https://deifkwefumgah.cloudfront.net/shadcnblocks/block/ecommerce/clothes/pexels-cottonbro-6764040-2.jpg 1280w, https://deifkwefumgah.cloudfront.net/shadcnblocks/block/ecommerce/clothes/pexels-cottonbro-6764040-1.jpg 640w",
      src: "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/ecommerce/clothes/pexels-cottonbro-6764040-3.jpg",
      alt: "",
      width: 1920,
      height: 2880,
      sizes: "(min-width: 1920px) 1920px, (min-width: 1280px) 1280px, 100vw",
    },
  ],
};

const DEFAULT_SIZE_OPTIONS = [
  { id: "s", label: "S", value: "s", stockInfo: { stockStatusCode: "IN_STOCK" } },
  { id: "m", label: "M", value: "m", stockInfo: { stockStatusCode: "IN_STOCK" } },
  { id: "l", label: "L", value: "l", stockInfo: { stockStatusCode: "IN_STOCK" } },
  { id: "xl", label: "XL", value: "xl", stockInfo: { stockStatusCode: "IN_STOCK" } },
];

const DEFAULT_COLOR_OPTIONS = [
  { id: "black", label: "Black", value: "black", hex: "#1a1a1a" },
  { id: "white", label: "White", value: "white", hex: "#f5f5f5" },
  { id: "navy", label: "Navy", value: "navy", hex: "#1e3a5f" },
  { id: "gray", label: "Gray", value: "gray", hex: "#6b7280" },
];

/**
 * Map app product (id, name, price, oldPrice, image, hoverImage, rating, reviews, ...) to block format.
 */
function mapProductToDetails(product) {
  const images = [product.image, product.hoverImage].filter(Boolean);
  if (images.length === 0 && product.image) images.push(product.image);
  return {
    name: product.name,
    color: "black",
    size: "m",
    reviews: {
      rate: product.rating ?? 4,
      totalReviewers: product.reviews != null ? String(product.reviews) : "0",
    },
    description: "High-quality product, suitable for everyday use. Elegant design, easy to style. Durable material, easy to care for.",
    price: {
      regular: product.oldPrice ?? product.price,
      sale: product.oldPrice > product.price ? product.price : null,
      currency: "USD",
    },
    hinges: {
      size: {
        label: "Select size",
        id: "size",
        name: "size",
        options: DEFAULT_SIZE_OPTIONS,
      },
      color: {
        label: "Select color",
        id: "color",
        name: "color",
        options: DEFAULT_COLOR_OPTIONS,
      },
    },
    images: images.map((src) => ({
      src,
      srcset: `${src} 640w`,
      alt: product.name,
      width: 640,
      height: 640,
      sizes: "100vw",
    })),
  };
}

const ProductDetail1 = ({ className, product: productProp, details: detailsProp }) => {
  const details = detailsProp ?? (productProp ? mapProductToDetails(productProp) : PRODUCT_DETAILS);
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const product = productProp ?? null;
  return (
    <section className={cn("py-12 md:py-16", className)}>
      <div className="container max-w-none w-full px-0">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12 xl:gap-16">
          <div>
            <ProductImages images={details.images} />
          </div>
          <div className="space-y-6">
            <div className="space-y-4">
              <div>
                <h1 className="text-4xl font-bold tracking-tight lg:text-5xl">
                  {details.name}
                </h1>
                <div className="mt-3 flex flex-wrap items-center gap-4">
                  <Reviews
                    rate={details.reviews.rate}
                    totalReviewers={details.reviews.totalReviewers}
                  />
                  <Badge variant="secondary">
                    <CircleCheck />
                    In Stock
                  </Badge>
                </div>
                <div className="mt-4">
                  <Price {...details.price} />
                </div>
              </div>

              <p className="text-muted-foreground">
                {details.description}
              </p>
            </div>

            <ProductForm
              hinges={details.hinges}
              selected={{
                size: details.size,
                color: details.color,
                quantity: 1,
              }}
            />

            <ProductInfo
              info={[
                { label: "Material", value: "Premium quality" },
                { label: "Warranty", value: "12 months" },
                { label: "Shipping", value: "Nationwide" },
                { label: "Returns", value: "7 days" },
              ]}
            />

            <div className="flex gap-3 mt-6">
              <Button
                size="lg"
                className="flex-1"
                onClick={() => product && addToCart(product)}
                disabled={!product}
              >
                Add to Cart
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="shrink-0 px-4"
                onClick={() => product && toggleWishlist(product)}
                disabled={!product}
                aria-label={product && isInWishlist(product.id) ? "Remove from wishlist" : "Add to wishlist"}
              >
                <Heart
                  size={22}
                  className={product && isInWishlist(product.id) ? "fill-current text-destructive" : ""}
                />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ProductInfo = ({
  info
}) => {
  if (!info) return;

  return (
    <div>
      <h2 className="mb-4 text-lg font-semibold">Product Details</h2>
      <dl>
        {info.map((item, index) => (
          <div
            key={`product-detail-1-info-${index}`}
            className="flex items-center justify-between border-b py-3 last:border-b-0">
            <dt className="text-sm font-medium text-muted-foreground">
              {item.label}
            </dt>
            <dd className="text-sm font-medium">{item.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
};

const ProductImages = ({
  images
}) => {
  return (
    <Carousel opts={{ loop: true, align: "start" }}>
      <CarouselContent className="ml-0 gap-0">
        {images.map((img, index) => (
          <CarouselItem
            className="pl-0 basis-full"
            key={`product-detail-1-image-${index}`}>
            <AspectRatio ratio={1} className="overflow-hidden rounded-lg bg-muted">
              <img
                src={img.src}
                srcSet={img.srcset}
                alt={img.alt}
                width={img.width}
                height={img.height}
                sizes={img.sizes}
                className="block size-full object-cover object-center"
              />
            </AspectRatio>
          </CarouselItem>
        ))}
      </CarouselContent>
      {images.length > 1 && (
        <>
          <CarouselPrevious className="left-2 top-1/2 -translate-y-1/2 md:left-4" />
          <CarouselNext className="right-2 top-1/2 -translate-y-1/2 md:right-4" />
        </>
      )}
    </Carousel>
  );
};

const Reviews = ({
  rate,
  totalReviewers
}) => {
  const renderStars = () => {
    const fullStars = Math.floor(rate);
    const hasHalfStar = rate % 1 >= 0.5;
    const emptyStars = MAX_STARS - fullStars - (hasHalfStar ? 1 : 0);

    const stars = [];

    for (let i = 0; i < fullStars; i++) {
      stars.push(<Star
        key={`product-detail-1-star-full-${i}`}
        className="size-4 fill-yellow-500 stroke-yellow-500" />);
    }

    if (hasHalfStar) {
      stars.push(<div key="product-detail-1-half-star" className="relative size-4">
        <StarHalf
          className="absolute top-0 right-0 size-full fill-yellow-500 stroke-yellow-500" />
        <StarHalf
          className="absolute top-0 left-0 size-full -scale-x-100 fill-black/15 stroke-black/15 dark:invert" />
      </div>);
    }

    for (let i = 0; i < emptyStars; i++) {
      stars.push(<Star
        key={`product-detail-1-star-empty-${i}`}
        className="size-4 fill-black/15 stroke-black/15 dark:invert" />);
    }

    return stars;
  };

  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-1">{renderStars()}</div>
      {totalReviewers && (
        <p
          className="text-base leading-none font-medium whitespace-nowrap text-muted-foreground">
          {totalReviewers} reviews
        </p>
      )}
    </div>
  );
};

const formSchema = z.object({
  color: z.string(),
  quantity: z.number().min(1),
  size: z.string(),
});

const ProductForm = ({
  hinges,
  selected
}) => {
  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      color: selected?.color,
      size: selected?.size,
      quantity: selected?.quantity,
    },
  });

  function onSubmit(values) {
    console.log(values);
  }

  const sizeHinges = hinges?.size;
  const colorHinges = hinges?.color;

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
      {colorHinges && (
        <Controller
          control={form.control}
          name={colorHinges.name}
          render={({ field }) => (
            <Field>
              <FieldLabel className="text-base font-semibold" asChild>
                <h2>{colorHinges.label}</h2>
              </FieldLabel>
              <ColorRadioGroup field={field} options={colorHinges.options} />
            </Field>
          )} />
      )}
      {sizeHinges && (
        <Controller
          control={form.control}
          name={sizeHinges.name}
          render={({ field }) => (
            <Field>
              <FieldLabel className="text-base font-semibold" asChild>
                <h2>{sizeHinges.label}</h2>
              </FieldLabel>
              <SizeRadioGroup field={field} options={sizeHinges.options} />
            </Field>
          )} />
      )}
    </form>
  );
};

const Price = ({
  regular,
  sale,
  currency
}) => {
  if (!regular || !currency) return;

  const formatCurrency = (
    value,
    currency = "USD",
    locale = "en-US",
  ) => {
    return new Intl.NumberFormat(locale, {
      style: "currency",
      currency,
    }).format(value);
  };

  return (
    <div className="flex items-center gap-2">
      {sale && (
        <span className="text-right text-2xl font-bold text-primary">
          {formatCurrency(sale, currency)}
        </span>
      )}
      <span
        className={`text-right text-2xl font-bold ${
          sale ? "text-muted-foreground line-through" : "text-foreground"
        }`}>
        {formatCurrency(regular, currency)}
      </span>
    </div>
  );
};

const SizeRadioGroup = ({ options, field }) => {
  if (!options) return null;
  const value = field.value != null && field.value !== "" ? String(field.value) : undefined;

  return (
    <RadioGroup
      value={value}
      onValueChange={(v) => field.onChange(v)}
      className="flex flex-wrap gap-3"
    >
      {options.map((item, index) => (
        <SizeOption
          key={`product-detail-1-size-${index}`}
          selectedValue={value}
          stockInfo={item.stockInfo}
          id={item.id}
          label={item.label ?? item.value}
          value={item.value}
        />
      ))}
    </RadioGroup>
  );
};

const SizeOption = ({ id, label, stockInfo, value, selectedValue }) => {
  const isOutOfStock = stockInfo?.stockStatusCode === "OUT_OF_STOCK";
  const isChecked = selectedValue === value;

  return (
    <label
      className={cn(
        "relative flex h-10 min-w-[4rem] cursor-pointer items-center justify-center rounded-md border px-4 text-sm font-medium transition-colors",
        "border-input text-foreground hover:bg-accent hover:text-accent-foreground",
        "disabled:pointer-events-none disabled:opacity-50",
        isChecked && "border-primary bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground"
      )}
      style={{ pointerEvents: isOutOfStock ? "none" : undefined }}
    >
      <RadioGroupItem value={value} disabled={isOutOfStock} className="sr-only" />
      <span className="uppercase">{label}</span>
      {isOutOfStock && (
        <div className="absolute inset-0 flex items-center justify-center rounded-md bg-muted/60">
          <div className="h-px w-full rotate-45 bg-muted-foreground/40" />
        </div>
      )}
    </label>
  );
};

const ColorRadioGroup = ({ options, field }) => {
  if (!options) return null;
  const value = field.value != null && field.value !== "" ? String(field.value) : undefined;

  return (
    <RadioGroup
      value={value}
      onValueChange={(v) => field.onChange(v)}
      className="flex flex-wrap gap-3"
    >
      {options.map((item, index) => (
        <ColorOption
          key={`product-detail-1-color-${index}`}
          id={item.id}
          label={item.label}
          value={item.value}
          hex={item.hex}
        />
      ))}
    </RadioGroup>
  );
};

const ColorOption = ({ id, value, label, hex }) => {
  const isLight = hex && (hex === "#f5f5f5" || hex === "#ffffff" || hex.toLowerCase() === "#fff");

  return (
    <RadioGroupItem
      id={id}
      value={value}
      className="relative flex h-9 w-9 shrink-0 cursor-pointer rounded-full border-2 border-input transition-[border-color,box-shadow] hover:border-primary/50 data-[state=checked]:border-primary data-[state=checked]:ring-2 data-[state=checked]:ring-primary/20 [&>:first-child]:hidden"
      style={{ backgroundColor: hex ?? undefined }}
      title={label}
    >
      {isLight && (
        <span className="absolute inset-0 rounded-full border border-border" aria-hidden />
      )}
      <span className="sr-only">{label}</span>
    </RadioGroupItem>
  );
};

export { ProductDetail1 };
