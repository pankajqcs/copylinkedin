import Image from "next/image"
import Link from "next/link";

const BlogCard = ({ blog }) => {

    const formattedHeading = blog?.heading?.replace(/_/g, ' ');


    const stripHtmlAndNormalize = (html) => {
        const temp = document.createElement("div");
        temp.innerHTML = html;
        const text = temp.textContent || temp.innerText || "";
        return text.replace(/\s+/g, " ").trim();
    };

    function calculateReadingTime(text) {
        const wordsPerMinute = 200;
        const numberOfWords = stripHtmlAndNormalize(text).split(/\s+/).length;
        const minutes = Math.ceil(numberOfWords / wordsPerMinute);
        return `${minutes} Minute${minutes > 1 ? "s" : ""} Read`;
    }


    const getCreatedDate = (createdAt) => {

        const date = new Date(createdAt);
        const dateData = date.getDate();
        const monthData = date.getMonth();
        const yearData = date.getFullYear();

        const months = {
            "1": "January",
            "2": "February",
            "3": "March",
            "4": "April",
            "5": "May",
            "6": "June",
            "7": "July",
            "8": "August",
            "9": "September",
            "10": "October",
            "11": "November",
            "12": "December"
        };

        const combinedDate = months[monthData] + " " + dateData + ", " + yearData;
        return combinedDate;

    }

    const createdDate = getCreatedDate(blog?.createdAt);

    return (
        <>
            <Link href={`/blogs/${blog?.heading}`} className="blogContainer w-[48%] h-[32rem] bg-[#ffffff]/35 rounded-[.5rem] p-[0.3rem]">

                <div className="imageContainer w-[100%] h-[13.25rem]">
                    {blog?.thumbnail === "not" ?
                        <Image src={`/images/blogsImages/noImage.webp`} alt={`blog_Image`} width={390} height={210} className="w-[100%] h-[100%] object-cover" />
                        : <Image src={blog?.thumbnail} alt={`blog_Image`} width={390} height={210} className="w-[100%] h-[100%]" />}
                </div>

                <div className="contentContainer w-[100%]  mt-[1.5rem] px-[0.9rem] pb-[1.8rem] flex flex-col">

                    {/* Heading Container */}
                    <div className="headingContainer w-[100%]">
                        <p className="heading text-[#000000] text-[1.375rem] font-semibold">{formattedHeading}</p>
                    </div>

                    {/* Description Container */}
                    <div className="descriptionContainer blog-text w-[100%] mt-[1.2rem] text-[#000000] text-[1.06rem]" dangerouslySetInnerHTML={{ __html: blog?.description }}>
                    </div>

                    {/* Timestamp Container */}
                    <div className="timestampContainer w-[100%] mt-[1.5rem]  flex justify-between">
                        <p className="createdTime text-[#5F5F5F] text-[1rem]">{createdDate}</p>
                        <p className="readTime text-[#5F5F5F] text-[1rem]">{calculateReadingTime(blog?.description)}</p>
                    </div>

                </div>

            </Link>
        </>
    )
}

export default BlogCard