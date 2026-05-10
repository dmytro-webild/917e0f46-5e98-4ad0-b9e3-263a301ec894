"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureHoverPattern from '@/components/sections/feature/featureHoverPattern/FeatureHoverPattern';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import HeroSplitDoubleCarousel from '@/components/sections/hero/HeroSplitDoubleCarousel';
import MediaAbout from '@/components/sections/about/MediaAbout';
import MetricCardThree from '@/components/sections/metrics/MetricCardThree';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import TestimonialCardTwelve from '@/components/sections/testimonial/TestimonialCardTwelve';
import { Building2, Clock, Gift, ShoppingBag, Truck, Users } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="entrance-slide"
        borderRadius="soft"
        contentWidth="medium"
        sizing="mediumLarge"
        background="floatingGradient"
        cardStyle="gradient-mesh"
        primaryButtonStyle="shadow"
        secondaryButtonStyle="layered"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Weekly Ad",
          id: "weekly-ad",
        },
        {
          name: "Rewards",
          id: "rewards",
        },
        {
          name: "Services",
          id: "services",
        },
        {
          name: "About",
          id: "about",
        },
      ]}
      brandName="Swensen's Markets"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitDoubleCarousel
      background={{
        variant: "gradient-bars",
      }}
      title="Freshness You Can Trust"
      description="Swensen's Markets offers quality local products for your daily needs. Order online for convenient delivery."
      leftCarouselItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/fresh-organic-vegetables-crate-market-stall_23-2147916200.jpg",
          imageAlt: "fresh grocery produce display market",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/two-people-moving-around-eco-store_482257-102074.jpg",
          imageAlt: "grocery market aisles fresh food",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-woman-buying-vegetables_23-2148238119.jpg",
          imageAlt: "market produce section fresh local",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/yellow-green-yellow-peppers-crate_23-2147916093.jpg",
          imageAlt: "fresh grocery market aisle view",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/fresh-vegetables-blue-crates-shelf-with-price-label_23-2147916211.jpg",
          imageAlt: "fresh food market produce aisle",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/various-strawberries-with-display-price-from-local-farmer-market_23-2147920842.jpg",
          imageAlt: "grocery market produce section fresh",
        },
      ]}
      rightCarouselItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/vegetables_23-2148023447.jpg",
          imageAlt: "fresh grocery produce display market",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-vegetable-wicker-basket-vegetable-market_23-2148209777.jpg",
          imageAlt: "grocery market aisles fresh food",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/abstract-blur-supermarket_74190-4403.jpg",
          imageAlt: "market produce section fresh local",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/retailing-supermarket-retail-supermarket-fruits-market_53876-32207.jpg",
          imageAlt: "fresh grocery market aisle view",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-woman-taking-yellow-bell-pepper_23-2148238126.jpg",
          imageAlt: "fresh food market produce aisle",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-bag-with-green-onion_23-2148238138.jpg",
          imageAlt: "grocery market produce section fresh",
        },
      ]}
      buttons={[
        {
          text: "Shop Weekly Ad",
          href: "#weekly-ad",
        },
      ]}
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/cartons-filled-with-healthy-juicy-berries-market_23-2147920818.jpg",
          alt: "Cartons filled with healthy juicy berries in the market",
        },
        {
          src: "http://img.b2bpic.net/free-photo/close-up-ripe-delicious-vegetables_23-2149082596.jpg",
          alt: "Close up on ripe and delicious vegetables",
        },
        {
          src: "http://img.b2bpic.net/free-photo/tomatoes-stall-market-sanarysurmer_268835-3781.jpg",
          alt: "Tomatoes stall in the market of Sanarysurmer",
        },
        {
          src: "http://img.b2bpic.net/free-photo/bunch-organic-vegetables-sale-market-stall_23-2148209746.jpg",
          alt: "Bunch of organic vegetables for sale on market stall",
        },
        {
          src: "http://img.b2bpic.net/free-photo/appetising-variety-vegetables-counter-fresh-tomatoes-cucumber-salad-peppers-carrots_613910-17228.jpg",
          alt: "Appetising variety of vegetables on the counter, fresh tomatoes, cucumber, salad, peppers, carrots.",
        },
      ]}
      marqueeItems={[
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/vegetables-arrangement-market_23-2149050775.jpg",
          alt: "Vegetables arrangement in market",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/cute-eco-toys-kids-indoors_23-2149884399.jpg",
          alt: "Cute eco toys for kids indoors",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/girl-red-holding-green-onions-fruits-store_627829-9479.jpg",
          alt: "Girl in red holding green onions on fruits store",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/fresh-vegetables-with-price-tags-shelf-grocery-store-supermarket_342744-1397.jpg",
          alt: "Fresh vegetables with price tags on shelf in grocery store supermarket",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/autumn-harvest-fair-with-farmers-market-stand-sell-fresh-products-empty-greenmarket-stand-with-various-fruits-veggies-colorful-raw-homegrown-produce-vegetables-marketplace-stall_482257-62640.jpg",
          alt: "Autumn harvest fair with farmers market stand to sell fresh products",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <MediaAbout
      useInvertedBackground={true}
      title="About Swensen's Markets"
      description="Serving the Paul, ID community since 2015, Swensen's Markets provides fresh produce, quality meats, and neighborhood service. Our goal is to make every shopping trip easier."
      imageSrc="http://img.b2bpic.net/free-photo/young-man-black-t-shirt-buying-only-green-vegetables-market_169016-4527.jpg"
      imageAlt="about us local grocery story"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureHoverPattern
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          icon: ShoppingBag,
          title: "Local Produce",
          description: "Fresh items sourced locally whenever possible.",
        },
        {
          icon: Truck,
          title: "Easy Delivery",
          description: "Order online and get it delivered the next day.",
        },
        {
          icon: Gift,
          title: "SwenPerks Rewards",
          description: "Earn points and discounts on your everyday grocery needs.",
        },
      ]}
      title="Why Choose Swensen's?"
      description="Everything we do is designed around our local shoppers."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="four-items-2x2-equal-grid"
      useInvertedBackground={true}
      products={[
        {
          id: "p1",
          name: "Artisan Sourdough Bread",
          price: "$3.99",
          variant: "Bakery",
          imageSrc: "http://img.b2bpic.net/free-photo/fresh-delicious-bread-table_169016-3152.jpg",
        },
        {
          id: "p2",
          name: "Organic Red Apples",
          price: "$1.49/lb",
          variant: "Produce",
          imageSrc: "http://img.b2bpic.net/free-photo/side-close-up-view-fruits-appetizing-apples-cherries-basket_140725-73904.jpg",
        },
        {
          id: "p3",
          name: "Fresh Garden Salad",
          price: "$2.99",
          variant: "Produce",
          imageSrc: "http://img.b2bpic.net/free-photo/photo-vegetables-supermarket-photo-your-advertising_185193-110549.jpg",
        },
        {
          id: "p4",
          name: "Cage-Free Eggs",
          price: "$4.50",
          variant: "Dairy",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-tests-bio-shop-apples-are-organic_482257-81667.jpg",
        },
        {
          id: "p5",
          name: "Fresh Whole Milk",
          price: "$3.79",
          variant: "Dairy",
          imageSrc: "http://img.b2bpic.net/free-photo/bottles-milk-arrangement-still-life_23-2150642896.jpg",
        },
        {
          id: "p6",
          name: "Gourmet Deli Cheese",
          price: "$5.99",
          variant: "Deli",
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-various-cheeses-wooden-table-with-buns_53876-14020.jpg",
        },
      ]}
      title="Featured Essentials"
      description="Top picks and weekly specials at Swensen's."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardThree
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          icon: Building2,
          title: "Store Locations",
          value: "1",
        },
        {
          id: "m2",
          icon: Users,
          title: "Satisfied Customers",
          value: "10k+",
        },
        {
          id: "m3",
          icon: Clock,
          title: "Hours per Week",
          value: "100+",
        },
      ]}
      title="Community Impact"
      description="Proudly serving our neighborhood since 2015."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwelve
      useInvertedBackground={true}
      testimonials={[
        {
          id: "t1",
          name: "Sarah Miller",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-young-women-buying-groceries_23-2149284861.jpg",
        },
        {
          id: "t2",
          name: "David Johnson",
          imageSrc: "http://img.b2bpic.net/free-photo/girl-red-holding-bananas-fruits-store_627829-9465.jpg",
        },
        {
          id: "t3",
          name: "Emily Chen",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-couple-with-paper-bags-full-food_1098-2657.jpg",
        },
        {
          id: "t4",
          name: "Robert Williams",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-women-shopping-together_23-2149151645.jpg",
        },
        {
          id: "t5",
          name: "Patricia Wilson",
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-chooses-fruits-vegetables-supermarket_169016-19507.jpg",
        },
      ]}
      cardTitle="Loved by Neighbors"
      cardTag="Testimonials"
      cardAnimation="slide-up"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "Where is the Paul location?",
          content: "We are located at 113 East Ellis, Paul, ID 83347.",
        },
        {
          id: "q2",
          title: "What are your store hours?",
          content: "Monday-Saturday: 7 am - 10 pm. Sunday: Closed.",
        },
        {
          id: "q3",
          title: "Do you offer delivery?",
          content: "Yes, we offer convenient delivery services. Check our store site for details.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Have questions about Swensen's Markets? We have answers."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={true}
      background={{
        variant: "plain",
      }}
      tag="Contact"
      title="Stay Connected"
      description="Sign up for email specials and store updates."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterMedia
      imageSrc="http://img.b2bpic.net/free-photo/monochrome-portrait-person-with-fresh-produce_23-2151207363.jpg"
      logoText="Swensen's Markets"
      columns={[
        {
          title: "Store",
          items: [
            {
              label: "About",
              href: "#about",
            },
            {
              label: "Contact",
              href: "#contact",
            },
            {
              label: "Locations",
              href: "#",
            },
          ],
        },
        {
          title: "Services",
          items: [
            {
              label: "Weekly Ad",
              href: "#weekly-ad",
            },
            {
              label: "Coupons",
              href: "#",
            },
            {
              label: "FAQs",
              href: "#faq",
            },
          ],
        },
      ]}
      copyrightText="© 2015-2026 Swensen's Markets, Paul location. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
