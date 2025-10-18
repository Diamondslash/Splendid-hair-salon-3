import { useState, useRef } from 'react';
import emailjs from 'emailjs-com';

const Booking = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        service: '',
        date: '',
        message: '',
    });
    const [openCategory, setOpenCategory] = useState(null);
    const formRef = useRef(null);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleBookClick = (service) => {
        setFormData({ ...formData, service });
        formRef.current.scrollIntoView({ behavior: 'smooth' });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        emailjs.sendForm('service_trys8sv', 'template_jbaftnn', e.target, '07_fv38VlTqrXHVVJ')
            .then((result) => {
                console.log(result.text);
                alert("Booking request sent! We'll contact you soon.");
            }, (error) => {
                console.log(error.text);
                alert("Error sending request. Try again.");
            });
        setFormData({ name: '', email: '', service: '', date: '', message: '' });
    };

    const toggleCategory = (category) => {
        setOpenCategory(openCategory === category ? null : category);
    };

    const services = [
        {
            category: 'Boho Knotless',
            items: [
                { name: 'Small Boho Knotless - Bob', price: '$310', duration: '4–5 hours', image: 'https://i.ytimg.com/vi/PmJo-VGCypg/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLATDI947gNbwcJmzijOmTB3nzyUsA' },
                { name: 'Small Boho Knotless - Mid-back', price: '$330', duration: '4–5 hours', image: 'https://lookaside.instagram.com/seo/google_widget/crawler/?media_id=3552743344520299670' },
                { name: 'Small Boho Knotless - Waist', price: '$430', duration: '4–5 hours', image: 'https://lookaside.instagram.com/seo/google_widget/crawler/?media_id=3481696895498790027' },
                { name: 'Small Boho Knotless - Top Butt', price: '$480', duration: '4–5 hours', image: 'https://i.ytimg.com/vi/GCY8GsGuYuY/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLAdKArUYcK0Pje3urgbYbwiKvAZ-w' },
                { name: 'Small Boho Knotless - Under Butt', price: '$500', duration: '4–5 hours', image: 'https://i.ytimg.com/vi/uxKySkG3CAw/sddefault.jpg' },
                { name: 'Small Boho Knotless - Human Hair Curl/Bundle', price: '+$60', duration: '4–5 hours', image: 'https://i.pinimg.com/736x/1f/7c/66/1f7c66f8fb3ae251334c6a71b2dc958c.jpg' },
                { name: 'Medium Boho Knotless - Bob', price: '$220', duration: '4 hours', image: 'https://www.tiktok.com/api/img/?itemId=7530004514284375302&location=0&aid=1988' },
                { name: 'Medium Boho Knotless - Mid-back', price: '$240', duration: '4 hours', image: 'https://www.tiktok.com/api/img/?itemId=7390893164548345094&location=0&aid=1988' },
                { name: 'Medium Boho Knotless - Waist', price: '$330', duration: '4 hours', image: 'https://i.ytimg.com/vi/7aoUj7dedpw/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLAY1zxbpTD-dtygPb5iNq5MRH1LTg' },
                { name: 'Medium Boho Knotless - Top Butt', price: '$380', duration: '4 hours', image: 'https://i.pinimg.com/736x/f6/d6/78/f6d67831f5bb8083d5cea9da0d0a57f4.jpg' },
                { name: 'Medium Boho Knotless - Under Butt', price: '$430', duration: '4 hours', image: 'https://i.pinimg.com/736x/23/1d/6c/231d6ccb7e4e7a20582f572254323dbd.jpg' },
                { name: 'Large Boho Knotless - Bob', price: '$200', duration: '3+ hours', image: 'https://i.pinimg.com/474x/a3/9f/1d/a39f1dc612113763e06ea61401644ac1.jpg' },
                { name: 'Large Boho Knotless - Mid-back', price: '$220', duration: '3+ hours', image: 'https://www.tiktok.com/api/img/?itemId=7295482318662405422&location=3&aid=1988&index=3' },
                { name: 'Large Boho Knotless - Waist', price: '$310', duration: '3+ hours', image: 'https://www.tiktok.com/api/img/?itemId=7383521205128580394&location=0&aid=1988' },
                { name: 'Large Boho Knotless - Top Butt', price: '$360', duration: '3+ hours', image: 'https://www.tiktok.com/api/img/?itemId=7404966238088088838&location=0&aid=1988' },
            ],
        },
        {
            category: 'Knotless Braids',
            items: [
                { name: 'Small Knotless - Bob', price: '$280', duration: '5 hours', image: 'https://i.pinimg.com/736x/86/6f/f4/866ff46a5c1d808902c35c24f4a25744.jpg' },
                { name: 'Small Knotless - Mid-back', price: '$300', duration: '5 hours', image: 'https://www.tiktok.com/api/img/?itemId=7540649540324429064&location=0&aid=1988' },
                { name: 'Small Knotless - Waist', price: '$400', duration: '5 hours', image: 'https://www.tiktok.com/api/img/?itemId=7478509664393579822&location=0&aid=1988' },
                { name: 'Small Knotless - Top Butt', price: '$450', duration: '5 hours', image: 'https://i.ytimg.com/vi/0398OZDXBWA/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLDTTfUQmjoO9w_YqXs0AhP3QTAyww' },
                { name: 'Small Knotless - Under Butt', price: '$480', duration: '5 hours', image: 'https://i.pinimg.com/736x/8a/72/9c/8a729c2d009e829d9cce267cdef6100b.jpg' },
                { name: 'Medium Knotless - Bob', price: '$180', duration: '3 hours', image: 'https://www.tiktok.com/api/img/?itemId=7530004514284375302&location=0&aid=1988' },
                { name: 'Medium Knotless - Mid-back', price: '$200', duration: '3 hours', image: 'https://www.tiktok.com/api/img/?itemId=7390893164548345094&location=0&aid=1988' },
                { name: 'Medium Knotless - Waist', price: '$300', duration: '3 hours', image: 'https://i.ytimg.com/vi/7aoUj7dedpw/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLAY1zxbpTD-dtygPb5iNq5MRH1LTg' },
                { name: 'Medium Knotless - Top Butt', price: '$350', duration: '3 hours', image: 'https://i.pinimg.com/736x/f6/d6/78/f6d67831f5bb8083d5cea9da0d0a57f4.jpg' },
                { name: 'Medium Knotless - Under Butt', price: '$400', duration: '3 hours', image: 'https://i.pinimg.com/736x/23/1d/6c/231d6ccb7e4e7a20582f572254323dbd.jpg' },
            ],
        },
        {
            category: 'Box Braids',
            items: [
                { name: 'Medium Box Braids - Bob', price: '$180', duration: '2 hours', image: 'https://i.pinimg.com/474x/a3/9f/1d/a39f1dc612113763e06ea61401644ac1.jpg' },
                { name: 'Medium Box Braids - Mid-back', price: '$200', duration: '2 hours', image: 'https://www.tiktok.com/api/img/?itemId=7295482318662405422&location=3&aid=1988&index=3' },
                { name: 'Medium Box Braids - Waist', price: '$300', duration: '2 hours', image: 'https://www.tiktok.com/api/img/?itemId=7383521205128580394&location=0&aid=1988' },
                { name: 'Medium Box Braids - Top Butt', price: '$350', duration: '2 hours', image: 'https://www.tiktok.com/api/img/?itemId=7404966238088088838&location=0&aid=1988' },
                { name: 'Medium Box Braids - Under Butt', price: '$400', duration: '2 hours', image: 'https://www.tiktok.com/api/img/?itemId=7478509664393579822&location=0&aid=1988' },
                { name: 'Large Box Braids - Bob', price: '$160', duration: '2 hours', image: 'https://i.ytimg.com/vi/0398OZDXBWA/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLDTTfUQmjoO9w_YqXs0AhP3QTAyww' },
                { name: 'Large Box Braids - Mid-back', price: '$180', duration: '2 hours', image: 'https://i.pinimg.com/736x/8a/72/9c/8a729c2d009e829d9cce267cdef6100b.jpg' },
                { name: 'Large Box Braids - Waist', price: '$280', duration: '2 hours', image: 'https://www.tiktok.com/api/img/?itemId=7530004514284375302&location=0&aid=1988' },
                { name: 'Large Box Braids - Top Butt', price: '$320', duration: '2 hours', image: 'https://www.tiktok.com/api/img/?itemId=7390893164548345094&location=0&aid=1988' },
                { name: 'Large Box Braids - Under Butt', price: '$350', duration: '2 hours', image: 'https://i.ytimg.com/vi/7aoUj7dedpw/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLAY1zxbpTD-dtygPb5iNq5MRH1LTg' },
            ],
        },
        {
            category: 'Havana Twist',
            items: [
                { name: 'Medium Havana Twist - Mid-back', price: '$300', duration: '3 hours', image: 'https://i.pinimg.com/736x/f6/d6/78/f6d67831f5bb8083d5cea9da0d0a57f4.jpg' },
                { name: 'Medium Havana Twist - Waist', price: '$350', duration: '3 hours', image: 'https://i.pinimg.com/736x/23/1d/6c/231d6ccb7e4e7a20582f572254323dbd.jpg' },
                { name: 'Medium Havana Twist - Top Butt', price: '$400', duration: '3 hours', image: 'https://www.tiktok.com/api/img/?itemId=7295482318662405422&location=3&aid=1988&index=3' },
                { name: 'Large Havana Twist - Mid-back', price: '$280', duration: '3 hours', image: 'https://www.tiktok.com/api/img/?itemId=7383521205128580394&location=0&aid=1988' },
                { name: 'Large Havana Twist - Waist', price: '$330', duration: '3 hours', image: 'https://www.tiktok.com/api/img/?itemId=7404966238088088838&location=0&aid=1988' },
                { name: 'Large Havana Twist - Top Butt', price: '$380', duration: '3 hours', image: 'https://www.tiktok.com/api/img/?itemId=7478509664393579822&location=0&aid=1988' },
            ],
        },
        {
            category: 'Boho Twist',
            items: [
                { name: 'Small Boho Twist - Mid-back', price: '$330', duration: '5 hours', image: 'https://i.ytimg.com/vi/0398OZDXBWA/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLDTTfUQmjoO9w_YqXs0AhP3QTAyww' },
                { name: 'Small Boho Twist - Waist', price: '$430', duration: '5 hours', image: 'https://i.pinimg.com/736x/8a/72/9c/8a729c2d009e829d9cce267cdef6100b.jpg' },
                { name: 'Small Boho Twist - Top Butt', price: '$480', duration: '5 hours', image: 'https://www.tiktok.com/api/img/?itemId=7530004514284375302&location=0&aid=1988' },
                { name: 'Small Boho Twist - Under Butt', price: '$500', duration: '5 hours', image: 'https://www.tiktok.com/api/img/?itemId=7390893164548345094&location=0&aid=1988' },
                { name: 'Small Boho Twist - Human Hair Bundle', price: '+$60', duration: '5 hours', image: 'https://i.ytimg.com/vi/7aoUj7dedpw/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLAY1zxbpTD-dtygPb5iNq5MRH1LTg' },
                { name: 'Medium Boho Twist - Bob', price: '$220', duration: '4 hours', image: 'https://i.pinimg.com/736x/f6/d6/78/f6d67831f5bb8083d5cea9da0d0a57f4.jpg' },
                { name: 'Medium Boho Twist - Mid-back', price: '$240', duration: '4 hours', image: 'https://i.pinimg.com/736x/23/1d/6c/231d6ccb7e4e7a20582f572254323dbd.jpg' },
                { name: 'Medium Boho Twist - Waist', price: '$330', duration: '4 hours', image: 'https://www.tiktok.com/api/img/?itemId=7295482318662405422&location=3&aid=1988&index=3' },
                { name: 'Medium Boho Twist - Top Butt', price: '$380', duration: '4 hours', image: 'https://www.tiktok.com/api/img/?itemId=7383521205128580394&location=0&aid=1988' },
                { name: 'Medium Boho Twist - Under Butt', price: '$480', duration: '4 hours', image: 'https://www.tiktok.com/api/img/?itemId=7404966238088088838&location=0&aid=1988' },
                { name: 'Medium Boho Twist - Human Hair Bundle', price: '+$60', duration: '4 hours', image: 'https://www.tiktok.com/api/img/?itemId=7478509664393579822&location=0&aid=1988' },
                { name: 'Large Boho Twist - Bob', price: '$200', duration: '3 hours', image: 'https://i.ytimg.com/vi/0398OZDXBWA/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLDTTfUQmjoO9w_YqXs0AhP3QTAyww' },
                { name: 'Large Boho Twist - Mid-back', price: '$220', duration: '3+ hours', image: 'https://i.pinimg.com/736x/8a/72/9c/8a729c2d009e829d9cce267cdef6100b.jpg' },
                { name: 'Large Boho Twist - Waist', price: '$310', duration: '3+ hours', image: 'https://www.tiktok.com/api/img/?itemId=7530004514284375302&location=0&aid=1988' },
                { name: 'Large Boho Twist - Top Butt', price: '$410', duration: '3+ hours', image: 'https://www.tiktok.com/api/img/?itemId=7390893164548345094&location=0&aid=1988' },
            ],
        },
        {
            category: 'Fulani Styles',
            items: [
                { name: 'Fulani Boho - Mid-back', price: '$350', duration: '4 hours', image: 'https://i.ytimg.com/vi/7aoUj7dedpw/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLAY1zxbpTD-dtygPb5iNq5MRH1LTg' },
                { name: 'Fulani Boho - Waist', price: '$400', duration: '4 hours', image: 'https://i.pinimg.com/736x/f6/d6/78/f6d67831f5bb8083d5cea9da0d0a57f4.jpg' },
                { name: 'Fulani Boho - Top Butt', price: '$450', duration: '4 hours', image: 'https://i.pinimg.com/736x/23/1d/6c/231d6ccb7e4e7a20582f572254323dbd.jpg' },
                { name: 'Fulani Boho - Under Butt', price: '$500', duration: '4 hours', image: 'https://www.tiktok.com/api/img/?itemId=7295482318662405422&location=3&aid=1988&index=3' },
                { name: 'Fulani Weave Back + Cornrow Front', price: '$250', duration: '4 hours', image: 'https://www.tiktok.com/api/img/?itemId=7383521205128580394&location=0&aid=1988' },
                { name: 'Fulani Weave Back + Cornrow Design Front', price: '$330', duration: '4 hours', image: 'https://www.tiktok.com/api/img/?itemId=7404966238088088838&location=0&aid=1988' },
            ],
        },
        {
            category: 'Crochets & Combo',
            items: [
                { name: 'Soft Crochet to Locs', price: '$350', duration: '4 hours', image: 'https://www.tiktok.com/api/img/?itemId=7478509664393579822&location=0&aid=1988' },
                { name: 'Confusion Braids (Knotless + Twist) - Small Mid-back', price: '$330', duration: '4 hours', image: 'https://i.ytimg.com/vi/0398OZDXBWA/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLDTTfUQmjoO9w_YqXs0AhP3QTAyww' },
                { name: 'Confusion Braids (Knotless + Twist) - Small Waist', price: '$380', duration: '4 hours', image: 'https://i.pinimg.com/736x/8a/72/9c/8a729c2d009e829d9cce267cdef6100b.jpg' },
                { name: 'Confusion Braids (Knotless + Twist) - Small Top Butt', price: '$430', duration: '4 hours', image: 'https://www.tiktok.com/api/img/?itemId=7530004514284375302&location=0&aid=1988' },
                { name: 'Confusion Braids (Knotless + Twist) - Medium Mid-back', price: '$300', duration: '4 hours', image: 'https://www.tiktok.com/api/img/?itemId=7390893164548345094&location=0&aid=1988' },
                { name: 'Confusion Braids (Knotless + Twist) - Medium Waist', price: '$350', duration: '4 hours', image: 'https://i.ytimg.com/vi/7aoUj7dedpw/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLAY1zxbpTD-dtygPb5iNq5MRH1LTg' },
                { name: 'Confusion Braids (Knotless + Twist) - Medium Top Butt', price: '$400', duration: '4 hours', image: 'https://i.pinimg.com/736x/f6/d6/78/f6d67831f5bb8083d5cea9da0d0a57f4.jpg' },
            ],
        },
        {
            category: 'Sew-in & Stitch',
            items: [
                { name: 'Traditional Sew-in', price: '$250', duration: '2 hours (client provides bundles)', image: 'https://i.pinimg.com/736x/23/1d/6c/231d6ccb7e4e7a20582f572254323dbd.jpg' },
                { name: 'Stitch Braids (7)', price: '$120', duration: '2 hours', image: 'https://www.tiktok.com/api/img/?itemId=7295482318662405422&location=3&aid=1988&index=3' },
            ],
        },
        {
            category: 'Ghana & Cornrows',
            items: [
                { name: 'Ghana Braids - Straight Back', price: '$220', duration: '3 hours', image: 'https://www.tiktok.com/api/img/?itemId=7383521205128580394&location=0&aid=1988' },
                { name: 'Ghana Braids - Design', price: '$250', duration: '3 hours', image: 'https://www.tiktok.com/api/img/?itemId=7404966238088088838&location=0&aid=1988' },
                { name: 'Cornrow Ponytail - Small', price: '$250', duration: 'Under 3 hours', image: 'https://www.tiktok.com/api/img/?itemId=7478509664393579822&location=0&aid=1988' },
                { name: 'Cornrow Ponytail - Medium', price: '$230', duration: 'Under 3 hours', image: 'https://i.ytimg.com/vi/0398OZDXBWA/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLDTTfUQmjoO9w_YqXs0AhP3QTAyww' },
            ],
        },
        {
            category: 'Other Braids',
            items: [
                { name: 'Lemonade Braids - Small', price: '$250', duration: '3 hours', image: 'https://i.pinimg.com/736x/8a/72/9c/8a729c2d009e829d9cce267cdef6100b.jpg' },
                { name: 'Lemonade Braids - Medium', price: '$200', duration: '3 hours', image: 'https://www.tiktok.com/api/img/?itemId=7530004514284375302&location=0&aid=1988' },
                { name: 'Full Annie Braids (no coil) - Mid-back', price: '$300', duration: '4 hours', image: 'https://www.tiktok.com/api/img/?itemId=7390893164548345094&location=0&aid=1988' },
                { name: 'Full Annie Braids (no coil) - Waist', price: '$350', duration: '4 hours', image: 'https://i.ytimg.com/vi/7aoUj7dedpw/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLAY1zxbpTD-dtygPb5iNq5MRH1LTg' },
                { name: 'Full Annie Braids (no coil) - Top Butt', price: '$400', duration: '4 hours', image: 'https://i.pinimg.com/736x/f6/d6/78/f6d67831f5bb8083d5cea9da0d0a57f4.jpg' },
                { name: 'Full Annie Braids (no coil) - Under Butt', price: '$430', duration: '4 hours', image: 'https://i.pinimg.com/736x/23/1d/6c/231d6ccb7e4e7a20582f572254323dbd.jpg' },
            ],
        },
        {
            category: 'Kids (Ages 5–10)',
            items: [
                { name: 'Knotless Braids (Medium) - Shoulder', price: '$180', duration: '3 hours', image: 'https://www.tiktok.com/api/img/?itemId=7295482318662405422&location=3&aid=1988&index=3' },
                { name: 'Knotless Braids (Medium) - Mid-back', price: '$200', duration: '3 hours', image: 'https://www.tiktok.com/api/img/?itemId=7383521205128580394&location=0&aid=1988' },
                { name: 'Knotless Braids (Medium) - Waist', price: '$200', duration: '3 hours', image: 'https://www.tiktok.com/api/img/?itemId=7404966238088088838&location=0&aid=1988' },
                { name: 'Bow Knotless - Medium Mid-back', price: '$270', duration: '3 hours', image: 'https://www.tiktok.com/api/img/?itemId=7478509664393579822&location=0&aid=1988' },
                { name: 'Bow Knotless - Small Mid-back', price: '$300', duration: '3 hours', image: 'https://i.ytimg.com/vi/0398OZDXBWA/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLDTTfUQmjoO9w_YqXs0AhP3QTAyww' },
                { name: 'Cornrow Ponytail - 1 Ponytail', price: '$150', duration: '3 hours', image: 'https://i.pinimg.com/736x/8a/72/9c/8a729c2d009e829d9cce267cdef6100b.jpg' },
                { name: 'Cornrow Ponytail - 2 Ponytails', price: '$180', duration: '3 hours', image: 'https://www.tiktok.com/api/img/?itemId=7530004514284375302&location=0&aid=1988' },
                { name: 'Half Cornrow Half Braids', price: '$150+', duration: '3 hours', image: 'https://www.tiktok.com/api/img/?itemId=7390893164548345094&location=0&aid=1988' },
            ],
        },
        {
            category: 'Men',
            items: [
                { name: 'Two-Strand Twist - Medium', price: '$100', duration: '2 hours', image: 'https://i.ytimg.com/vi/7aoUj7dedpw/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLAY1zxbpTD-dtygPb5iNq5MRH1LTg' },
                { name: 'Two-Strand Twist - Small', price: '$130', duration: '2 hours', image: 'https://i.pinimg.com/736x/f6/d6/78/f6d67831f5bb8083d5cea9da0d0a57f4.jpg' },
                { name: 'Braids - Medium', price: '$100', duration: '2 hours', image: 'https://i.pinimg.com/736x/23/1d/6c/231d6ccb7e4e7a20582f572254323dbd.jpg' },
                { name: 'Braids - Small', price: '$140', duration: '2 hours', image: 'https://www.tiktok.com/api/img/?itemId=7295482318662405422&location=3&aid=1988&index=3' },
                { name: 'Desired Cornrow', price: '$100', duration: '2 hours', image: 'https://www.tiktok.com/api/img/?itemId=7383521205128580394&location=0&aid=1988' },
                { name: 'Simple Cornrow', price: '$70', duration: '40 minutes', image: 'https://www.tiktok.com/api/img/?itemId=7404966238088088838&location=0&aid=1988' },
                { name: 'Locs Crochet', price: '$140+', duration: '2 hours', image: 'https://www.tiktok.com/api/img/?itemId=7478509664393579822&location=0&aid=1988' },
                { name: 'Locs Twist', price: '$80', duration: '2 hours', image: 'https://i.ytimg.com/vi/0398OZDXBWA/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLDTTfUQmjoO9w_YqXs0AhP3QTAyww' },
            ],
        },
    ];

    return (
        <section id="booking" className="py-20 bg-blue-200 text-blue-100 dark:bg-gray-800 dark:text-white">
            <div className="container mx-auto px-4">
                <h2 className="text-4xl font-zentry text-blue-300 dark:text-violet-300 mb-8 text-center">Choose Your Style & Book</h2>
                <p className="text-center mb-12 font-robert-regular">Explore our African braiding styles at Splendid African Hair Braiding. Click 'Book Now' to pre-fill and jump to the form. Hair included! 10% off braiding Mon-Thu.</p>

                <div className="mb-12">
                    {services.map((category, index) => (
                        <div key={index} className="mb-4">
                            <button
                                onClick={() => toggleCategory(category.category)}
                                className="w-full text-left text-2xl font-robert-medium text-violet-300 dark:text-blue-200 bg-blue-50 dark:bg-gray-700 p-4 rounded-lg flex justify-between items-center"
                            >
                                {category.category}
                                <span>{openCategory === category.category ? '-' : '+'}</span>
                            </button>
                            {openCategory === category.category && (
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-4">
                                    {category.items.map((item, itemIndex) => (
                                        <div key={itemIndex} className="flex flex-col md:flex-row items-center bg-blue-50 dark:bg-gray-700 p-4 rounded-lg">
                                            <img
                                                src={item.image}
                                                alt={item.name}
                                                className="w-32 h-32 object-cover rounded-lg mb-4 md:mb-0 md:mr-4"
                                            />
                                            <div className="text-center md:text-left">
                                                <h3 className="text-xl font-robert-medium text-violet-300 dark:text-blue-200">{item.name}</h3>
                                                <p className="text-blue-200 dark:text-white">Price: {item.price}</p>
                                                <p className="text-blue-200 dark:text-white">Duration: {item.duration}</p>
                                                <button
                                                    onClick={() => handleBookClick(item.name)}
                                                    className="mt-2 bg-blue-300 text-blue-200 dark:bg-violet-300 dark:text-white py-2 px-4 rounded hover:bg-violet-300 dark:hover:bg-blue-300"
                                                >
                                                    Book Now
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                <form ref={formRef} onSubmit={handleSubmit} className="max-w-md mx-auto bg-blue-50 dark:bg-gray-700 p-8 rounded-lg">
                    <input
                        type="text"
                        name="name"
                        placeholder="Your Name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full mb-4 p-2 border border-blue-100 rounded text-blue-200 dark:text-white"
                        required
                    />
                    <input
                        type="email"
                        name="email"
                        placeholder="Your Email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full mb-4 p-2 border border-blue-100 rounded text-blue-200 dark:text-white"
                        required
                    />
                    <select
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full mb-4 p-2 border border-blue-100 rounded text-blue-200 dark:text-white"
                        required
                    >
                        <option value="">Select Service</option>
                        {services.flatMap(category => category.items.map(item => (
                            <option key={item.name} value={item.name}>{item.name}</option>
                        )))}
                    </select>
                    <input
                        type="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        className="w-full mb-4 p-2 border border-blue-100 rounded text-blue-200 dark:text-white"
                        required
                    />
                    <textarea
                        name="message"
                        placeholder="Additional Message"
                        value={formData.message}
                        onChange={handleChange}
                        className="w-full mb-4 p-2 border border-blue-100 rounded text-blue-200 dark:text-white"
                    />
                    <button type="submit" className="w-full bg-blue-300 text-blue-200 dark:bg-violet-300 dark:text-white py-2 rounded hover:bg-violet-300 dark:hover:bg-blue-300">Submit Booking</button>
                </form>

                <div className="mt-12 text-center">
                    <h3 className="text-2xl font-robert-medium text-violet-300 dark:text-blue-200 mb-4">Or Book via Booksy</h3>
                    <a
                        href="https://booksy.com/en-us/1542851_splendid-african-hair-braiding_braids-locs_18704_waukegan"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-blue-300 text-blue-200 dark:bg-violet-300 dark:text-white py-2 px-4 rounded hover:bg-violet-300 dark:hover:bg-blue-300"
                    >
                        Book via Booksy
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Booking;