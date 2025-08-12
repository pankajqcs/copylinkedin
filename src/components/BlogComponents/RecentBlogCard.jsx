import Image from "next/image"
import Link from "next/link";

const RecentBlogCard = ({ blog }) => {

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


    const getCreationDate = (dateString) => {
        const date = new Date(dateString);
        const MonthData = date.getMonth();
        const DateData = date.getDate();
        const YearData = date.getFullYear();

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

        const creationDate = months[MonthData] + " " + DateData + ", " + YearData;
        return creationDate;

    };


    return (
        <>
            <Link href={`/blogs/${blog?.heading}`} className="recentBlogContainer w-[100%] h-[3.12rem] flex gap-[0.7rem] cursor">

                {/* Image Container */}
                <div className="imageContainer w-[13%] h-[3.125rem] ">
                    {blog?.thumbnail !== "not" && <Image src={blog?.thumbnail} alt={`blog_Image`} width={50} height={50} className="w-[100%] h-[100%] object-cover rounded-[0.375rem]" />}
                </div>

                {/* Detail Container */}
                <div className="detailContainer w-[75%] h-[3.125rem] flex flex-col justify-between">

                    <div className="headingContainer w-[100%] ">
                        <p className="heading text-[0.93rem] leading-tight" >{formattedHeading}</p>
                    </div>
                    <div className="timestampContainer w-[100%] flex justify-between ">
                        <p className="heading text-[0.7rem] font-medium" >{getCreationDate(blog?.createdAt)}</p>
                        <p className="heading text-[0.7rem] font-medium" >{calculateReadingTime(blog?.description)}</p>
                    </div>

                </div>

            </Link>
        </>
    )
}

export default RecentBlogCard