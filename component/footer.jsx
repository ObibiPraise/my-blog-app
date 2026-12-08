function Footer() {
  return (
    <div className="footer bg-[black] rounded-xl px-6 py-3 -mx-4.5 -my-2.5 mt-2">
      <div className="flex text-white justify-between mb-2">
        <div className="">
          <h1 className="text-lg">
            <b>PraiseBlog</b>
          </h1>
          <p>
            A modern Blog site that helps you share your thoughts/ideas
            <br /> in a impactful way.
          </p>
        </div>
        <div className="">
          <h1 className="text-lg">
            <b>Quick Links</b>
          </h1>
          <p>
            <a href="">Home</a>
          </p>
          <p>
            <a href="">About Us</a>
          </p>
          <p>
            <a href="">Blog</a>
          </p>
          <p>
            <a href="">Contact</a>
          </p>
        </div>
        <div className="">
          <h1 className="text-lg">
            <b>Categories</b>
          </h1>
          <p>
            <a href="">lifestyles</a>
          </p>
          <p>
            <a href="">Technology</a>
          </p>
          <p>
            <a href="">Business</a>
          </p>
          <p>
            <a href="">Health</a>
          </p>
        </div>
        <div className="">
          <h1 className="text-lg">
            <b>Support</b>
          </h1>
          <p>
            <a href="">Documentation</a>
          </p>
          <p>
            <a href="">FAQ</a>
          </p>
          <p>
            <a href="">Terms & Condition</a>
          </p>
          <p>
            <a href="">Privacy Policy</a>
          </p>
        </div>
        <div className="">
          <h1 className="text-lg">
            <b>Contact</b>
          </h1>
        </div>
      </div>
      <hr className="text-white pt-2" />
      <div className="text-white flex justify-between">
        <h1>&copy; 2026 PraiseBlog, All rights reserved.</h1>
        <div className="flex gap-3.5">
          <a href="" className="hover:text-[#8cc8e2]">
            Terms of Services
          </a>
          <a href="" className="hover:text-[#8cc8e2]">
            Privacy Policy
          </a>
        </div>
      </div>
    </div>
  );
}

export default Footer;
