import {
    RxCrop,
    RxDesktop,
    RxPencil2,
    RxReader,
    RxRocket,
    RxAccessibility,
  } from "react-icons/rx";
  
import ken from "/public/KenPic.jpg";
import dash from "/public/dashboard.png";
import armin from "/public/armin-pi.png";
import krit from "/public/Krit.jpg"
import pai from "/public/pai-pi.png"
import tong from "/public/Tong.jpg"
//   import SpaceCity5 from "../assets/SpaceCity5.jpeg";
//   import SpaceCity6 from "../assets/SpaceCity6.jpeg";
//   import SpaceCity7 from "../assets/SpaceCity7.jpeg";
//   import SpaceCity8 from "../assets/SpaceCity8.jpeg";
//   import SpaceCity9 from "../assets/SpaceCity9.jpeg";
  
  export const ServiceData = [
    {
      icon: RxCrop,
      title: "Front-end Developer",
      content: "Wasutorn Tasee",
      backgroundImage: ken,
    },
    {
      icon: RxPencil2,
      title: "Back-end Developer",
      content: "Krit Kasemtewin",
      backgroundImage: krit,
    },
    {
      icon: RxDesktop,
      title: "Hardware Designer",
      content: "Phanwin Chutikanchanarot",
      backgroundImage: armin,
    },
    {
      icon: RxReader,
      title: "Hardware Designer",
      content: "Nattapat Chearayuttasak",
      backgroundImage: pai,
    },
    {
      icon: RxAccessibility,
      title: "Programmer",
      content: "Komet Prakobpon",
      backgroundImage: tong,
    },
  ];