import CustomerSay from "@/app/component/Home/CustomerSay";
import GetInTouchPage from "@/app/component/profile/GetInTouch";
import Footer from "@/app/layouts/Footer";
import Navbar from "@/app/layouts/Navbar";

export default function GetInTouch() {
    return (
        <>
        <Navbar />
        <GetInTouchPage />
        <CustomerSay />
        <Footer />
        </>
    )
}