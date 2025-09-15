import { Hero } from "../components/HomePageComponents/Hero"
import { Services } from "../components/HomePageComponents/Services"
import { Testimonials } from "../components/HomePageComponents/Testimonials"
import { Navbar } from "../components/utilities/Navbar"
import { WhyUS } from "../components/HomePageComponents/WhyUs"
import { Footer } from "../components/utilities/Footer"
import { Separator } from "../components/utilities/Separator"


export const Home = () => {
    return(
        <>
            <Navbar />
            <Hero />
            <WhyUS />
            <Services />
            <Testimonials />
            <Separator />
            <Footer />
        </>
    )
}