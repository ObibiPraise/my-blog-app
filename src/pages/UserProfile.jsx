import Home from "./Home";


function UserProfile(){
    return(
         <div className="shadow px-4.5 py-2.5 rounded">
      <userNavbar />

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
    )
}


export default UserProfile;