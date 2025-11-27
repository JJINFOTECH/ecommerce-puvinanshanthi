import BestSeller from "@/app/component/Home/BestSeller";
import HomeBanner from "@/app/component/Home/HomeBanner";
import KidsCollections from "@/app/component/Home/KidsCollection";
import MensCollections from "@/app/component/Home/MensCollection";
import Footer from "@/app/layouts/Footer";
import Navbar from "@/app/layouts/Navbar";
import CustomerSay from "@/app/component/Home/CustomerSay";
import ExploreProducts from "@/app/component/profile/ExploreProducts";

export default function HomePage () {
    return (
        <>
            <Navbar />
            <HomeBanner  />
            <BestSeller/>
            <MensCollections />
            <KidsCollections />
            <CustomerSay />
            <div className="mt-[10px] max-w-5xl mx-auto px-4 py-8">
            <ExploreProducts />
            </div>
            <Footer />
        </>
    )
}