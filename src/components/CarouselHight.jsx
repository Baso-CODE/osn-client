import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";

const CarouselHight = () => {
  const responsive = {
    superLargeDesktop: {
      breakpoint: { max: 4000, min: 1024 },
      items: 1,
    },
    desktop: {
      breakpoint: { max: 1024, min: 768 },
      items: 1,
    },
    tablet: {
      breakpoint: { max: 768, min: 464 },
      items: 1,
    },
    mobile: {
      breakpoint: { max: 464, min: 0 },
      items: 1,
    },
  };

  return (
    <div className="">
      <div className=" max-w-[1240px] px-2  mx-auto">
        <Carousel
          responsive={responsive}
          infinite={true}
          autoPlay={true}
          autoPlaySpeed={2600}
          arrows={true}
          className="w-full h-full">
          <div>
            <a href="https://api.whatsapp.com/send?phone=6282174144728&text=Halo%20Kak%20Iva%20https://olimpiade.edumatrix-indonesia.com,%20Saya%20ingin%20tanya%20program%20belajar%20OSN%20yang%20ada%20di%20Edumatrix.%20Apa%20saja%20jenis%20program%20belajar%20dan%20pilihan%20paket">
              <img
                src="/images/carousel/carousel-OSN_MOB.webp"
                alt="Bimbingan belajar OSN terbaik untuk membantu anak Anda meraih prestasi dalam Olimpiade Sains Nasional."
                className="w-full h-full rounded-lg object-fill"
                width="4015"
                height="2101"
                loading="lazy"
              />
            </a>
          </div>
          <div>
            <a href="https://api.whatsapp.com/send?phone=6282174144728&text=Halo%20Kak%20Iva%20https://olimpiade.edumatrix-indonesia.com,%20Saya%20ingin%20tanya%20program%20belajar%20OSN%20yang%20ada%20di%20Edumatrix.%20Apa%20saja%20jenis%20program%20belajar%20dan%20pilihan%20paket">
              <img
                src="/images/carousel/carousel-OSN_MOB2.webp"
                alt="Persiapan Olimpiade Sains Nasional dengan tutor berpengalaman yang siap membantu anak Anda memahami materi OSN secara mendalam."
                className="w-full h-full rounded-lg object-fill"
                width="4015"
                height="2101"
                loading="lazy"
              />
            </a>
          </div>
          <div>
            <a href="https://api.whatsapp.com/send?phone=6282174144728&text=Halo%20Kak%20Iva%20https://olimpiade.edumatrix-indonesia.com,%20Saya%20ingin%20tanya%20program%20belajar%20OSN%20yang%20ada%20di%20Edumatrix.%20Apa%20saja%20jenis%20program%20belajar%20dan%20pilihan%20paket">
              <img
                src="/images/carousel/carousel-OSN_MOB3.webp"
                alt="Program belajar intensif dan terstruktur untuk Olimpiade Sains Nasional, dirancang khusus untuk meningkatkan kemampuan akademis anak Anda."
                className="w-full h-full rounded-lg object-fill"
                width="4015"
                height="2101"
                loading="lazy"
              />
            </a>
          </div>
        </Carousel>
      </div>
    </div>
  );
};

export default CarouselHight;
