import { baseUrlClientTest } from "../../utils/config";

// Fungsi untuk mengirimkan data klik ke server
export async function TrackCTAClickRequest({
  deviceType,
  userAgent,
  referrer,
  // ipAddress,
}) {
  try {
    const response = await fetch(
      `${baseUrlClientTest}/track-floating-cta/create`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          deviceType,
          userAgent,
          referrer,
          // ipAddress,
        }),
      }
    );

    const result = await response.json();

    return result;
  } catch (error) {
    console.error("Error sending CTA click data:", error);
    throw error;
  }
}
