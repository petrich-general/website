import * as React from "react";
import { Paragraph } from "theme-ui";

export default function FooterComponent(props) {
  
  return (
    <footer
      sx={{
        padding: 4,
        color: "background",
        backgroundColor: "black",
      }}
    >
      <Paragraph variant="footer">
        23915 SW Scholls Ferry Rd 
        <br />
        Hillsboro, OR
      </Paragraph>
      {props.children}
    </footer>
  );
}
