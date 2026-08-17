import { useEffect } from "react";
import { AiOutlineHome } from "react-icons/ai";
import { IoIosArrowForward } from "react-icons/io";
import { Link, useLocation, useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";

const Navbar = () => {
  const navigate = useNavigate();
  // const [open, setOpen] = useState(false);
  const location = useLocation();
  const currentUrl = window.location.href;

  useEffect(() => {
    const token = localStorage.getItem("auth");
    console.log(token, "token value");
  }, []);

  return (
    <div>
      <div className="w-full max-w-[500px] min-h-screen mx-auto  bg-gray-100  relative ">
        <div class="relative text-centerselect-none">
          {/* Navbar */}
          <div className="relative z-10 leading-[1.5] text-center select-none">
            <div className="flex items-center justify-between h-14 px-4 md:px-6">
              <Link to={"https://yaarclub.co"}>
                <AiOutlineHome className="text-3xl cursor-pointer" />
              </Link>
              <h2 className="text-lg md:text-2xl font-normal text-gray-800 truncate">
                Self Service Center
              </h2>
              <div className="flex items-center space-x-2 cursor-pointer">
                <img
                  src={logo}
                  alt="logo"
                  className="w-8 h-8 md:w-8 md:h-8 rounded-full"
                />
                <span className="text-sm md:text-lg font-medium">English</span>
              </div>
            </div>
          </div>
        </div>

        {/* banner */}
        <div className="w-full mt-0">
          <div className="relative">
            <img
              src="https://i.ibb.co/wNHLmHwD/101119866-124422059-yaarwin.jpg"
              alt=""
            />
          </div>
        </div>

        {/* self service */}
        <div className="p-2">
          <h2 className="text-xl font-normal mb-5 sm:text-lg md:text-xl sm:mb-4 sm:mr-0 md:mr-[60%]">
            Self Service
          </h2>
          <ul className="bg-white text-white list-none p-5 ">
            <li
              onClick={() => navigate("/recharge")}
              className="w-full h-[1.6rem] pt-3 pb-8 text-[0.37333rem] font-normal flex justify-between items-center border-b-[0.01333rem] border-[var(--Dividing-line_color)]"
            >
              <div className="flex items-center space-x-3">
                <div className="relative inline-block w-[40px] h-[40px]">
                  <img
                    src="https://i.ibb.co/8DgTsV83/030650265-2885-11.png"
                    alt=""
                    className="w-[100%] h-[100%] block"
                  />
                </div>
                <span className="text-[#333333] text-sm sm:text-lg md:text-xl whitespace-nowrap">
                  Deposit Not Receive
                </span>
              </div>
              <div className="">
                <IoIosArrowForward className="text-gray-500 text-sm sm:text-lg md:text-2xl" />
              </div>
            </li>

            <li
              onClick={() => navigate("/withdrawal")}
              className="w-full h-[1.6rem] py-8 text-[0.37333rem] font-normal flex justify-between items-center border-b-[0.01333rem] border-[var(--Dividing-line_color)]"
            >
              <div className="flex items-center space-x-3">
                <div className="relative inline-block w-[40px] h-[40px]">
                  <img
                    src="https://i.ibb.co/XZ6c1HTM/043009041-223-08.png"
                    alt=""
                    className="w-[100%] h-[100%] block"
                  />
                </div>
                <span className="text-[#333333] text-sm sm:text-lg md:text-xl whitespace-nowrap">
                  Withdrawal problem
                </span>
              </div>
              <div className="">
                <IoIosArrowForward className="text-gray-500 text-sm sm:text-lg md:text-2xl" />
              </div>
            </li>

            <li
              onClick={() => navigate("/ifsc")}
              className="w-full h-[1.6rem] py-8 text-[0.37333rem] font-normal flex justify-between items-center border-b-[0.01333rem] border-[var(--Dividing-line_color)]"
            >
              <div className="flex items-center space-x-3">
                <div className="relative inline-block w-[40px] h-[40px]">
                  <img
                    src="https://i.ibb.co/jZQQN0yB/043041281-224-04.png"
                    alt=""
                    className="w-[100%] h-[100%] block"
                  />
                </div>
                <span className="text-[#333333] text-sm sm:text-lg md:text-xl whitespace-nowrap">
                  IFSC Modification
                </span>
              </div>
              <div className="">
                <IoIosArrowForward className="text-gray-500 text-sm sm:text-lg md:text-2xl" />
              </div>
            </li>

            <Link
              to={"/login"}
              // onClick={() => navigate("/login")}
              // onClick={() => setOpen(true)}
              className="w-full h-[1.6rem] py-8 text-[0.37333rem] font-normal flex justify-between items-center border-b-[0.01333rem] border-[var(--Dividing-line_color)]"
            >
              <div className="flex items-center space-x-3">
                <div className="relative inline-block w-[40px] h-[40px]">
                  <img
                    src="https://i.ibb.co/hxVqy87D/013025647-2866-01.png"
                    alt=""
                    className="w-[100%] h-[100%] block"
                  />
                </div>
                <span className="text-[#333333] text-sm sm:text-lg md:text-xl whitespace-nowrap">
                  Change ID Login Password
                </span>
              </div>

              <div className="">
                <IoIosArrowForward className="text-gray-500 text-sm sm:text-lg md:text-2xl" />
              </div>
            </Link>

            <li
              onClick={() => navigate("/changebank")}
              className="w-full h-[1.6rem] py-8 text-[0.37333rem] font-normal flex justify-between items-center border-b-[0.01333rem] border-[var(--Dividing-line_color)]"
            >
              <div className="flex items-center space-x-3">
                <div className="relative inline-block w-[40px] h-[40px]">
                  <img
                    src="https://i.ibb.co/ZRSPc6Yc/imgi-8-013120878-2867-06.png"
                    alt=""
                    className="w-[100%] h-[100%] block"
                  />
                </div>
                <span className="text-[#333333] text-sm sm:text-lg md:text-xl whitespace-nowrap">
                  Change bank name
                </span>
              </div>
              <div className="">
                <IoIosArrowForward className="text-gray-500 text-sm sm:text-lg md:text-2xl" />
              </div>
            </li>

            <li
              onClick={() => navigate("/modifybank")}
              className="w-full h-[1.6rem] py-8 text-[0.37333rem] font-normal flex justify-between items-center border-b-[0.01333rem] border-[var(--Dividing-line_color)]"
            >
              <div className="flex items-center space-x-3">
                <div className="relative inline-block w-[40px] h-[40px]">
                  <img
                    src="https://i.ibb.co/ZRSPc6Yc/imgi-8-013120878-2867-06.png"
                    alt=""
                    className="w-[100%] h-[100%] block"
                  />
                </div>
                <span className="text-[#333333] text-sm sm:text-lg md:text-xl whitespace-nowrap">
                  Modify Bank Information
                </span>
              </div>
              <div className="">
                <IoIosArrowForward className="text-gray-500 text-sm sm:text-lg md:text-2xl" />
              </div>
            </li>

            <li
              onClick={() => navigate("/address")}
              className="w-full h-[1.6rem] py-8 text-[0.37333rem] font-normal flex justify-between items-center border-b-[0.01333rem] border-[var(--Dividing-line_color)]"
            >
              <div className="flex items-center space-x-3">
                <div className="relative inline-block w-[40px] h-[40px]">
                  <img
                    src="https://i.ibb.co/20W8DFXv/imgi-11-090221064-250261-05.png"
                    alt=""
                    className="w-[100%] h-[100%] block"
                  />
                </div>
                <span className="text-[#333333] text-sm sm:text-lg md:text-xl whitespace-nowrap">
                  Add USDT Address
                </span>
              </div>
              <div className="">
                <IoIosArrowForward className="text-gray-500 text-sm sm:text-lg md:text-2xl" />
              </div>
            </li>

            <li
              onClick={() => navigate("/activitybonus")}
              className="w-full h-[1.6rem] py-8 text-[0.37333rem] font-normal flex justify-between items-center border-b-[0.01333rem] border-[var(--Dividing-line_color)]"
            >
              <div className="flex items-center space-x-3">
                <div className="relative inline-block w-[40px] h-[40px]">
                  <img
                    src="https://i.ibb.co/zhwVybX6/imgi-12-012821797-2864-01.png"
                    alt=""
                    className="w-[100%] h-[100%] block"
                  />
                </div>
                <span className="text-[#333333] text-sm sm:text-lg md:text-xl whitespace-nowrap">
                  Activity Bonus
                </span>
              </div>
              <div className="">
                <IoIosArrowForward className="text-gray-500 text-sm sm:text-lg md:text-2xl" />
              </div>
            </li>

            <li
              onClick={() => navigate("/gameproplems")}
              className="w-full h-[1.6rem] py-8 text-[0.37333rem] font-normal flex justify-between items-center border-b-[0.01333rem] border-[var(--Dividing-line_color)]"
            >
              <div className="flex items-center space-x-3">
                <div className="relative inline-block w-[60px] h-[60px]">
                  <img
                    src="https://i.ibb.co/zWbPTtyG/9d0086f4-925e-4e83-843d-7ad4d918f94d.png"
                    alt=""
                    className="w-full h-full block "
                  />
                </div>
                <span className="text-[#333333] text-sm sm:text-lg md:text-xl whitespace-nowrap">
                  Game Problems
                </span>
              </div>

              <div className="">
                <IoIosArrowForward className="text-gray-500 text-sm sm:text-lg md:text-2xl" />
              </div>
            </li>
          </ul>
        </div>

        <div className="p-2 sm:p-4">
          <div className=" max-w-full ">
            <h2 className="text-gray-800 font-semibold text-lg mb-2">
              Kind tips
            </h2>
            <p className="text-gray-600 text-md leading-relaxed">
              1. Please select the relevant query and submit it for review.
              After successful submission, the customer service specialist will
              handle it for you immediately.
            </p>
            <p className="text-gray-600 text-md leading-relaxed mt-2">
              2. After submitting for review, you can use{" "}
              <span className="font-medium">[Question in progress]</span> to
              view the review results of the work order you submitted.
            </p>
          </div>
        </div>

        <footer
          onClick={() => navigate("/progress")}
          className="flex w-full justify-center  py-4"
        >
          <button className="bg-[#011240] h-[40px] sm:h-[50px] w-[90%] sm:w-[80%] text-white text-lg sm:text-xl md:text-xl rounded-full font-medium">
            Progress Query
          </button>
        </footer>
      </div>
    </div>
  );
};

export default Navbar;
