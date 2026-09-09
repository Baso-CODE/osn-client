/* eslint-disable react/prop-types */
const GlassDetailCard = ({ children }) => {
  return (
    <div
      className="
        relative
        my-4
        w-full
        overflow-hidden
        rounded-[34px]
        border
        border-white/20
        p-4
        text-white
        shadow-[0_14px_34px_rgba(19,59,121,0.18),inset_0_1px_0_rgba(255,255,255,0.22)]
        backdrop-blur-[20px]
        backdrop-saturate-[180%]
      "
      style={{
        background: [
          "linear-gradient(145deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.04) 40%, transparent 70%)",
          "radial-gradient(circle at 14% -10%, rgba(255,255,255,0.16) 0%, transparent 36%)",
          "linear-gradient(145deg, #133B79 0%, #0B4F9F 56%, #056FCB 100%)",
        ].join(", "),
      }}>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[10%] top-0 h-px bg-linear-to-r from-transparent via-white/50 to-transparent"
      />

      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 left-1/2 h-32 w-[110%] -translate-x-1/2 rounded-[50%] bg-[#4DA3FF]/12 blur-3xl"
      />

      <div className="relative z-10 flex flex-col gap-4">{children}</div>
    </div>
  );
};

const SubjectRow = ({ src, alt, children }) => {
  return (
    <div
      className="
        flex
        w-full
        items-center
        gap-4
        rounded-[20px]
        border
        border-white/10
        px-4
        py-3
        backdrop-blur-[14px]
        transition-all
        duration-300
        hover:border-white/20
      "
      style={{
        background:
          "linear-gradient(145deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.035) 100%)",
      }}>
      <div
        className="
          flex
          h-12
          w-12
          shrink-0
          items-center
          justify-center
          rounded-[16px]
          border
          border-white/18
          shadow-[inset_0_1px_0_rgba(255,255,255,0.20)]
          backdrop-blur-[14px]
        "
        style={{
          background:
            "linear-gradient(145deg, rgba(255,255,255,0.13) 0%, rgba(255,255,255,0.04) 100%)",
        }}>
        <img
          src={src}
          alt={alt}
          className="h-10 w-10 object-contain"
          loading="lazy"
        />
      </div>

      <p className="min-w-0 font-desc text-xl font-semibold text-white md:text-[22px]">
        {children}
      </p>
    </div>
  );
};

const detailContent = {
  SD: (
    <GlassDetailCard>
      <SubjectRow
        src="/images/tingkat-pendidikan/matematika.webp"
        alt="Matematika">
        Matematika
      </SubjectRow>

      <SubjectRow src="/images/tingkat-pendidikan/ipa.webp" alt="IPA">
        IPA
      </SubjectRow>
    </GlassDetailCard>
  ),

  SMP: (
    <GlassDetailCard>
      <SubjectRow
        src="/images/tingkat-pendidikan/matematika.webp"
        alt="Matematika">
        Matematika
      </SubjectRow>

      <SubjectRow src="/images/tingkat-pendidikan/ipa.webp" alt="IPA">
        IPA
      </SubjectRow>

      <SubjectRow src="/images/tingkat-pendidikan/ips.webp" alt="IPS">
        IPS
      </SubjectRow>
    </GlassDetailCard>
  ),

  SMA: (
    <GlassDetailCard>
      <SubjectRow
        src="/images/tingkat-pendidikan/matematika.webp"
        alt="Matematika">
        Matematika
      </SubjectRow>

      <SubjectRow src="/images/tingkat-pendidikan/fisika.webp" alt="Fisika">
        Fisika
      </SubjectRow>

      <SubjectRow src="/images/tingkat-pendidikan/kimia.webp" alt="Kimia">
        Kimia
      </SubjectRow>

      <SubjectRow src="/images/tingkat-pendidikan/biologi.webp" alt="Biologi">
        Biologi
      </SubjectRow>

      <SubjectRow
        src="/images/tingkat-pendidikan/informatika.webp"
        alt="Informatika">
        Informatika
      </SubjectRow>

      <SubjectRow
        src="/images/tingkat-pendidikan/astronomi.webp"
        alt="Astronomi">
        Astronomi
      </SubjectRow>

      <SubjectRow src="/images/tingkat-pendidikan/ekonomi.webp" alt="Ekonomi">
        Ekonomi
      </SubjectRow>

      <SubjectRow src="/images/tingkat-pendidikan/kebumian.webp" alt="Kebumian">
        Kebumian
      </SubjectRow>

      <SubjectRow src="/images/tingkat-pendidikan/geografi.webp" alt="Geografi">
        Geografi
      </SubjectRow>
    </GlassDetailCard>
  ),
};

export default detailContent;
