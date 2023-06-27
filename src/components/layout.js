import * as React from "react";
import Header from "./header";
import { Heading } from "theme-ui";
import FooterComponent from "./footer";


export default function Layout(props) {

  const heading = props.heading ? <Heading sx={{fontSize: 48, padding: '.5em', backgroundColor: 'secondary', color: 'text'}}>{props.heading}</Heading> : <div></div>;

  return (
    <main>
      <Header></Header>
      {heading}
        {props.children}
      <FooterComponent />
    </main>
  );
}
