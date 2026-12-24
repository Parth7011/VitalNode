import Navbar from '../components/Navbar';
import Seo from '../components/Seo';
import Hero from '../components/Hero';
import Specialties from '../components/Specialties';
import HowItWorks from '../components/HowItWorks';
import WhyChooseUs from '../components/WhyChooseUs';
import FeaturedDoctors from '../components/FeaturedDoctors';
import Testimonials from '../components/Testimonials';
import FAQ from '../components/FAQ';
import Footer from '../components/Footer';

// Home page component, the main landing page of the application
const Home = () => {
    return (
        <div className="app-container bg-bg-soft font-sans selection:bg-primary-green selection:text-white">
            <Seo
                title="VitalNode — Online Doctor Consultation & Telemedicine Platform"
                description="Consult certified doctors online via secure HD video calls on VitalNode. Book appointments across Cardiology, Dermatology, Pediatrics, Gynecology, Neurology & General Medicine, get digital prescriptions, and track treatments."
                path="/"
            />
            <Navbar />
            <main className="content-area">
                <Hero />
                <Specialties />
                <HowItWorks />
                <WhyChooseUs />
                <FeaturedDoctors />
                <Testimonials />
                <FAQ />
            </main>
            <Footer />
        </div>
    );
};

export default Home;
