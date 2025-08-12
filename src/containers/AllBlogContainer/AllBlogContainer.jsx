import Navbar from "@/components/HomeComponent/NavbarHome/NavbarHome";
import HeroSection from "@/components/HomeComponent/HeroSection/HeroSection";
import Image from "next/image";
import Footer from "@/components/HomeComponent/Footer/Footer";
import AllBlogs from "@/components/BlogComponents/AllBlogs";
import FooterComponent from "@/components/common/FooterComponent";
import NavbarComponent from "@/components/common/NavbarComponent";

const AllBlogContainer = () => {
    return (
        <>
            <div className="mainContainer font-syne relative bg-[url(/images/homeImages/grain.png)] bg-cover  bg-no-repeat  w-[100%] min-h-[100vh] overflow-hidden">
                <div className="bg-[#5E788F]/85 w-[100vw] min-h-[100vh] flex flex-col gap-3 md:gap-6 lg:gap-10">
                    
                    <NavbarComponent />

                    <HeroSection data={{heading:"Designing For Dark Mode: Best Practices And Benefits",description:`Dark mode has become one of the hottest trends in digital design, driven by growing user demand for visually appealing, energy-efficient, and eye-friendly interfaces. According to Google Trends, searches for "dark mode design" and "dark UI" have surged, reflecting the increasing popularity of this aesthetic. In this post, we’ll explore the benefits of dark mode, key best practices for implementation, and how to create interfaces that are both stylish and user-friendly.`,buttons:false,timestamps:true}} />

                    {/* Blogs Section */}
                    <AllBlogs/>

                    <FooterComponent />
                </div>

                <div className="w-[100%] h-[117.5rem] absolute top-[0rem] left-[0rem] z-[1] ">
                    <Image
                        src="/images/homeImages/rays.png"
                        width={1024}
                        height={1024}
                        alt="logo"
                        className="w-[100%] h-[100%] imageDrag opacity-80 z-[1] "
                    />
                </div>
            </div>
        </>
    )
}

export default AllBlogContainer