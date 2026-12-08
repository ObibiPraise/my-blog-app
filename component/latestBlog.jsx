import "../src/styles/latestBlog.css";
import blogImg1 from "../src/assets/blog1.jpg";
import blogImg2 from "../src/assets/blog2.jpg";
import blogImg3 from "../src/assets/blog3.jpg";
import blogImg4 from "../src/assets/blog4.jpg";
import blogImg5 from "../src/assets/blog5.jpg";
import blogImg6 from "../src/assets/blog6.jpg";
import blogImg7 from "../src/assets/blog7.jpg";
import blogImg8 from "../src/assets/blog8.jpg";
import { FaLongArrowAltRight } from "react-icons/fa";

export default function LatestBlog() {
  return (
    <div className="blogpost flex gap-3">
      <div className="bg-[#8cc8e2] h-full rounded-xl p-3.5">
        <div className="blogpost-heading flex justify-between mb-2.5">
          <h1>
            <b>Latest Blog Posts</b>
          </h1>
          <p className="underline text-[#6666f1] flex">
            <a href="">View All</a>
            <div className="pl-1 mt-1.5">
              <FaLongArrowAltRight />
            </div>
          </p>
        </div>
        <div className="post">
          <div className="blog bg-white rounded-lg ">
            <img src={blogImg1} className="blog-image w-fit rounded-sm"></img>
            <h1 className="text-sm my-2 pl-1.5">
              <b>10 powerful habits that will change your life</b>
            </h1>
          </div>
          <div className="blog bg-white rounded-lg">
            <img src={blogImg2} className="blog-image w-fit rounded-sm"></img>
            <h1 className="text-sm my-2 pl-1.5">
              <b>Exploring the Power of Positive Thinking</b>
            </h1>
          </div>
          <div className="blog bg-white rounded-lg">
            <img src={blogImg3} className="blog-image w-fit rounded-sm"></img>
            <h1 className="text-sm my-2 pl-1.5">
              <b>Photography Tips for Beginners</b>
            </h1>
          </div>
          <div className="blog bg-white rounded-lg">
            <img src={blogImg4} className="blog-image w-fit rounded-sm"></img>
            <h1 className="text-sm my-2 pl-1.5">
              <b>Building a Better Brand Online</b>
            </h1>
          </div>
        </div>
      </div>

      <div className="bg-[#8cc8e2] rounded-xl p-3.5">
        <div className="flex justify-between gap-3.5">
          <h1>
            <b>Popular Posts</b>
          </h1>
          <p className="underline text-[#6666f1] flex">
            <a href="#">View All</a>
            <div className="pl-1 mt-1.5">
              <FaLongArrowAltRight />
            </div>
          </p>
        </div>
        <div className="mt-2 ">
          <div className="blog flex gap-2">
            <img src={blogImg5} className="popular-image mb-2.5" />
            <h1 className="hover:underline hover:text-[#6666f1] cursor-pointer">
              <b>How to Improve Your Writing Skills</b>
            </h1>
          </div>
          <div className="flex gap-2">
            <img src={blogImg6} className="popular-image mb-2.5 w-17" />
            <h1 className="hover:underline hover:text-[#6666f1] cursor-pointer">
              <b>The Importance of Time Management</b>
            </h1>
          </div>
          <div className="flex gap-2">
            <img src={blogImg7} className="popular-image mb-2.5 w-15" />
            <h1 className="hover:underline hover:text-[#6666f1] cursor-pointer">
              <b>10 Tips for Better Sleep</b>
            </h1>
          </div>
          <div className="flex gap-2">
            <img src={blogImg8} className="popular-image" />
            <h1 className="hover:underline hover:text-[#6666f1] cursor-pointer">
              <b>How to Build a Stronger Resume</b>
            </h1>
          </div>
        </div>
      </div>
    </div>
  );
}
