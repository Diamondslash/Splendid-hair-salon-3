import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrollTrigger);

const Gallery = () => {
    useGSAP(() => {
        gsap.from(".gallery-img-container", {
            opacity: 0,
            y: 30,
            scale: 0.9,
            rotate: -5,
            stagger: 0.1,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
                trigger: "#gallery",
                start: "top 90%",
                end: "bottom 10%",
                toggleActions: "play none none reverse",
                markers: false,
            },
            willChange: "opacity, transform",
        });
    }, []);

    const images = [
        { src: "/img/gallery-1.jpg", alt: "Small Boho Knotless by Splendid African Hair Braiding" },
        { src: "/img/gallery-2.jpg", alt: "Knotless Braids by Splendid African Hair Braiding" },
        { src: "/img/gallery-3.jpg", alt: "Box Braids by Splendid African Hair Braiding" },
        { src: "/img/gallery-4.jpg", alt: "Havana Twist by Splendid African Hair Braiding" },
        { src: "/img/gallery-5.jpg", alt: "Boho Twist by Splendid African Hair Braiding" },
        { src: "/img/gallery-6.jpeg", alt: "Fulani Styles by Splendid African Hair Braiding" },
        { src: "/img/gallery-7.jpeg", alt: "Crochet Braids by Splendid African Hair Braiding" },
        { src: "/img/gallery-8.jpeg", alt: "Sew-in Braids by Splendid African Hair Braiding" },
        { src: "/img/gallery-9.jpeg", alt: "Ghana Braids by Splendid African Hair Braiding" },
        { src: "/img/gallery-10.jpeg", alt: "Lemonade Braids by Splendid African Hair Braiding" },
        { src: "/img/gallery-11.jpeg", alt: "Kids Braids by Splendid African Hair Braiding" },
        { src: "/img/gallery-12.jpeg", alt: "Men's Braids by Splendid African Hair Braiding" },
        { src: "/img/gallery-13.jpeg", alt: "Tribal Braids by Splendid African Hair Braiding" },
        { src: "/img/gallery-14.jpeg", alt: "Cornrows by Splendid African Hair Braiding" },
        { src: "/img/gallery-15.jpeg", alt: "Passion Twists by Splendid African Hair Braiding" },
        { src: "/img/gallery-16.jpeg", alt: "Butterfly Locs by Splendid African Hair Braiding" },
        { src: "/img/gallery-17.png", alt: "Stitch Braids by Splendid African Hair Braiding" },
        { src: "/img/gallery-18.jpeg", alt: "Senegalese Twists by Splendid African Hair Braiding" },
        { src: "/img/gallery-19.jpeg", alt: "Faux Locs by Splendid African Hair Braiding" },
    ];

    return (
        <section id="gallery" className="min-h-[60vh] py-10 bg-black text-blue-100 relative z-5">
            <div className="container mx-auto px-4">
                <h2 className="text-4xl font-zentry uppercase text-center text-blue-300 mb-8">
                    Our Braiding Styles
                </h2>
                <p className="text-center mb-12 font-general text-blue-200 text-lg">
                    Discover stunning protective styles at Splendid African Hair Braiding in Waukegan, IL. Hair included, plus 10% off braiding Monday through Thursday!
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                    {images.map((image, index) => (
                        <div key={index} className="gallery-img-container group rounded-lg overflow-hidden">
                            <img
                                src={image.src}
                                alt={image.alt}
                                className="gallery-img w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
                                loading="lazy"
                                onError={() => console.error(`Failed to load image: ${image.src}`)}
                            />
                        </div>
                    ))}
                </div>
                <div className="text-center mt-8">
                    <a
                        href="https://www.instagram.com/splendidafricanhairbraiding/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block px-6 py-3 bg-blue-300 text-white font-general rounded-lg hover:bg-blue-200 transition-colors"
                    >
                        Follow on Instagram
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Gallery;