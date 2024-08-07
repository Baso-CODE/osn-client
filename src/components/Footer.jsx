const Footer = () => {
  return (
    <div className="   bg-[#04397D] ">
      <div className=" pt-24 pb-12 ">
        <div className="w-4/5 border-b-[1.3px] pb-8 border-b-slate-500 mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <h1 className=" text-[25px] uppercase font-title font-semibold text-white mb-4 ">
              Edumatrix Indonesia
            </h1>

            <p className="text-sm text-white opacity-85 font-desc">
              Edumatrix adalah lembaga pengembangan sumber daya manusia yang
              menyediakan layanan bimbingan belajar. Kami berdedikasi untuk
              meningkatkan keterampilan dan pengetahuan individu melalui
              program-program edukasi yang berkualitas.
            </p>
          </div>
          {/* part 2 */}
          <div className=" lg:mx-auto">
            <h1 className="footer_title font-title">Information</h1>
            <p className="footer_link font-desc">About US</p>
            <p className="footer_link font-desc">Privacy Police</p>
            <p className="footer_link font-desc">Return Police</p>
            <p className="footer_link font-desc">Drop Shiping</p>
          </div>
          <div className=" lg:mx-auto">
            <h1 className="footer_title font-title">Account</h1>
            <p className="footer_link font-desc">Dashboard</p>
            <p className="footer_link font-desc">Ny Orders</p>
            <p className="footer_link font-desc">Account Details</p>
            <p className="footer_link font-desc">Track My Orders</p>
          </div>
          <div className=" lg:mx-auto">
            <h1 className="footer_title font-title">Shop</h1>
            <p className="footer_link font-desc">Affiliate</p>
            <p className="footer_link font-desc">Best sellers</p>
            <p className="footer_link font-desc">Latest Products</p>
            <p className="footer_link font-desc">Sale Products</p>
          </div>
        </div>
        <div className="mt-8 w-4/5 grid grid-cols-1 gap-6 sm:grid-cols-2 justify-between mx-auto">
          <p className=" text-sm text-white opacity-60">
            © {new Date().getFullYear()} EDUMATRIX INDONESIA. All rights
            reserved.
          </p>
          <img
            src="/images/pembayaran.svg"
            alt=""
            width={230}
            height={230}
            className=" object-contain sm:ml-auto"
          />
        </div>
      </div>
    </div>
  );
};

export default Footer;
