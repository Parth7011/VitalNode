import Navbar from '../components/Navbar';
import Seo from '../components/Seo';
import Footer from '../components/Footer';
import HowItWorks from '../components/HowItWorks';

// HowItWorksPage component that wraps the HowItWorks section for a standalone page
const HowItWorksPage = () => {
    return (
        <div className="app-container bg-bg-soft font-sans selection:bg-primary-green selection:text-white min-h-screen flex flex-col">
            <Seo
                title="How Online Doctor Consultation Works | VitalNode"
                description="See how VitalNode works in simple steps: pick a medical specialty, choose a certified doctor, consult via secure video call, and receive digital prescriptions."
                path="/how-it-works"
            />
            <Navbar />
            <main className="content-area flex-grow flex flex-col justify-center pt-12 pb-0">
                <div className="mb-0">
                    <HowItWorks />
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default HowItWorksPage;
