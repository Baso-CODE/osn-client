import { useParams } from "react-router-dom";

// Parameter URL ikut disisipkan ke JSON-LD. Buang karakter yang bisa keluar
// dari string JSON atau tag <script>. Slug yang sah tidak berubah.
const UNSAFE_CHARS = /["\\<>\p{Cc}]/gu;

const useSafeParams = () =>
  Object.fromEntries(
    Object.entries(useParams()).map(([key, value]) => [
      key,
      value?.replace(UNSAFE_CHARS, ""),
    ]),
  );

export default useSafeParams;
