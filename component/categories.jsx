// import {} from "react-icons/fa6";
import "../src/styles/categories.css";
import { FaLongArrowAltRight } from "react-icons/fa";
import { BsPersonWorkspace } from "react-icons/bs";
import { GiCommercialAirplane } from "react-icons/gi";
import { GrTechnology } from "react-icons/gr";
import { MdOutlineBusinessCenter } from "react-icons/md";

function Categories() {
  return (
    <div className="">
      <div className="grid grid-cols-3 gap-3.5 -mt-1.5">
        <div
          className="bg-[#8cc8e2] rounded-lg p-3.5"
          style={{ width: "470px" }}
        >
          <div className="flex justify-between ml-2">
            <h1>
              <b>Featured Categories</b>
            </h1>
            <p className="underline text-[#6666f1] flex">
              <a href="">View All</a>
              <div className="pl-1 mt-1.5">
                <FaLongArrowAltRight />
              </div>
            </p>
          </div>
          <div
            className="grid grid-cols-4 gap-5.5 mt-7"
            style={{ textAlign: "center" }}
          >
            <div>
              <div
                className="bg-[#8cc8e2] ml-8 shadow"
                style={{
                  borderRadius: "100%",
                  width: "31px",
                  height: "31px",
                  alignItems: "center",
                }}
              >
                <div className="p-2">
                  <BsPersonWorkspace className="text-[#6666f1]" />
                </div>
              </div>
              <h1>Lifestyle</h1>
              <p>Posts</p>
            </div>
            <div className="">
              <div
                className="bg-[#8cc8e2] ml-8 shadow"
                style={{
                  borderRadius: "100%",
                  width: "31px",
                  height: "31px",
                  alignItems: "center",
                }}
              >
                <div className="p-2">
                  <GiCommercialAirplane className="text-[#6666f1]" />
                </div>
              </div>
              <h1>Travel</h1>
              <p>Posts</p>
            </div>
            <div className="">
              <div
                className="bg-[#8cc8e2] ml-8 shadow"
                style={{
                  borderRadius: "100%",
                  width: "31px",
                  height: "31px",
                  alignItems: "center",
                }}
              >
                <div className="p-2">
                  <GrTechnology className="text-[#6666f1]" />
                </div>
              </div>
              <h1 className="hover:text-[#6666f1] hover:underline">
                Technology
              </h1>
              <p className="hover:underline text-sm">Posts</p>
            </div>
            <div className="">
              <div
                className="bg-[#8cc8e2] ml-8 shadow"
                style={{
                  borderRadius: "100%",
                  width: "31px",
                  height: "31px",
                  alignItems: "center",
                }}
              >
                <div className="p-2">
                  <MdOutlineBusinessCenter className="text-[#6666f1]" />
                </div>
              </div>
              <h1>Business</h1>
              <p>Posts</p>
            </div>
          </div>
        </div>
        <div className="bg-[#8cc8e2] rounded-lg p-3.5 -mr-10 ml-5">
          <div className="flex justify-between ml-2 mb-2">
            <h1>
              <b>Trending Articles</b>
            </h1>
            <p className="underline text-[#6666f1] flex">
              <a href="">View All</a>
              <div className="pl-1 mt-1.5">
                <FaLongArrowAltRight />
              </div>
            </p>
          </div>
          <div className="flex gap-2.5 ml-2">
            <div
              className="bg-[#6666f1] align-center"
              style={{ borderRadius: "100%", width: "20px", height: "20px" }}
            >
              <p className="text-white pl-1.5 -mt-0.5">1</p>
            </div>
            <h1>The Rise of Sustainable Living</h1>
          </div>
          <div className="flex gap-2.5 ml-2">
            <div
              className="bg-[#6666f1] align-center"
              style={{ borderRadius: "100%", width: "20px", height: "20px" }}
            >
              <p className="text-white pl-1.5 -mt-0.5">2</p>
            </div>
            <h1>How AI is Changing Our World</h1>
          </div>
          <div className="flex gap-2.5 ml-2">
            <div
              className="bg-[#6666f1] align-center"
              style={{ borderRadius: "100%", width: "20px", height: "20px" }}
            >
              <p className="text-white pl-1.5 -mt-0.5">3</p>
            </div>
            <h1>Building A Consistent Brand</h1>
          </div>
          <div className="flex gap-2.5 ml-2">
            <div
              className="bg-[#6666f1] align-center"
              style={{ borderRadius: "100%", width: "20px", height: "20px" }}
            >
              <p className="text-white pl-1.5 -mt-0.5">4</p>
            </div>
            <h1>5 Books That Changed My Life</h1>
          </div>
          <div className="flex gap-2.5 ml-2">
            <div
              className="bg-[#6666f1] align-center"
              style={{ borderRadius: "100%", width: "20px", height: "20px" }}
            >
              <p className="text-white pl-1.5 -mt-0.5">5</p>
            </div>
            <h1>Digital Detox: Why it Matters</h1>
          </div>
        </div>
        <div
          className="flex gap-2 bg-[#8cc8e2] rounded-lg p-3.5 mt-3.5"
          style={{ justifySelf: "end", width: "90%", height: "92%" }}
        >
          <img src="" className="" />
          <div className="">
            <h1 className="text-3xl">Socials</h1>
            <p></p>
          </div>
        </div>
      </div>

      {/* <div className="">
        <div className="">
          <div className="">
            <h1>Newsletter</h1>
            <h3></h3>
            <p></p>
          </div>
          <div className="">
            <h1></h1>
            <div className="">
              <p></p>
              <div className="">
                <img src="" className="" />
                <p></p>
              </div>
            </div>
          </div>
        </div>
        <div className="">
          <h1>social</h1>
        </div>
      </div> */}
    </div>
  );
}

export default Categories;
