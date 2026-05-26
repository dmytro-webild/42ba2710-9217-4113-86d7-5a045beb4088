"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardTwentyThree from '@/components/sections/feature/FeatureCardTwentyThree';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import HeroBillboardCarousel from '@/components/sections/hero/HeroBillboardCarousel';
import MediaAbout from '@/components/sections/about/MediaAbout';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="entrance-slide"
        borderRadius="pill"
        contentWidth="compact"
        sizing="mediumLargeSizeMediumTitles"
        background="circleGradient"
        cardStyle="gradient-mesh"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="layered"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Home",
          id: "#home",
        },
        {
          name: "Products",
          id: "#products",
        },
        {
          name: "Features",
          id: "#features",
        },
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
        {
          name: "FAQ",
          id: "#faq",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      button={{
        text: "Shop Now",
        href: "#products",
      }}
      logoSrc="http://img.b2bpic.net/free-photo/two-smartphones-inside-geometric-neon-frame_187299-46537.jpg"
      logoAlt="BYS Store logo"
      brandName="BYS Store"
    />
  </div>

  <div id="home" data-section="home">
      <HeroBillboardCarousel
      background={{
        variant: "plain",
      }}
      title="Elevate Your Game & Wellness"
      description="Discover premium golf accessories and advanced breathing trainers designed to enhance your performance and vitality. Shop smart, live better."
      tag="Featured Products"
      tagAnimation="slide-up"
      buttons={[
        {
          text: "Explore Golf Gear",
          href: "#products",
        },
        {
          text: "Boost Your Health",
          href: "#products",
        },
      ]}
      buttonAnimation="slide-up"
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/view-golf-balls-with-other-paraphernalia_23-2150424606.jpg",
          imageAlt: "Collection of golf accessories",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-athletic-woman-holding-training-mat-while-listening-music-sport-lifestyle-concept_58466-12445.jpg",
          imageAlt: "Modern breathing trainer device",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/golf-equipment-with-dark-background_52683-114937.jpg",
          imageAlt: "Golf bag with organized clubs",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-woman-taking-off-face-mask_23-2149455891.jpg",
          imageAlt: "Person showing improved breathing",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/young-golf-sportsman-warming-up-exercises_171337-6494.jpg",
          imageAlt: "Happy golfer on a sunny course",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/dedicated-female-athlete-having-cross-training-gym-exercising-with-battle-rope_637285-875.jpg",
          imageAlt: "Person engaged in fitness training",
        },
      ]}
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
          id: "golf-clip-1",
          name: "Durable Golf Club Bag Clips",
          price: "$13.99",
          variant: "Set of 6",
          imageSrc: "http://img.b2bpic.net/free-photo/view-golf-sport-equipment_23-2150426535.jpg",
          imageAlt: "Durable Golf Club Bag Clips",
        },
        {
          id: "breathing-trainer-1",
          name: "Breathing Trainer Respirator",
          price: "$29.99",
          variant: "Pro Model",
          imageSrc: "http://img.b2bpic.net/free-photo/view-teenage-boy-using-nebulizer-home-respiratory-health-problems_23-2150573983.jpg",
          imageAlt: "Breathing Trainer Respirator",
        },
        {
          id: "golf-clip-2",
          name: "Putter Clamp Holder Organizer",
          price: "$11.99",
          variant: "Pack of 3",
          imageSrc: "http://img.b2bpic.net/free-photo/flat-lay-golf-balls-frame-with-golf-club_23-2148480841.jpg",
          imageAlt: "Putter Clamp Holder Organizer",
        },
        {
          id: "breathing-trainer-2",
          name: "Compact Breathing Enhancer",
          price: "$24.50",
          variant: "Travel Size",
          imageSrc: "http://img.b2bpic.net/free-photo/yoga-sport-home-concept-young-woman-sitting-bright-rome-with-mobile-phone-doing-workout_1258-200247.jpg",
          imageAlt: "Compact Breathing Enhancer",
        },
        {
          id: "golf-clip-3",
          name: "Plastic Golf Accessories Kit",
          price: "$18.00",
          variant: "Beginner Set",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-hand-placing-golf-ball_23-2148295311.jpg",
          imageAlt: "Plastic Golf Accessories Kit",
        },
        {
          id: "breathing-trainer-3",
          name: "Digital Respiratory Trainer",
          price: "$39.99",
          variant: "Elite Version",
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-woman-using-nebulizer_23-2150577334.jpg",
          imageAlt: "Digital Respiratory Trainer",
        },
      ]}
      title="Our Bestselling Essentials"
      description="Hand-picked for quality and performance, these products are designed to make a real difference in your game and daily well-being."
      tag="Shop Now"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyThree
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          id: "f1",
          title: "Superior Organization",
          tags: [
            "Golf Clips",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/view-golf-ball-with-tees_23-2150426543.jpg",
          imageAlt: "Organized golf clubs",
        },
        {
          id: "f2",
          title: "Enhanced Lung Capacity",
          tags: [
            "Breathing Trainer",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-woman-doing-exercises-gym_1153-8690.jpg",
          imageAlt: "Person taking a deep breath",
        },
        {
          id: "f3",
          title: "Effortless Convenience",
          tags: [
            "Golf Clips",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/view-golf-tees-with-balls_23-2150426507.jpg",
          imageAlt: "Person easily attaching a golf clip",
        },
      ]}
      title="Why Choose BYS Store Products?"
      description="Our carefully selected items offer unmatched quality, innovative design, and tangible benefits for both your leisure and health."
    />
  </div>

  <div id="about" data-section="about">
      <MediaAbout
      useInvertedBackground={true}
      title="About BYS Store"
      description="At BYS Store, we're dedicated to bringing you high-quality, practical products that improve your lifestyle. From essential golf accessories to innovative health trainers, we carefully curate our collection to ensure durability, effectiveness, and customer satisfaction. We believe in making quality accessible."
      tag="Our Mission"
      imageSrc="http://img.b2bpic.net/free-photo/real-estate-fancy-font-concept_53876-124940.jpg"
      imageAlt="Modern e-commerce store interior"
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "GolfLink",
        "FitnessHub",
        "WellnessPro",
        "ActiveLife",
        "SportGear Co.",
        "HealthTrack",
        "ProGolfer Solutions",
      ]}
      title="Trusted by Thousands of Enthusiasts"
      description="Our products are loved by a community of golfers and wellness seekers worldwide. Join the growing number of satisfied customers who choose BYS Store."
      speed={40}
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSixteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          name: "Mark S.",
          role: "Amateur Golfer",
          company: "Golf Enthusiast",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smile-face-green-ball-with-golden-five-stars-customer-client-survey-satisfaction-after-use-product-service-concept-by-3d-render_616485-67.jpg",
          imageAlt: "Mark S.",
        },
        {
          id: "2",
          name: "Jessica L.",
          role: "Fitness Coach",
          company: "Wellness Advocate",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-young-woman-with-curly-hair_23-2151317381.jpg",
          imageAlt: "Jessica L.",
        },
        {
          id: "3",
          name: "David K.",
          role: "Recreational Player",
          company: "Weekend Golfer",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-shopping-clothes_23-2149187303.jpg",
          imageAlt: "David K.",
        },
        {
          id: "4",
          name: "Sarah P.",
          role: "Yoga Instructor",
          company: "Mindful Living",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/picture-happy-man-black-board-with-text-successful_176420-2905.jpg",
          imageAlt: "Sarah P.",
        },
        {
          id: "5",
          name: "Tom R.",
          role: "Sports Enthusiast",
          company: "Active Lifestyle",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-smiley-woman-outside_23-2149037635.jpg",
          imageAlt: "Tom R.",
        },
        {
          id: "6",
          name: "Emily C.",
          role: "Health Blogger",
          company: "Breathwork Expert",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/relaxed-girl-practicing-yoga-outdoor_23-2148201450.jpg",
          imageAlt: "Emily C.",
        },
      ]}
      kpiItems={[
        {
          value: "99%",
          label: "Satisfaction Rate",
        },
        {
          value: "10K+",
          label: "Happy Golfers",
        },
        {
          value: "5K+",
          label: "Health Boosts",
        },
      ]}
      title="What Our Customers Say"
      description="Hear directly from our happy customers about how BYS Store products have made a difference in their golf game and daily health."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "What materials are the golf club clips made of?",
          content: "Our golf club bag clips are crafted from high-durability, lightweight plastic designed to withstand regular use and varying weather conditions on the course.",
        },
        {
          id: "q2",
          title: "How do I use the breathing trainer respirator?",
          content: "Each breathing trainer comes with a detailed user manual. Generally, you'll adjust the resistance level and then inhale/exhale through the device to strengthen your respiratory muscles. We recommend consulting a healthcare professional for personalized guidance.",
        },
        {
          id: "q3",
          title: "What is your shipping policy?",
          content: "We offer standard and expedited shipping options. Orders are typically processed within 1-2 business days. You can find detailed shipping rates and estimated delivery times on our shipping information page.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Find quick answers to the most common questions about our products, orders, and shipping."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={true}
      background={{
        variant: "plain",
      }}
      tag="Get in Touch"
      tagAnimation="slide-up"
      title="Have Questions? We're Here to Help!"
      description="Whether you need assistance with an order, have product inquiries, or just want to provide feedback, our team is ready to assist you. Contact us today!"
      buttons={[
        {
          text: "Send Us an Email",
          href: "mailto:support@bysstore.com",
        },
        {
          text: "Visit Our Help Center",
          href: "#",
        },
      ]}
      buttonAnimation="slide-up"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      logoText="BYS Store"
      columns={[
        {
          title: "Products",
          items: [
            {
              label: "Golf Accessories",
              href: "#products",
            },
            {
              label: "Breathing Trainers",
              href: "#products",
            },
            {
              label: "New Arrivals",
              href: "#products",
            },
          ],
        },
        {
          title: "Company",
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Customer Reviews",
              href: "#testimonials",
            },
            {
              label: "Contact Us",
              href: "#contact",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "FAQ",
              href: "#faq",
            },
            {
              label: "Shipping Info",
              href: "#",
            },
            {
              label: "Returns & Refunds",
              href: "#",
            },
          ],
        },
      ]}
      copyrightText="© 2024 BYS Store. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
