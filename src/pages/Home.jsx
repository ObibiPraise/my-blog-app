import React from "react";
import { useState, useEffect } from "react";
import Navbar from "../../component/navbar";
import LatestBlog from "../../component/latestBlog";
import Categories from "../../component/categories";
import Footer from "../../component/footer";
import { FaLongArrowAltRight } from "react-icons/fa";
// import homeImg from "../src/assets/home.jpg";

export default function Home() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const fetechRequest = async () => {
      try {
        const request = await fetch(
          "https://field-notes-staging.up.railway.app/api/v1/posts",
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
          },
        );

        if (!request.ok) {
          throw new Error("request fail");
        }

        const apiResponse = await request.json();

        console.log(apiResponse.data);

        setPosts(apiResponse.data);
      } catch (err) {
        console.log(err);
      }
    };

    fetechRequest();
  }, []);

  return (
    <div className="shadow px-4.5 py-2.5 rounded">
      <Navbar />

      {/* <h1> POST TITLES</h1>
      {posts.map((post, i) => (
        <ol>
          <li key={i}>{post.title}</li>
        </ol>
      ))} */}
      <div className="home-page p-3.5 text-left bg-[url('../src/assets/home.jpg')] bg-cover bg-center bg-no-repeat rounded-xl my-2 ">
        <h1 className="text-3xl mb-4">
          <b>
            The Power of
            <br /> Consistent Habits
          </b>
        </h1>
        <p className="text-white text-sm mb-4">
          Lorem ipsum dolor sit, amet consectetur adipisicing elit.
          <br /> Rem tempore sed, iste earum sapiente nulla deserunt aspernatur,
          <br /> quo, dolores itaque sunt perspiciatis quisquam odit asperiores
          obcaecati
          <br /> est non esse delectus?
        </p>
        <button
          className="bg-[#6666f1] text-white cursor-pointer rounded flex"
          style={{ margin: "25px 0px", padding: "0px 17px" }}
        >
          Read More
          <div className="pl-1 mt-1.5">
            <FaLongArrowAltRight />
          </div>
        </button>
      </div>
      <LatestBlog />
      <Categories />
      <Footer />
    </div>
  );
}
