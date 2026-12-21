import type {MetadataRoute} from "next";
export default function manifest(): MetadataRoute.Manifest {
  return {name: "Blue Waves Villas", short_name: "Blue Waves", description: "Private pool beach villas and rooms on ECR, Chennai.", start_url: "/", display: "standalone", background_color: "#F0FBFB", theme_color: "#014047", icons: [{src: "/logo.jpg", sizes: "any", type: "image/jpeg"}]};
}
