import * as React from "react";
import { Box, Flex, NavLink, Paragraph } from "theme-ui";
import { FaFacebook, FaInstagram, FaMapMarkerAlt } from "react-icons/fa";
import { IconContext } from "react-icons";
import Logo from "../svg/logo.svg";

export default function Header(props) {
  const mainMenu = [
    { title: "Home", href: "/" },
    { title: "Products", href: "/products/" },
    { title: "About Us", href: "/about" },
    { title: "Contact Us", href: "/contact" },
  ];

  return (
    <div sx={{ backgroundColor: "light" }}>
      <div style={{ float: "left" }}>
        <NavLink href="/">
          <Logo style={{ margin: "1em", textTransform: 'none' }} />
        </NavLink>
      </div>
      <div style={{ float: "left" }}>
        <div>
          <IconContext.Provider value={{ style: { fontSize: "22" } }}>
            <Flex sx={{ padding: ".5em" }}>
              <Paragraph variant='social'>
                <NavLink
                  variant="social"
                  href="https://www.google.com/maps/place/Petrich's+General+Store/@45.4066812,-122.9225457,16.62z/data=!3m1!5s0x5495139f91f8f487:0xe4fc18e76e3e246!4m5!3m4!1s0x549513a3c8e9d071:0xc2953ae6a76d2650!8m2!3d45.4080756!4d-122.9228953"
                >
                  <FaMapMarkerAlt />
                </NavLink>
              </Paragraph>
              <Paragraph variant='social'>
                <NavLink
                  variant="social"
                  href="https://www.facebook.com/profile.php?id=61557300756665"
                >
                  <FaFacebook />
                </NavLink>
              </Paragraph>
              <Paragraph variant='social'>
                <NavLink
                  variant="social"
                  href="https://www.instagram.com/petrichs_general_store_/"
                >
                  <FaInstagram />
                </NavLink>
              </Paragraph>
            </Flex>
          </IconContext.Provider>
        </div>
        <div>
          <Flex sx={{ padding: "1em", height: "100%", flexWrap: "wrap" }}>
            {mainMenu.map((item) => (
              <Box sx={{ padding: ".5em", display: "flex" }}>
                <Paragraph sx={{ alignSelf: "flex-end", margin: "0em" }}>
                  <NavLink href={item.href}>{item.title}</NavLink>
                </Paragraph>
              </Box>
            ))}
          </Flex>
        </div>
      </div>
      <br clear="all" />
      {props.children}
    </div>
  );
}
