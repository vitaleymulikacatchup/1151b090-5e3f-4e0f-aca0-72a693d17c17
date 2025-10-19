"use client"

import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import TextAbout from '@/components/sections/about/TextAbout';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import NavbarStyleMinimal from '@/components/navbar/NavbarStyleMinimal';
import { ThemeProvider } from "@/providers/ThemeProvider";

const assetMap = [
  {"id":"hero-image","url":"https://images.pexels.com/photos/22744051/pexels-photo-22744051.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"A Shiba Inu resting on a city street beside a blue suitcase and a cozy café."},
  {"id":"product-1","url":"https://images.pexels.com/photos/1739093/pexels-photo-1739093.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"A happy chocolate Labrador Retriever playing tug-of-war with a colorful toy inside a cozy home."},
  {"id":"product-2","url":"https://images.pexels.com/photos/38008/pexels-photo-38008.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"Two playful dogs, a Beagle and West Highland Terrier, among colorful autumn leaves."},
  {"id":"product-3","url":"https://images.pexels.com/photos/230785/pexels-photo-230785.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"Adorable Yorkshire Terrier puppies interacting with bone-shaped treats in a studio setting."},
  {"id":"testimonial-1","url":"https://images.pexels.com/photos/5745269/pexels-photo-5745269.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"A man plays fetch with his dog in a sunny park, capturing a joyful moment."},
  {"id":"testimonial-2","url":"https://images.pexels.com/photos/5256146/pexels-photo-5256146.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"Young black female freelancer sitting at table with netbook and petting dog while drinking coffee in room"},
  {"id":"testimonial-3","url":"https://images.pexels.com/photos/5745269/pexels-photo-5745269.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"A man plays fetch with his dog in a sunny park, capturing a joyful moment."},
  {"id":"testimonial-4","url":"https://images.pexels.com/photos/6589020/pexels-photo-6589020.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"Cheerful brunette in comfy wear embracing fluffy adorable Shiba Inu dog while lying together on cozy couch in light living room"},
  {"id":"logo-1","url":"https://images.pexels.com/photos/1032109/pexels-photo-1032109.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"A blue Nike sneaker sits in vibrant green grass, capturing a sunny outdoor scene."},
  {"id":"logo-2","url":"https://images.pexels.com/photos/9949424/pexels-photo-9949424.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"A vibrant retro Apple logo with rainbow colors on a sleek black background."}
];

export default function Page() {
  const heroImage = assetMap.find(a => a.id === "hero-image");
  const product1Image = assetMap.find(a => a.id === "product-1");
  const product2Image = assetMap.find(a => a.id === "product-2");
  const product3Image = assetMap.find(a => a.id === "product-3");
  const testimonial1Image = assetMap.find(a => a.id === "testimonial-1");
  const testimonial2Image = assetMap.find(a => a.id === "testimonial-2");
  const testimonial3Image = assetMap.find(a => a.id === "testimonial-3");
  const testimonial4Image = assetMap.find(a => a.id === "testimonial-4");

  return (
    <ThemeProvider
      defaultButtonVariant="slide-background"
      defaultTextAnimation="reveal-blur"
      borderRadius="pill"
    >
      <div id="nav" data-section="nav">
        <div className="mx-auto px-4 md:px-6">
          <NavbarStyleMinimal
            brandName="Dog Shop"
            logoSrc="/logo.svg"
            buttonText="Contact Us"
            buttonVariant="slide-background"
          />
        </div>
      </div>
      <div id="hero" data-section="hero" className="scroll-mt-24">
        <div className="mx-auto px-4 md:px-6">
          <HeroBillboard
            title="Welcome to the Dog Shop"
            description="Explore our wide range of products for your beloved pets."
            imageSrc={heroImage?.url ?? "/public/images/placeholder.webp"}
            imageAlt={heroImage?.alt ?? "A Shiba Inu resting on a city street beside a blue suitcase and a cozy café."}
          />
        </div>
      </div>
      <div id="about" data-section="about" className="scroll-mt-24">
        <div className="mx-auto px-4 md:px-6">
          <TextAbout
            title="We love dogs and understand what makes them happy. Our shop offers a wide array of products designed to meet all your dog's needs."
          />
        </div>
      </div>
      <div id="product" data-section="product" className="scroll-mt-24">
        <div className="mx-auto px-4 md:px-6">
          <ProductCardTwo
            title="Our Products"
            description="Discover our premium selection."
            products={[
              {
                id: "1",
                brand: "PetCare",
                name: "Chew Toy",
                price: "$9.99",
                rating: 5,
                reviewCount: "1k",
                imageSrc: product1Image?.url ?? "/public/images/placeholder.webp",
                imageAlt: product1Image?.alt ?? "A happy chocolate Labrador Retriever playing tug-of-war with a colorful toy inside a cozy home."
              },
              {
                id: "2",
                brand: "DoggyStyle",
                name: "Leather Collar",
                price: "$14.99",
                rating: 4,
                reviewCount: "500",
                imageSrc: product2Image?.url ?? "/public/images/placeholder.webp",
                imageAlt: product2Image?.alt ?? "Two playful dogs, a Beagle and West Highland Terrier, among colorful autumn leaves."
              },
              {
                id: "3",
                brand: "PuppyChow",
                name: "Organic Dog Food",
                price: "$29.99",
                rating: 5,
                reviewCount: "2k",
                imageSrc: product3Image?.url ?? "/public/images/placeholder.webp",
                imageAlt: product3Image?.alt ?? "Adorable Yorkshire Terrier puppies interacting with bone-shaped treats in a studio setting."
              }
            ]}
          />
        </div>
      </div>
      <div id="testimonial" data-section="testimonial" className="scroll-mt-24">
        <div className="mx-auto px-4 md:px-6">
          <TestimonialCardTwo
            title="Happy Customers"
            description="Read what our customers have to say."
            testimonials={[
              {
                id: "1",
                name: "Sarah Johnson",
                role: "Dog Owner",
                testimonial: "Great selection of products, my dog loves them!",
                imageSrc: testimonial1Image?.url ?? "/public/images/placeholder.webp",
                imageAlt: testimonial1Image?.alt ?? "A man plays fetch with his dog in a sunny park, capturing a joyful moment."
              },
              {
                id: "2",
                name: "Michael Chen",
                role: "Happy Customer",
                testimonial: "The staff is friendly and the prices are unbeatable.",
                imageSrc: testimonial2Image?.url ?? "/public/images/placeholder.webp",
                imageAlt: testimonial2Image?.alt ?? "Young black female freelancer sitting at table with netbook and petting dog while drinking coffee in room"
              },
              {
                id: "3",
                name: "Emily Rodriguez",
                role: "Pet Lover",
                testimonial: "Finally, a store that understands my dog's needs!",
                imageSrc: testimonial3Image?.url ?? "/public/images/placeholder.webp",
                imageAlt: testimonial3Image?.alt ?? "A man plays fetch with his dog in a sunny park, capturing a joyful moment."
              },
              {
                id: "4",
                name: "David Kim",
                role: "Satisfied Client",
                testimonial: "Highly recommend for all pet owners!",
                imageSrc: testimonial4Image?.url ?? "/public/images/placeholder.webp",
                imageAlt: testimonial4Image?.alt ?? "Cheerful brunette in comfy wear embracing fluffy adorable Shiba Inu dog while lying together on cozy couch in light living room"
              }
            ]}
          />
        </div>
      </div>
      <div id="socialProof" data-section="socialProof" className="scroll-mt-24">
        <div className="mx-auto px-4 md:px-6">
          <SocialProofOne
            title="Partnered with Industry Leaders"
            description="We've partnered with trusted brands to bring you the best products."
            logos={[
              "https://images.pexels.com/photos/1032109/pexels-photo-1032109.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              "https://images.pexels.com/photos/9949424/pexels-photo-9949424.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              "https://images.pexels.com/photos/9949424/pexels-photo-9949424.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              "https://images.pexels.com/photos/9949424/pexels-photo-9949424.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              "https://images.pexels.com/photos/9949424/pexels-photo-9949424.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              "https://images.pexels.com/photos/9949424/pexels-photo-9949424.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              "https://images.pexels.com/photos/9949424/pexels-photo-9949424.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
            ]}
          />
        </div>
      </div>
      <div id="contact" data-section="contact" className="scroll-mt-24">
        <div className="mx-auto px-4 md:px-6">
          <ContactCenter
            tag="Get in Touch"
            title="We'd love to hear from you!"
            description="Contact us for any questions or support. We're here to help."
            inputPlaceholder="Your email address"
            buttonText="Send Message"
          />
        </div>
      </div>
      <div id="footer" data-section="footer" className="scroll-mt-24">
        <div className="mx-auto px-4 md:px-6">
          <FooterLogoEmphasis
            columns={[
              {
                items: [
                  { label: "About Us", href: "about" },
                  { label: "Products", href: "products" },
                  { label: "Contact", href: "contact" }
                ]
              },
              {
                items: [
                  { label: "Privacy Policy", href: "policy" },
                  { label: "Terms & Conditions", href: "terms" }
                ]
              }
            ]}
            logoText="Dog Shop"
          />
        </div>
      </div>
    </ThemeProvider>
  );
}
