"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleMinimal from '@/components/navbar/NavbarStyleMinimal';
import HeroBillboardScroll from '@/components/sections/hero/HeroBillboardScroll';
import AboutFeature from '@/components/sections/about/AboutFeature';
import FeatureCardEight from '@/components/sections/feature/FeatureCardEight';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import PricingCardTwo from '@/components/sections/pricing/PricingCardTwo';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FooterSocial from '@/components/sections/footer/FooterSocial';
import { Crown, Facebook, Instagram, Linkedin, Sparkles, Star, Twitter, Utensils, Waves } from 'lucide-react';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="text-stagger"
      defaultTextAnimation="background-highlight"
      borderRadius="rounded"
      contentWidth="large"
      sizing="small"
      background="animatedGrid"
      cardStyle="glass-depth"
      primaryButtonStyle="shadow"
      secondaryButtonStyle="layered"
      showBlurBottom={true}
    >
      <div id="nav" data-section="nav">
        <NavbarStyleMinimal
          logoSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764060593134-0vc6uxlw.jpg"
          logoAlt="Luxury Hotel Logo"
          brandName="Serenity Resort"
          button={{
            text: "Book Now",
            href: "#pricing"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardScroll
          tag="Welcome to Serenity"
          title="Experience Luxury Like Never Before"
          description="Discover world-class hospitality, stunning ocean views, and unforgettable moments at our premium beachfront resort. Your perfect getaway awaits."
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764060593923-zdy1hrx2.jpg"
          imageAlt="Luxury beachfront hotel resort at sunset"
          buttons={[
            {
              text: "Book Your Stay",
              href: "#pricing"
            },
            {
              text: "Explore Rooms",
              href: "#rooms"
            }
          ]}
        />
      </div>

      <div id="about" data-section="about">
        <AboutFeature
          title="Why Choose Serenity Resort? We offer exceptional amenities, dedicated service, breathtaking views, and unforgettable experiences that make your stay truly memorable."
          features={[
            {
              icon: Waves,
              title: "Beachfront Paradise",
              description: "Wake up to pristine sandy beaches and crystal-clear waters. Direct beach access with premium lounging areas and water sports facilities."
            },
            {
              icon: Utensils,
              title: "Fine Dining",
              description: "Michelin-inspired cuisine from our award-winning chefs. Multiple restaurants offering international and local specialties with breathtaking ocean views."
            },
            {
              icon: Sparkles,
              title: "Wellness Retreat",
              description: "Full-service spa offering rejuvenating treatments, yoga classes, and wellness programs designed for your ultimate relaxation and renewal."
            },
            {
              icon: Sparkles,
              title: "Luxury Rooms",
              description: "Spacious suites with premium furnishings, modern technology, marble bathrooms, and private balconies overlooking the ocean or gardens."
            }
          ]}
        />
      </div>

      <div id="services" data-section="services">
        <FeatureCardEight
          title="Our Premium Services"
          description="From the moment you arrive, our dedicated staff ensures every detail of your stay is perfect. Discover what makes us special."
          tag="Guest Services"
          textboxLayout="default"
          features={[
            {
              id: 1,
              title: "Concierge Service",
              description: "Our expert concierge team handles restaurant reservations, local tours, transportation, and any special requests 24/7.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764060599309-stju7x1f.jpg",
              imageAlt: "Professional concierge at hotel desk"
            },
            {
              id: 2,
              title: "Housekeeping",
              description: "Immaculate rooms maintained to perfection with premium linens, daily cleaning, and personalized turndown service available.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764060600035-75wwe0cj.jpg",
              imageAlt: "Hotel housekeeping service cleaning room"
            },
            {
              id: 3,
              title: "Valet Parking",
              description: "Complimentary valet parking service with secure underground parking, car wash, and vehicle maintenance assistance.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764060600782-d46ww6ht.jpg",
              imageAlt: "Luxury valet parking service"
            },
            {
              id: 4,
              title: "Event Management",
              description: "Elegant venues and professional event coordination for weddings, conferences, celebrations, and special occasions.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764060601522-saacs22m.jpg",
              imageAlt: "Luxury event venue ballroom setup"
            }
          ]}
        />
      </div>

      <div id="rooms" data-section="rooms">
        <ProductCardTwo
          title="Luxury Room Collection"
          description="Choose from our exquisite selection of rooms, each designed with elegance and comfort in mind. All rooms feature ocean views, premium amenities, and modern technology."
          tag="Available Rooms"
          textboxLayout="default"
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          products={[
            {
              id: "1",
              brand: "Serenity Resort",
              name: "Standard Room",
              price: "$199/night",
              rating: 4,
              reviewCount: "2.3k",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764060602248-wfmi44qn.jpg",
              imageAlt: "Standard hotel room with modern furniture"
            },
            {
              id: "2",
              brand: "Serenity Resort",
              name: "Deluxe Suite",
              price: "$349/night",
              rating: 5,
              reviewCount: "3.8k",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764060603100-7pi9ezuf.jpg",
              imageAlt: "Deluxe suite with premium furnishings"
            },
            {
              id: "3",
              brand: "Serenity Resort",
              name: "Presidential Suite",
              price: "$599/night",
              rating: 5,
              reviewCount: "1.2k",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764060603720-2ji1qsd2.jpg",
              imageAlt: "Presidential suite luxury penthouse"
            }
          ]}
        />
      </div>

      <div id="pricing" data-section="pricing">
        <PricingCardTwo
          title="Flexible Booking Plans"
          description="Simple, transparent pricing with no hidden fees. Choose the plan that works best for your stay."
          tag="Special Rates Available"
          textboxLayout="default"
          animationType="slide-up"
          plans={[
            {
              id: "standard",
              badge: "Popular",
              badgeIcon: Star,
              price: "$199/night",
              subtitle: "Perfect for a relaxing getaway",
              buttons: [
                {
                  text: "Book Standard",
                  href: "#contact"
                },
                {
                  text: "View Details"
                }
              ],
              features: [
                "Comfortable room with garden or city view",
                "Daily breakfast included",
                "Access to pool and fitness center",
                "Free Wi-Fi throughout hotel",
                "24-hour room service"
              ]
            },
            {
              id: "deluxe",
              badge: "Best Value",
              badgeIcon: Sparkles,
              price: "$349/night",
              subtitle: "Experience true luxury and comfort",
              buttons: [
                {
                  text: "Book Deluxe",
                  href: "#contact"
                },
                {
                  text: "View Details"
                }
              ],
              features: [
                "Spacious suite with ocean view",
                "Premium breakfast and afternoon tea",
                "Spa credits worth $50",
                "Priority restaurant reservations",
                "Complimentary valet parking",
                "Concierge service"
              ]
            },
            {
              id: "presidential",
              badge: "Luxury",
              badgeIcon: Crown,
              price: "$599/night",
              subtitle: "Ultimate luxury experience",
              buttons: [
                {
                  text: "Book Presidential",
                  href: "#contact"
                },
                {
                  text: "View Details"
                }
              ],
              features: [
                "Penthouse suite with private infinity pool",
                "Gourmet dining experiences included",
                "Full spa treatments and wellness package",
                "Personal butler service",
                "Exclusive lounge access",
                "Private beach area",
                "Helicopter tours available"
              ]
            }
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardTwo
          title="Guest Experiences"
          description="Hear from our satisfied guests about their unforgettable stays at Serenity Resort."
          tag="Guest Reviews"
          textboxLayout="default"
          animationType="slide-up"
          testimonials={[
            {
              id: "1",
              name: "Sarah Johnson",
              role: "CEO, Tech Company",
              testimonial: "An absolutely stunning resort with impeccable service. The ocean views from our suite were breathtaking, and the staff anticipated our every need. We're already planning our next visit!",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764060604470-6yjgmeej.jpg",
              imageAlt: "Portrait of Sarah Johnson"
            },
            {
              id: "2",
              name: "Michael Chen",
              role: "Travel Journalist",
              testimonial: "I've visited countless luxury resorts worldwide, and Serenity stands out for its genuine hospitality and attention to detail. The spa experience was transformative, and the dining was exceptional.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764060605293-h8ditimq.jpg",
              imageAlt: "Portrait of Michael Chen"
            },
            {
              id: "3",
              name: "Emily Rodriguez",
              role: "Wedding Planner",
              testimonial: "We hosted our wedding at Serenity Resort and it was perfect. The event team coordinated everything flawlessly, the venue was stunning, and our guests are still talking about the experience.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764060605788-u7wulp7w.jpg",
              imageAlt: "Portrait of Emily Rodriguez"
            },
            {
              id: "4",
              name: "David Williams",
              role: "Business Executive",
              testimonial: "Excellent facilities for both leisure and business. The conference rooms are state-of-the-art, the internet is reliable, and I was able to enjoy a relaxing sunset between meetings. Perfect balance!",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764060606428-26o9xoh1.jpg",
              imageAlt: "Portrait of David Williams"
            },
            {
              id: "5",
              name: "Lisa Anderson",
              role: "Luxury Travel Blogger",
              testimonial: "From the moment we arrived until the moment we left, everything was handled with grace and elegance. The concierge team made our anniversary celebration truly special. Highly recommended!",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764060607175-c15kua39.jpg",
              imageAlt: "Portrait of Lisa Anderson"
            },
            {
              id: "6",
              name: "James Park",
              role: "Family Vacation",
              testimonial: "Perfect family getaway! The kids loved the beach and pool, while my wife and I enjoyed the spa. The restaurants accommodated all our dietary needs perfectly. Can't wait to return!",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764060607982-tyuu3co7.jpg",
              imageAlt: "Portrait of James Park"
            }
          ]}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqSplitText
          sideTitle="Frequently Asked Questions"
          sideDescription="Find answers to common questions about our resort, booking process, and amenities."
          textPosition="left"
          animationType="smooth"
          faqs={[
            {
              id: "1",
              title: "What is the check-in and check-out time?",
              content: "Standard check-in is at 3:00 PM and check-out is at 11:00 AM. Early check-in (from 12:00 PM) and late check-out (until 3:00 PM) may be available upon request, subject to availability and possible additional charges."
            },
            {
              id: "2",
              title: "Do you offer airport transportation?",
              content: "Yes! We offer complimentary airport shuttle service for all guests. Simply provide your flight details at the time of booking. Private car service and helicopter transfers are also available upon request for an additional fee."
            },
            {
              id: "3",
              title: "What is your cancellation policy?",
              content: "Most bookings can be cancelled free of charge up to 7 days before arrival. Cancellations within 7 days may incur a one-night charge. Non-refundable rates are subject to the booking terms and cannot be modified or cancelled."
            },
            {
              id: "4",
              title: "Are pets allowed at the resort?",
              content: "Yes, we welcome well-behaved pets! There is a one-time pet fee of $50 per stay, plus a small daily charge of $25. Pets must be kept in the room when unattended and will need to be declared at booking."
            },
            {
              id: "5",
              title: "What dining options are available?",
              content: "We operate three restaurants on property: 'Oceanside' fine dining with international cuisine, 'Tropic Café' for casual dining with local specialties, and 'Beach Bar & Grill' for light fare and drinks. Room service is available 24/7."
            },
            {
              id: "6",
              title: "Is WiFi included in the room rate?",
              content: "Yes, complimentary high-speed WiFi is included for all guests throughout the entire resort. We also offer a business center with computers and printing facilities for your convenience."
            }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplit
          tag="Stay Connected"
          title="Subscribe to Our Newsletter"
          description="Get exclusive offers, travel tips, and updates about special events directly to your inbox. Join our community of delighted travelers."
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764060608699-7m6vjo1h.jpg"
          imageAlt="Luxury resort at night with scenic ocean view"
          mediaPosition="right"
          inputPlaceholder="Enter your email"
          buttonText="Subscribe"
          termsText="We respect your privacy. Unsubscribe anytime. Check out our Privacy Policy."
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterSocial
          logoText="Serenity Resort"
          copyrightText="© 2024 Serenity Resort. All rights reserved."
          columns={[
            {
              title: "Book & Explore",
              items: [
                {
                  label: "Book a Room",
                  href: "#pricing"
                },
                {
                  label: "View Gallery",
                  href: "#rooms"
                },
                {
                  label: "Check Availability",
                  href: "#pricing"
                },
                {
                  label: "Special Offers",
                  href: "#pricing"
                }
              ]
            },
            {
              title: "Our Resort",
              items: [
                {
                  label: "About Us",
                  href: "#about"
                },
                {
                  label: "Services",
                  href: "#services"
                },
                {
                  label: "Amenities",
                  href: "#about"
                },
                {
                  label: "FAQs",
                  href: "#faq"
                }
              ]
            },
            {
              title: "Contact",
              items: [
                {
                  label: "+1 (555) 123-4567",
                  href: "tel:+15551234567"
                },
                {
                  label: "info@serenityresort.com",
                  href: "mailto:info@serenityresort.com"
                },
                {
                  label: "123 Beach Boulevard",
                  href: "#"
                },
                {
                  label: "Island Paradise, PC 12345",
                  href: "#"
                }
              ]
            },
            {
              title: "Legal",
              items: [
                {
                  label: "Privacy Policy",
                  href: "/privacy"
                },
                {
                  label: "Terms & Conditions",
                  href: "/terms"
                },
                {
                  label: "Cookie Policy",
                  href: "/cookies"
                }
              ]
            }
          ]}
          socialLinks={[
            {
              icon: Facebook,
              href: "https://facebook.com/serenityresort",
              ariaLabel: "Follow us on Facebook"
            },
            {
              icon: Instagram,
              href: "https://instagram.com/serenityresort",
              ariaLabel: "Follow us on Instagram"
            },
            {
              icon: Twitter,
              href: "https://twitter.com/serenityresort",
              ariaLabel: "Follow us on Twitter"
            },
            {
              icon: Linkedin,
              href: "https://linkedin.com/company/serenityresort",
              ariaLabel: "Connect on LinkedIn"
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}